// TypeDeck Lumi — Lumiverse Spindle Backend Worker
// Author: decayintime (https://github.com/decayintime/typedeck-lumi)

const CONFIG_FILE = 'typedeck_lumi_config.json';

const DEFAULT_ANTISLOP_PROMPT = `[Anti-Slop Prose Guardrail — keep writing fresh, grounded, and natural:]
- Avoid overused AI prose clichés and stock metaphors: "smell of ozone", "white knuckles", "breath hitched", "heart skipped a beat", "shiver down the spine", "smile didn't reach his/her eyes", "ghost of a smile", "air thickened", "silence stretched/hung", "jaw ticked/clenched", "something shifted inside", "it wasn't a question", and formulaic "not X, but Y" contrasts.
- Avoid repetitive stock body-language and melodramatic dialogue tags (growled, purred, husky/hoarse whisper, eyes darkened, predatory, dangerously low/close, towering, claiming, ministrations). Ground reactions in specific, original physical details and natural subtext instead.`;

const DEFAULT_NUDGE_TEMPLATES = [
  {
    id: 'tpl_slow',
    name: 'Slow Down & Body Language',
    text: 'Slow the pacing of this scene down. Focus on grounded physical details, subtle body language, and natural subtext.',
  },
  {
    id: 'tpl_advance',
    name: 'Advance Scene',
    text: 'Move the scene forward with a concrete action, environmental beat, or conversational shift rather than stalling.',
  },
  {
    id: 'tpl_concise',
    name: 'Keep It Punchy',
    text: 'Keep this reply concise, focused, and natural—avoid purple prose or repeating beats from the previous turn.',
  },
];

const SIM_STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'your', 'you', 'are', 'not', 'but', 'have',
  'will', 'can', 'all', 'any', 'into', 'only', 'must', 'should', 'always', 'never', 'they', 'them',
  'their', 'there', 'when', 'what', 'where', 'which', 'who', 'how', 'about', 'more', 'some', 'such',
  'than', 'then', 'also', 'just', 'like', 'make', 'use', 'using', 'char', 'user',
]);

const MAX_CTX_KEYS = [
  'max_context',
  'openai_max_context',
  'context_size',
  'context_length',
  'maxContext',
  'contextSize',
  'contextLength',
  'context_limit',
  'max_context_tokens',
  'n_ctx',
];

const MAX_RESP_KEYS = [
  'max_tokens',
  'openai_max_tokens',
  'max_response_tokens',
  'maxTokens',
  'max_length',
  'response_length',
];

function getDefaultConfig() {
  return {
    ttlMinutes: 5,
    zenMode: false,
    autocloseEnabled: true,
    perChatTempEnabled: false,
    chatTemps: {},
    antiSlopEnabled: false,
    antiSlopPrompt: DEFAULT_ANTISLOP_PROMPT,
    nudgeTemplates: [...DEFAULT_NUDGE_TEMPLATES],
  };
}

const userStates = new Map();

function getUserState(userId = '__default__') {
  const key = userId || '__default__';
  if (!userStates.has(key)) {
    userStates.set(key, {
      config: null,
      activeChatId: null,
      ephemeralNudge: '',
      prevPrompt: null,
      currPrompt: null,
      analysis: null,
      breakdown: null,
      duplicates: [],
      flaggedBlockIds: {},
      lastActivityAt: null,
      lastInterceptorMaxCtx: null,
      telemetry: {
        startedAt: 0,
        firstTokenAt: 0,
        tokenCount: 0,
        ttftMs: null,
        tps: null,
        lastCacheHitGuess: null,
      },
    });
  }
  return userStates.get(key);
}

async function loadUserConfig(userId) {
  const st = getUserState(userId);
  if (st.config) return st.config;
  const base = getDefaultConfig();
  try {
    const raw = await spindle.storage.read(CONFIG_FILE, userId);
    if (raw) {
      const parsed = JSON.parse(raw);
      st.config = {
        ...base,
        ...parsed,
        chatTemps: parsed.chatTemps && typeof parsed.chatTemps === 'object' ? parsed.chatTemps : {},
        nudgeTemplates: Array.isArray(parsed.nudgeTemplates) ? parsed.nudgeTemplates : [...DEFAULT_NUDGE_TEMPLATES],
      };
      return st.config;
    }
  } catch {
    // First run — use defaults
  }
  st.config = base;
  return st.config;
}

async function saveUserConfig(userId, patch) {
  const st = getUserState(userId);
  const curr = await loadUserConfig(userId);
  st.config = { ...curr, ...patch };
  try {
    await spindle.storage.write(CONFIG_FILE, JSON.stringify(st.config), userId);
  } catch (err) {
    spindle.log?.warn?.('[TypeDeck Lumi] Failed to save config:', err?.message || err);
  }
  return st.config;
}

function estimateTokens(text = '') {
  const len = String(text || '').length;
  return len ? Math.ceil(len / 3.8) : 0;
}

function flattenContent(content) {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map(p => (typeof p === 'string' ? p : p?.text || '[media]'))
      .join('\n');
  }
  return content != null ? JSON.stringify(content) : '';
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages.map((m, idx) => {
    const text = flattenContent(m?.content);
    return {
      index: idx,
      role: String(m?.role || 'unknown'),
      name: m?.name ? String(m.name) : '',
      content: text,
      tokens: estimateTokens(text),
      isChatHistory: Boolean(m?.__isChatHistory || m?.sourceMessageId),
      sourceIndex: typeof m?.sourceIndexInChat === 'number' ? m.sourceIndexInChat : null,
    };
  });
}

function pickNumberFromContainers(containers, keys) {
  for (const container of containers) {
    if (!container || typeof container !== 'object') continue;
    for (const k of keys) {
      const v = container[k];
      if (v !== undefined && v !== null && v !== '') {
        const num = Number(v);
        if (!Number.isNaN(num) && Number.isFinite(num)) {
          return { value: num, key: k, container };
        }
      }
    }
  }
  return null;
}

function extractPresetSampler(preset, fallbackMaxCtx = null) {
  const containers = [
    preset?.parameters,
    preset?.prompts,
    preset?.settings,
    preset?.generation_settings,
    preset?.metadata,
    preset,
  ].filter(Boolean);

  const ctxHit = pickNumberFromContainers(containers, MAX_CTX_KEYS);
  const respHit = pickNumberFromContainers(containers, MAX_RESP_KEYS);
  const tempHit = pickNumberFromContainers(containers, ['temperature', 'temp']);
  const topPHit = pickNumberFromContainers(containers, ['top_p', 'topP']);
  const minPHit = pickNumberFromContainers(containers, ['min_p', 'minP']);
  const freqHit = pickNumberFromContainers(containers, ['frequency_penalty', 'freq_penalty']);
  const presHit = pickNumberFromContainers(containers, ['presence_penalty', 'pres_penalty']);

  const maxContext = (ctxHit && ctxHit.value > 0)
    ? ctxHit.value
    : (fallbackMaxCtx && fallbackMaxCtx > 0 ? fallbackMaxCtx : 32768);

  return {
    max_context: maxContext,
    max_context_key: ctxHit?.key || 'max_context',
    max_tokens: respHit && respHit.value > 0 ? respHit.value : 2048,
    max_tokens_key: respHit?.key || 'max_tokens',
    temperature: tempHit ? tempHit.value : 1.0,
    top_p: topPHit ? topPHit.value : null,
    min_p: minPHit ? minPHit.value : null,
    frequency_penalty: freqHit ? freqHit.value : null,
    presence_penalty: presHit ? presHit.value : null,
  };
}

function buildDiffSnippet(beforeStr, afterStr) {
  const a = String(beforeStr || '');
  const b = String(afterStr || '');
  const minLen = Math.min(a.length, b.length);
  let diffPos = 0;
  while (diffPos < minLen && a[diffPos] === b[diffPos]) diffPos++;

  const start = Math.max(0, diffPos - 32);
  const slice = (str) => {
    const prefix = start > 0 ? '…' : '';
    const body = str.slice(start, diffPos + 96).replace(/\s+/g, ' ').trim();
    const suffix = str.length > diffPos + 96 ? '…' : '';
    return (prefix + body + suffix) || '(empty)';
  };

  return { diffPos, before: slice(a), after: slice(b) };
}

function buildFixAdvice(status, breakIdx, breakRole, diff) {
  const tips = [];
  const combined = `${diff?.before || ''} ${diff?.after || ''}`;
  const hasClock =
    /\b\d{1,2}:\d{2}(:\d{2})?\b/.test(combined) ||
    /\b(mon|tue|wed|thu|fri|sat|sun|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i.test(combined) ||
    /\b\d{4}-\d{2}-\d{2}\b/.test(combined);

  if (status === 'healthy') {
    return ['Prefix is clean. Keep dynamic notes, World Info, and ephemeral nudges near the bottom of the prompt.'];
  }
  if (status === 'baseline') {
    return ['Baseline captured. Send one more reply to compare prefix stability across turns.'];
  }
  if (status === 'rolling') {
    return [
      'Chat history exceeded your context cap, pushing older messages off the top and invalidating chat cache.',
      'Fix: Raise Context Size in Quick Preset or summarize/trim older messages so the prefix stays stable.',
    ];
  }
  if (hasClock) {
    tips.push('Dynamic time/date text changed in this block.');
    tips.push('Fix: Remove {{time}}, {{date}}, or {{weekday}} from top preset blocks, or move them to post-history.');
  }
  if (breakRole === 'system' && breakIdx <= 1) {
    tips.push('A top-level system prompt changed, busting almost 100% of your prompt cache.');
    tips.push('Fix: Avoid toggling top Loom blocks mid-scene and remove {{random}} / {{roll}} macros from early blocks.');
  } else if (breakRole === 'system') {
    tips.push(`System block #${breakIdx} changed (likely a dynamic World Info entry or mid-chat injection).`);
    tips.push('Fix: Move volatile World Info entries or notes closer to depth 1–2.');
  } else {
    tips.push(`Chat message at block #${breakIdx} was edited, swiped, or shifted.`);
    tips.push('Fix: Normal if you intentionally edited/swiped; the next turn will re-establish cache from here.');
  }
  return tips;
}

function analyzeCache(prev, curr) {
  const totalTokens = curr.reduce((s, b) => s + b.tokens, 0);
  if (!prev || !prev.length) {
    return {
      status: 'baseline',
      label: 'Baseline Captured',
      summary: 'First prompt recorded for this session. Send another reply to measure prefix cache stability.',
      fixes: buildFixAdvice('baseline'),
      cachedPct: null,
      reusableTokens: 0,
      totalTokens,
      matchedBlocks: curr.length,
      totalBlocks: curr.length,
      breakIdx: -1,
      breakRole: null,
      diff: null,
    };
  }

  const minLen = Math.min(prev.length, curr.length);
  let breakIdx = -1;
  let reusableTokens = 0;

  for (let i = 0; i < minLen; i++) {
    if (prev[i].role === curr[i].role && prev[i].content === curr[i].content) {
      reusableTokens += curr[i].tokens;
    } else {
      breakIdx = i;
      break;
    }
  }

  if (breakIdx === -1) {
    const pct = Math.min(100, Math.round((reusableTokens / Math.max(1, totalTokens)) * 100));
    return {
      status: 'healthy',
      label: 'Prefix Intact',
      summary: `All ${Math.min(prev.length, curr.length)} prior blocks matched identically.`,
      fixes: buildFixAdvice('healthy'),
      cachedPct: pct,
      reusableTokens,
      totalTokens,
      matchedBlocks: Math.min(prev.length, curr.length),
      totalBlocks: curr.length,
      breakIdx: -1,
      breakRole: null,
      diff: null,
    };
  }

  const prevBlock = prev[breakIdx];
  const currBlock = curr[breakIdx];
  const diff = buildDiffSnippet(prevBlock.content, currBlock.content);
  if (prevBlock.role === currBlock.role && diff.diffPos > 0) {
    reusableTokens += estimateTokens(currBlock.content.slice(0, diff.diffPos));
  }

  const cachedPct = Math.min(100, Math.round((reusableTokens / Math.max(1, totalTokens)) * 100));
  const shifted =
    (prev[breakIdx + 1] && currBlock.content === prev[breakIdx + 1].content) ||
    (prev[breakIdx + 2] && currBlock.content === prev[breakIdx + 2].content);

  let status = 'mid';
  let label = 'Mid-Prompt Change';
  let summary = `Cache broke at Block #${breakIdx} (${currBlock.role}), invalidating ${100 - cachedPct}% of the prompt.`;

  if (shifted) {
    status = 'rolling';
    label = 'Rolling Cutoff';
    summary = `Oldest messages shifted out at Block #${breakIdx} due to context limit.`;
  } else if (breakIdx <= 3 || cachedPct < 50) {
    status = 'early';
    label = 'Early Mutation';
    summary = `Cache broke early at Block #${breakIdx} (${currBlock.role}), invalidating ${100 - cachedPct}% of the prompt.`;
  }

  return {
    status,
    label,
    summary,
    fixes: buildFixAdvice(status, breakIdx, currBlock.role, diff),
    cachedPct,
    reusableTokens,
    totalTokens,
    matchedBlocks: breakIdx,
    totalBlocks: curr.length,
    breakIdx,
    breakRole: currBlock.role,
    diff,
  };
}

// === Similar / Duplicate Prompt Block Detector ===
function buildSimProfile(text) {
  const cleaned = String(text || '')
    .toLowerCase()
    .replace(/\{\{[^}]+\}\}/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = cleaned.split(' ').filter(w => w.length >= 3 && !SIM_STOPWORDS.has(w));
  const wordSet = new Set(words);
  const bigrams = new Set();
  for (let i = 0; i < words.length - 1; i++) {
    bigrams.add(`${words[i]} ${words[i + 1]}`);
  }
  return { wordSet, bigrams, count: words.length };
}

function computeSimScore(a, b) {
  if (a.count < 5 || b.count < 5) return 0;
  let wInter = 0;
  const [sw, lw] = a.wordSet.size <= b.wordSet.size ? [a.wordSet, b.wordSet] : [b.wordSet, a.wordSet];
  for (const w of sw) if (lw.has(w)) wInter++;
  const wUnion = a.wordSet.size + b.wordSet.size - wInter;
  const jaccard = wUnion > 0 ? wInter / wUnion : 0;
  const wOverlap = sw.size > 0 ? wInter / sw.size : 0;

  let bInter = 0;
  if (a.bigrams.size > 0 && b.bigrams.size > 0) {
    const [sb, lb] = a.bigrams.size <= b.bigrams.size ? [a.bigrams, b.bigrams] : [b.bigrams, a.bigrams];
    for (const bg of sb) if (lb.has(bg)) bInter++;
function analyzePresetBlocks(preset, blockStates = {}) {
  const rawOrder = Array.isArray(preset?.prompt_order) ? preset.prompt_order : [];
  const blocks = rawOrder
    .filter(b => b && b.marker !== 'category' && !b.is_category)
    .map((b, idx) => {
      const id = String(b.id || b.identifier || idx);
      const effectiveEnabled =
        blockStates && Object.prototype.hasOwnProperty.call(blockStates, id)
          ? Boolean(blockStates[id])
          : b.enabled !== false;
      return {
        id,
        name: String(b.name || b.id || `Block #${idx}`).trim(),
        role: String(b.role || 'system'),
        enabled: effectiveEnabled,
        content: String(b.content || ''),
        tokens: estimateTokens(b.content || ''),
      };
    });

  const enabledSubstantial = blocks
    .filter(b => b.enabled && b.content.trim().length >= 40)
    .map(b => ({ ...b, profile: buildSimProfile(b.content) }))
    .filter(b => b.profile.count >= 6);

  const duplicates = [];
  const flaggedBlockIds = {};

  for (let i = 0; i < enabledSubstantial.length; i++) {
    for (let j = i + 1; j < enabledSubstantial.length; j++) {
      const score = computeSimScore(enabledSubstantial[i].profile, enabledSubstantial[j].profile);
      if (score >= 0.45) {
        const pct = Math.min(100, Math.round(score * 100));
        const severity = pct >= 70 ? 'high' : 'mid';
        duplicates.push({
          pct,
          severity,
          a: { id: enabledSubstantial[i].id, name: enabledSubstantial[i].name, tokens: enabledSubstantial[i].tokens },
          b: { id: enabledSubstantial[j].id, name: enabledSubstantial[j].name, tokens: enabledSubstantial[j].tokens },
        });
        const setFlag = (id) => {
          if (!flaggedBlockIds[id] || severity === 'high') {
            flaggedBlockIds[id] = { severity, reason: `${pct}% similar to another enabled block` };
          }
        };
        setFlag(enabledSubstantial[i].id);
        setFlag(enabledSubstantial[j].id);
      }
    }
  }

  for (let i = 0; i < Math.min(8, blocks.length); i++) {
    const b = blocks[i];
    if (!b.enabled) continue;
    if (/\{\{\s*(time|date|weekday|random|roll|idle_duration)\b/i.test(b.content)) {
      flaggedBlockIds[b.id] = { severity: 'high', reason: 'Dynamic macro in early block breaks prompt cache' };
    }
  }

  duplicates.sort((x, y) => y.pct - x.pct);
  return { blocks, duplicates: duplicates.slice(0, 12), flaggedBlockIds };
}

function matchSentBlockToPreset(sentContent, presetBlocks) {
  const normSent = String(sentContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  if (normSent.length < 10) return null;

  for (const pb of presetBlocks) {
    const raw = String(pb.content || '').trim();
    if (raw.length < 10) continue;

    // Match static chunks between {{macros}}
    const staticParts = raw
      .split(/\{\{[^}]+\}\}/g)
      .map(s => s.replace(/\s+/g, ' ').trim().toLowerCase())
      .filter(s => s.length >= 16);

    if (staticParts.some(part => normSent.includes(part.slice(0, 64)))) {
      return pb;
    }

    const normPb = raw.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normPb.length >= 16 && (normSent.includes(normPb.slice(0, 64)) || normPb.includes(normSent.slice(0, 64)))) {
      return pb;
    }
  }
  return null;
}

async function getActivePresetSafe(chatId, userId) {
  let blockStates = {};
  const opts = userId ? { userId } : undefined;
  try {
    if (spindle.presets?.getActive) {
      const active = await spindle.presets.getActive(chatId || undefined, opts);
      if (active?.block_states && typeof active.block_states === 'object') {
        blockStates = active.block_states;
      }
      if (active?.preset_id && spindle.presets?.get) {
        const full = await spindle.presets.get(active.preset_id, opts);
        if (full) return { preset: full, blockStates };
      }
      if (active?.preset) return { preset: active.preset, blockStates };
      if (active?.id) return { preset: active, blockStates };
    }
  } catch {}
  try {
    if (spindle.presets?.list) {
      const res = await spindle.presets.list(opts);
      const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
      if (list[0]?.id && spindle.presets?.get) {
        const full = await spindle.presets.get(list[0].id, opts);
        if (full) return { preset: full, blockStates };
      }
      return { preset: list[0] || null, blockStates };
    }
  } catch {}
  return { preset: null, blockStates };
}

async function listPresetsSafe(userId) {
  try {
    const res = await spindle.presets.list(userId ? { userId } : undefined);
    const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
    return list.map(p => ({ id: p.id, name: p.name || 'Unnamed Preset' }));
  } catch {
    return [];
  }
}

async function getActiveConnectionContextCap(userId) {
  try {
    if (!spindle.connections?.list) return null;
    const res = await spindle.connections.list(userId || undefined);
    const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
    const activeConn = list.find(c => c?.active || c?.is_default || c?.isDefault) || list[0];
    if (!activeConn) return null;
    const hit = pickNumberFromContainers([activeConn, activeConn.parameters, activeConn.metadata], MAX_CTX_KEYS);
    return hit && hit.value > 0 ? hit.value : null;
  } catch {
    return null;
  }
}

async function estimateChatHistoryTokensSafe(chatId, userId) {
  if (!chatId) return 0;
  try {
    if (spindle.tokens?.countChat) {
      const res = await spindle.tokens.countChat(chatId, { modelSource: 'main', ...(userId ? { userId } : {}) });
      if (typeof res?.total_tokens === 'number') return res.total_tokens;
    }
  } catch {}
  if (!spindle.chats) return 0;
  try {
    let msgs = null;
    if (typeof spindle.chats.getMessages === 'function') {
      const res = await spindle.chats.getMessages(chatId, userId ? { userId } : undefined);
      msgs = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : null;
    } else if (typeof spindle.chats.get === 'function') {
      const chat = await spindle.chats.get(chatId, userId ? { userId } : undefined);
      msgs = Array.isArray(chat?.messages) ? chat.messages : null;
    }
    if (!msgs) return 0;
    return msgs.reduce((sum, m) => sum + estimateTokens(flattenContent(m?.content ?? m?.mes ?? '')), 0);
  } catch {
    return 0;
  }
}

function buildContextBreakdown(preset, currPrompt, maxContext, fallbackChatTokens = 0) {
  const max = Math.max(1024, Number(maxContext) || 32768);
  const blocks = currPrompt || [];
  let systemTokens = 0;
  let chatTokens = 0;

  for (const b of blocks) {
    if (b.isChatHistory || b.role === 'user' || b.role === 'assistant') {
      chatTokens += b.tokens;
    } else {
      systemTokens += b.tokens;
    }
  }

  const presetBlockTokens = Array.isArray(preset?.prompt_order)
    ? preset.prompt_order
        .filter(b => b && b.enabled !== false && b.marker !== 'category')
        .reduce((s, b) => s + estimateTokens(b.content || ''), 0)
    : 0;

  const isExact = blocks.length > 0;
  const presetEst = isExact ? Math.min(systemTokens, presetBlockTokens) : presetBlockTokens;
  const worldAndCardEst = isExact ? Math.max(0, systemTokens - presetEst) : 0;
  const finalChatTokens = isExact ? chatTokens : fallbackChatTokens;
  const totalUsed = isExact ? systemTokens + chatTokens : presetEst + finalChatTokens;
  const freeTokens = Math.max(0, max - totalUsed);

  return {
    max,
    totalUsed,
    freeTokens,
    isExact,
    segments: [
      { id: 'preset', label: 'Preset Blocks', tokens: presetEst, color: '#60a5fa' },
      { id: 'world', label: 'Card / Persona / WI', tokens: worldAndCardEst, color: '#c084fc' },
      { id: 'chat', label: 'Chat History', tokens: finalChatTokens, color: '#fb923c' },
    ],
  };
}

async function buildFullSnapshot(userId, chatIdOverride = null) {
  const st = getUserState(userId);
  const cfg = await loadUserConfig(userId);
  const chatId = chatIdOverride || st.activeChatId || null;
  if (chatId) st.activeChatId = chatId;

  const [{ preset, blockStates }, presetsList, fallbackChatTok, connMaxCtx] = await Promise.all([
    getActivePresetSafe(chatId, userId),
    listPresetsSafe(userId),
    st.currPrompt?.length ? Promise.resolve(0) : estimateChatHistoryTokensSafe(chatId, userId),
    getActiveConnectionContextCap(userId),
  ]);

  const sampler = extractPresetSampler(preset, st.lastInterceptorMaxCtx || connMaxCtx);
  const { blocks, duplicates, flaggedBlockIds } = analyzePresetBlocks(preset, blockStates);

  st.duplicates = duplicates;
  st.flaggedBlockIds = flaggedBlockIds;
  st.breakdown = buildContextBreakdown(preset, st.currPrompt, sampler.max_context, fallbackChatTok);

  const sentBlocks = (st.currPrompt || []).map(b => {
    const matched = b.role === 'system' ? matchSentBlockToPreset(b.content, blocks) : null;
    return {
      index: b.index,
      role: b.role,
      tokens: b.tokens,
      preview: b.content.replace(/\s+/g, ' ').trim().slice(0, 88) || '(empty)',
      matchedBlockId: matched ? matched.id : null,
      matchedBlockName: matched ? matched.name : null,
    };
  });

  // Attach matched preset block to breakpoint analysis if applicable
  let enrichedAnalysis = st.analysis;
  if (enrichedAnalysis && enrichedAnalysis.breakIdx >= 0 && sentBlocks[enrichedAnalysis.breakIdx]) {
    const sb = sentBlocks[enrichedAnalysis.breakIdx];
    enrichedAnalysis = {
      ...enrichedAnalysis,
      matchedBlockId: sb.matchedBlockId,
      matchedBlockName: sb.matchedBlockName,
    };
  }

  return {
    type: 'state_snapshot',
    chatId,
    config: cfg,
    ephemeralNudge: st.ephemeralNudge,
    activePreset: preset ? { id: preset.id, name: preset.name || 'Active Preset' } : null,
    presets: presetsList,
    sampler,
    blocks: blocks.map(b => ({
      id: b.id,
      name: b.name,
      role: b.role,
      enabled: b.enabled,
      tokens: b.tokens,
      flag: flaggedBlockIds[b.id] || null,
    })),
    duplicates,
    breakdown: st.breakdown,
    analysis: enrichedAnalysis,
    sentBlocks,
    lastActivityAt: st.lastActivityAt,
    telemetry: st.telemetry,
  };
}

async function pushSnapshot(userId, chatIdOverride = null) {
  try {
    const snap = await buildFullSnapshot(userId, chatIdOverride);
    spindle.sendToFrontend(snap, userId);
  } catch (err) {
    spindle.log?.warn?.('[TypeDeck Lumi] Snapshot error:', err?.message || err);
  }
}

// === Prompt Interceptor: Ephemeral Nudge + Anti-Slop + Cache Analyzer ===
spindle.registerInterceptor(async (messages, context) => {
  const userId = context?.userId;
  const chatId = context?.chatId || null;
  const st = getUserState(userId);
  const cfg = await loadUserConfig(userId);
  if (chatId) st.activeChatId = chatId;

  // Capture live max context from interceptor context if provided by Lumiverse
  const ctxCap = pickNumberFromContainers(
    [context, context?.preset?.parameters, context?.preset, context?.parameters, context?.connection],
    MAX_CTX_KEYS
  );
  if (ctxCap && ctxCap.value > 0) {
    st.lastInterceptorMaxCtx = ctxCap.value;
  }

  const nextMessages = Array.isArray(messages) ? [...messages] : [];
  const breakdownEntries = [];

  if (cfg.antiSlopEnabled && cfg.antiSlopPrompt.trim()) {
    const idx = nextMessages.length;
    nextMessages.push({
      role: 'system',
      content: cfg.antiSlopPrompt.trim(),
    });
    breakdownEntries.push({ messageIndex: idx, name: 'TypeDeck: Anti-Slop Guardrail' });
  }

  const isNormalGen =
    !context?.generationType ||
    context.generationType === 'normal' ||
    context.generationType === 'continue' ||
    context.generationType === 'regenerate';

  if (isNormalGen && st.ephemeralNudge && st.ephemeralNudge.trim()) {
    const nudgeText = st.ephemeralNudge.trim();
    const idx = nextMessages.length;
    nextMessages.push({
      role: 'system',
      content: `[Director Note — apply for this reply only]\n${nudgeText}`,
    });
    breakdownEntries.push({ messageIndex: idx, name: 'TypeDeck: One-Turn Nudge' });
    st.ephemeralNudge = '';
  }

  const normalized = normalizeMessages(nextMessages);
  st.prevPrompt = st.currPrompt;
  st.currPrompt = normalized;
  st.analysis = analyzeCache(st.prevPrompt, st.currPrompt);
  st.lastActivityAt = Date.now();

  setTimeout(() => pushSnapshot(userId, chatId), 50);

  return {
    messages: nextMessages,
    breakdown: breakdownEntries.length ? breakdownEntries : undefined,
  };
}, 190);

// === Live Turn Telemetry (TTFT & Tokens/sec) ===
try {
  spindle.on('GENERATION_STARTED', (payload) => {
    const st = getUserState(payload?.userId);
    st.telemetry.startedAt = Date.now();
    st.telemetry.firstTokenAt = 0;
    st.telemetry.tokenCount = 0;
  });

  spindle.on('STREAM_TOKEN_RECEIVED', (payload) => {
    const st = getUserState(payload?.userId);
    if (!st.telemetry.startedAt) st.telemetry.startedAt = Date.now();
    if (!st.telemetry.firstTokenAt) {
      st.telemetry.firstTokenAt = Date.now();
      st.telemetry.ttftMs = Math.max(1, st.telemetry.firstTokenAt - st.telemetry.startedAt);
    }
    st.telemetry.tokenCount += 1;
  });

  spindle.on('GENERATION_ENDED', (payload) => {
    const userId = payload?.userId;
    const st = getUserState(userId);
    const now = Date.now();
    const genStart = st.telemetry.firstTokenAt || st.telemetry.startedAt;
    const elapsedSec = Math.max(0.05, (now - genStart) / 1000);
    if (st.telemetry.tokenCount > 0) {
      st.telemetry.tps = Math.round((st.telemetry.tokenCount / elapsedSec) * 10) / 10;
    }
    if (st.telemetry.ttftMs != null) {
      st.telemetry.lastCacheHitGuess = st.telemetry.ttftMs < 2200 ? 'fast' : 'slow';
    }
    st.lastActivityAt = now;
    pushSnapshot(userId, payload?.chatId || st.activeChatId);
  });
} catch (err) {
  spindle.log?.warn?.('[TypeDeck Lumi] Telemetry event hook skipped:', err?.message || err);
}

// === Frontend <-> Backend Message Router ===
spindle.onFrontendMessage(async (payload, userId) => {
  if (!payload || typeof payload !== 'object') return;
  const st = getUserState(userId);

  try {
    switch (payload.type) {
      case 'init':
      case 'get_state': {
        await pushSnapshot(userId, payload.chatId || null);
        break;
      }

      case 'chat_changed': {
        const newChatId = payload.chatId || null;
        if (newChatId !== st.activeChatId) {
          st.activeChatId = newChatId;
          st.prevPrompt = null;
          st.currPrompt = null;
          st.analysis = null;
        }
        const cfg = await loadUserConfig(userId);
        if (cfg.perChatTempEnabled && newChatId && typeof cfg.chatTemps[newChatId] === 'number') {
          const { preset } = await getActivePresetSafe(newChatId, userId);
          if (preset?.id && spindle.presets?.update) {
            await spindle.presets.update(
              preset.id,
              {
                expected_cache_revision: preset.cache_revision,
                parameters: { ...(preset.parameters || {}), temperature: cfg.chatTemps[newChatId] },
              },
              userId ? { userId } : undefined
            );
          }
        }
        await pushSnapshot(userId, newChatId);
        break;
      }

      case 'save_config': {
        await saveUserConfig(userId, payload.patch || {});
        await pushSnapshot(userId);
        break;
      }

      case 'set_nudge': {
        st.ephemeralNudge = String(payload.text || '');
        spindle.sendToFrontend({ type: 'nudge_updated', text: st.ephemeralNudge }, userId);
        break;
      }

      case 'warm_cache': {
        if (!st.currPrompt || !st.currPrompt.length) {
          spindle.toast?.warning?.('Send at least one message first to build a prompt prefix.', userId);
          spindle.sendToFrontend({ type: 'warm_done', ok: false }, userId);
          return;
        }
        const warmMessages = st.currPrompt.map(b => ({ role: b.role, content: b.content }));
        warmMessages.push({ role: 'user', content: '.' });
        await spindle.generate.quiet(
          {
            messages: warmMessages,
            parameters: { max_tokens: 1 },
          },
          userId
        );
        st.lastActivityAt = Date.now();
        spindle.toast?.success?.('Prompt cache warmed (1-token ping).', userId);
        spindle.sendToFrontend({ type: 'warm_done', ok: true, lastActivityAt: st.lastActivityAt }, userId);
        break;
      }

      case 'update_sampler': {
        const { preset } = await getActivePresetSafe(st.activeChatId, userId);
        if (!preset?.id) {
          spindle.toast?.warning?.('No active preset found.', userId);
          return;
        }
        const currentSampler = extractPresetSampler(preset, st.lastInterceptorMaxCtx);
        const incoming = payload.params || {};
        const nextParams = { ...(preset.parameters || {}) };
        const nextPrompts = { ...(preset.prompts || {}) };
        let promptsTouched = false;

        for (const [k, v] of Object.entries(incoming)) {
          if (k === 'max_context') {
            const num = Math.max(1024, Number(v) || 32768);
            nextParams.max_context = num;
            if (currentSampler.max_context_key && currentSampler.max_context_key !== 'max_context') {
              nextParams[currentSampler.max_context_key] = num;
            }
            if (preset.prompts && typeof preset.prompts === 'object' && ('max_context' in preset.prompts || 'context_size' in preset.prompts)) {
              if ('max_context' in preset.prompts) nextPrompts.max_context = num;
              if ('context_size' in preset.prompts) nextPrompts.context_size = num;
              promptsTouched = true;
            }
            st.lastInterceptorMaxCtx = num;
          } else if (k === 'max_tokens') {
            const num = Math.max(64, Number(v) || 2048);
            nextParams.max_tokens = num;
            if (currentSampler.max_tokens_key && currentSampler.max_tokens_key !== 'max_tokens') {
              nextParams[currentSampler.max_tokens_key] = num;
            }
          } else {
            nextParams[k] = v;
          }
        }

        const updateBody = {
          expected_cache_revision: preset.cache_revision,
          parameters: nextParams,
        };
        if (promptsTouched) updateBody.prompts = nextPrompts;

        await spindle.presets.update(
          preset.id,
          updateBody,
          userId ? { userId } : undefined
        );

        if (incoming.temperature !== undefined && st.activeChatId) {
          const cfg = await loadUserConfig(userId);
          if (cfg.perChatTempEnabled) {
            cfg.chatTemps[st.activeChatId] = Number(incoming.temperature);
            await saveUserConfig(userId, { chatTemps: cfg.chatTemps });
          }
        }
        await pushSnapshot(userId);
        break;
      }

      case 'toggle_block': {
        const { preset } = await getActivePresetSafe(st.activeChatId, userId);
        if (!preset?.id || !payload.blockId) return;
        if (spindle.presets?.blocks?.update) {
          await spindle.presets.blocks.update(
            preset.id,
            payload.blockId,
            { enabled: Boolean(payload.enabled) },
            userId ? { userId } : undefined
          );
        } else {
          const nextOrder = (preset.prompt_order || []).map(b =>
            String(b.id || b.identifier) === String(payload.blockId)
              ? { ...b, enabled: Boolean(payload.enabled) }
              : b
          );
          await spindle.presets.update(
            preset.id,
            { expected_cache_revision: preset.cache_revision, prompt_order: nextOrder },
            userId ? { userId } : undefined
          );
        }
        await pushSnapshot(userId);
        break;
      }

      case 'toggle_block': {
        const preset = await getActivePresetSafe(st.activeChatId, userId);
        if (!preset?.id || !payload.blockId) return;
        if (spindle.presets?.blocks?.update) {
          await spindle.presets.blocks.update(
            preset.id,
            payload.blockId,
            { enabled: Boolean(payload.enabled) },
            userId ? { userId } : undefined
          );
        } else {
          const nextOrder = (preset.prompt_order || []).map(b =>
            String(b.id || b.identifier) === String(payload.blockId)
              ? { ...b, enabled: Boolean(payload.enabled) }
              : b
          );
          await spindle.presets.update(preset.id, { prompt_order: nextOrder }, userId ? { userId } : undefined);
        }
        await pushSnapshot(userId);
        break;
      }

      case 'list_characters': {
        const res = await spindle.characters.list({ limit: 150, offset: 0, ...(userId ? { userId } : {}) });
        const list = (Array.isArray(res?.data) ? res.data : []).map(c => ({
          id: c.id,
          name: c.name || 'Unnamed',
          tags: Array.isArray(c.tags) ? c.tags.slice(0, 3) : [],
          creator: c.creator || '',
          avatarUrl: c.avatar_url || `/api/v1/characters/${encodeURIComponent(c.id)}/avatar`,
        }));
        spindle.sendToFrontend({ type: 'characters_list', characters: list }, userId);
        break;
      }

      case 'open_preset_editor': {
        if (spindle.ui?.openDrawerTab) {
          await spindle.ui.openDrawerTab('presets', userId ? { userId } : undefined);
        }
        if (payload.blockName || payload.blockId) {
          spindle.sendToFrontend(
            {
              type: 'locate_preset_block',
              blockId: payload.blockId || null,
              blockName: payload.blockName || null,
            },
            userId
          );
        }
        break;
      }

      case 'count_draft': {
        const text = String(payload.text || '');
        if (!text.trim()) {
          spindle.sendToFrontend({ type: 'draft_tokens', tokens: 0 }, userId);
          return;
        }
        let tokens = estimateTokens(text);
        try {
          if (spindle.tokens?.countText) {
            const res = await spindle.tokens.countText(text, { modelSource: 'main', ...(userId ? { userId } : {}) });
            if (typeof res?.total_tokens === 'number') tokens = res.total_tokens;
            else if (typeof res?.tokens === 'number') tokens = res.tokens;
            else if (typeof res === 'number') tokens = res;
          }
        } catch {
          // Keep heuristic fallback
        }
        spindle.sendToFrontend({ type: 'draft_tokens', tokens }, userId);
        break;
      }
    }
  } catch (err) {
    spindle.log?.error?.('[TypeDeck Lumi] Message error:', payload.type, err?.message || err);
    spindle.toast?.error?.(`TypeDeck Lumi: ${err?.message || 'Action failed'}`, userId);
  }
});

spindle.log?.info?.('[TypeDeck Lumi] Backend worker loaded.');
