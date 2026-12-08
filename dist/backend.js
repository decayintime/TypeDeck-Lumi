// TypeDeck Lumi — Lumiverse Spindle Backend Worker
// Author: decayintime (https://github.com/decayintime/typedeck-lumi)

const CONFIG_FILE = 'typedeck_lumi_config.json';

const LIGHT_ANTISLOP_PROMPT = `[Anti-Slop Prose Guardrail (Light) — keep writing fresh and natural:]
- Avoid overused AI prose clichés: "smell of ozone", "breath hitched", "heart skipped a beat", "shiver down the spine", "smile didn't reach his/her eyes", "ghost of a smile", and formulaic "not X, but Y" contrasts.`;

const DEFAULT_ANTISLOP_PROMPT = `[Anti-Slop Prose Guardrail — keep writing fresh, grounded, and natural:]
- Avoid overused AI prose clichés and stock metaphors: "smell of ozone", "white knuckles", "breath hitched", "heart skipped a beat", "shiver down the spine", "smile didn't reach his/her eyes", "ghost of a smile", "air thickened", "silence stretched/hung", "jaw ticked/clenched", "something shifted inside", "it wasn't a question", and formulaic "not X, but Y" contrasts.
- Avoid repetitive stock body-language and melodramatic dialogue tags (growled, purred, husky/hoarse whisper, eyes darkened, predatory, dangerously low/close, towering, claiming, ministrations). Ground reactions in specific, original physical details and natural subtext instead.`;

const DEFAULT_NUDGE_TEMPLATES = [
  {
    id: 'tpl_slow',
    name: 'Slow Down & Body Language',
    folder: 'Pacing',
    text: 'Slow the pacing of this scene down. Focus on grounded physical details, subtle body language, and natural subtext.',
  },
  {
    id: 'tpl_advance',
    name: 'Advance Scene',
    folder: 'Pacing',
    text: 'Move the scene forward with a concrete action, environmental beat, or conversational shift rather than stalling.',
  },
  {
    id: 'tpl_concise',
    name: 'Keep It Punchy',
    folder: 'Prose',
    text: 'Keep this reply concise, focused, and natural—avoid purple prose or repeating beats from the previous turn.',
  },
];

const SIM_STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'your', 'you', 'are', 'not', 'but', 'have',
  'will', 'can', 'all', 'any', 'into', 'only', 'must', 'should', 'always', 'never', 'they', 'them',
  'their', 'there', 'when', 'what', 'where', 'which', 'who', 'how', 'about', 'more', 'some', 'such',
  'than', 'then', 'also', 'just', 'like', 'make', 'use', 'using', 'char', 'user',
]);

function getDefaultConfig() {
  return {
    ttlMinutes: 5,
    cacheWarmerEnabled: true,
    zenMode: false,
    barColorMode: 'theme', // 'theme' | 'char' | 'gradient' | 'hex'
    barGradient: 'aurora',
    barColor: '#c4b5fd',
    autocloseEnabled: true,
    perChatTempEnabled: false,
    chatTemps: {},
    antiSlopEnabled: false,
    antiSlopStrength: 'strict', // 'light' | 'strict' | 'custom'
    antiSlopPrompt: DEFAULT_ANTISLOP_PROMPT,
    customBannedWords: [],
    stickyNudges: {}, // { [chatId]: { enabled: boolean, text: string } }
    favoriteCharIds: [],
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
      activeCharId: null,
      hintPresetId: null,
      lastConnectionId: null,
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
        cacheWarmerEnabled: parsed.cacheWarmerEnabled !== false,
        barColorMode: ['theme', 'char', 'gradient', 'hex'].includes(parsed.barColorMode) ? parsed.barColorMode : (parsed.barColor ? 'hex' : 'theme'),
        barGradient: typeof parsed.barGradient === 'string' && parsed.barGradient ? parsed.barGradient : 'aurora',
        barColor: typeof parsed.barColor === 'string' && parsed.barColor ? parsed.barColor : '#c4b5fd',
        chatTemps: parsed.chatTemps && typeof parsed.chatTemps === 'object' ? parsed.chatTemps : {},
        stickyNudges: parsed.stickyNudges && typeof parsed.stickyNudges === 'object' ? parsed.stickyNudges : {},
        customBannedWords: Array.isArray(parsed.customBannedWords) ? parsed.customBannedWords : [],
        favoriteCharIds: Array.isArray(parsed.favoriteCharIds) ? parsed.favoriteCharIds : [],
        nudgeTemplates: Array.isArray(parsed.nudgeTemplates)
          ? parsed.nudgeTemplates.map(t => ({ ...t, folder: (t.folder || 'General').trim() || 'General' }))
          : [...DEFAULT_NUDGE_TEMPLATES],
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

function findNumericDeep(root, keyRegex, minVal = -Infinity, maxVal = Infinity, maxDepth = 4) {
  const visited = new Set();
  const walk = (obj, path, depth) => {
    if (!obj || typeof obj !== 'object' || depth > maxDepth || visited.has(obj)) return null;
    visited.add(obj);
    for (const [k, v] of Object.entries(obj)) {
      if (v !== null && v !== undefined && v !== '' && typeof v !== 'object' && typeof v !== 'boolean') {
        const num = Number(v);
        if (!Number.isNaN(num) && Number.isFinite(num) && keyRegex.test(k) && num >= minVal && num <= maxVal) {
          return { value: num, key: k, path: [...path, k] };
        }
      }
    }
    for (const [k, v] of Object.entries(obj)) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const hit = walk(v, [...path, k], depth + 1);
        if (hit) return hit;
      }
    }
    return null;
  };
  return walk(root, [], 0);
}

function setByPath(root, path, value) {
  if (!root || !Array.isArray(path) || !path.length) return;
  let cur = root;
  for (let i = 0; i < path.length - 1; i++) {
    const seg = path[i];
    if (!cur[seg] || typeof cur[seg] !== 'object') cur[seg] = {};
    cur = cur[seg];
  }
  cur[path[path.length - 1]] = value;
}

async function getActiveConnectionSafe(userId) {
  try {
    if (!spindle.connections?.list) return null;
    let list = null;
    const attempts = [
      () => (userId ? spindle.connections.list({ userId }) : spindle.connections.list()),
      () => spindle.connections.list(),
      () => (userId ? spindle.connections.list(userId) : null),
    ];
    for (const fn of attempts) {
      try {
        const res = await fn();
        const arr = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
        if (arr.length) {
          list = arr;
          break;
        }
      } catch {}
    }
    if (!list || !list.length) return null;
    const active = list.find(c => c && (c.active || c.is_active || c.is_default)) || list[0] || null;
    if (active?.id && spindle.connections?.get) {
      try {
        const full = await spindle.connections.get(active.id, userId ? { userId } : undefined);
        if (full) return full;
      } catch {
        try {
          const full = await spindle.connections.get(active.id);
          if (full) return full;
        } catch {}
      }
    }
    return active;
  } catch {
    return null;
  }
}

function extractPresetSampler(preset, activeConn = null, fallbackMaxCtx = null) {
  const searchTargets = [
    { name: 'parameters', obj: preset?.parameters },
    { name: 'prompts', obj: preset?.prompts },
    { name: 'metadata', obj: preset?.metadata },
    { name: 'connection', obj: activeConn },
  ];

  const findInTargets = (regex, minV, maxV) => {
    for (const t of searchTargets) {
      if (!t.obj || typeof t.obj !== 'object') continue;
      const hit = findNumericDeep(t.obj, regex, minV, maxV, 4);
      if (hit) return { ...hit, section: t.name };
    }
    return null;
  };

  const ctxHit = findInTargets(/^(openai_)?(max_?context(_tokens)?|context_?(size|length|limit|window)|n_ctx)$/i, 1024, 10000000);
  const respHit = findInTargets(/^(openai_)?(max_?(tokens|response(_tokens)?|output(_tokens)?|length)|response_length)$/i, 16, 500000);
  const tempHit = findInTargets(/^(temperature|temp)$/i, 0, 5);
  const topPHit = findInTargets(/^top_?p$/i, 0, 1);
  const minPHit = findInTargets(/^min_?p$/i, 0, 1);
  const freqHit = findInTargets(/^(frequency|freq)_?penalty$/i, -2, 2);
  const presHit = findInTargets(/^(presence|pres)_?penalty$/i, -2, 2);

  const maxContext = (ctxHit && ctxHit.value > 0)
    ? ctxHit.value
    : (fallbackMaxCtx && fallbackMaxCtx > 0 ? fallbackMaxCtx : 32768);

  return {
    max_context: maxContext,
    max_context_hit: ctxHit ? { section: ctxHit.section, path: ctxHit.path } : null,
    max_tokens: respHit && respHit.value > 0 ? respHit.value : 2048,
    max_tokens_hit: respHit ? { section: respHit.section, path: respHit.path } : null,
    temperature: tempHit ? tempHit.value : 1.0,
    temp_hit: tempHit ? { section: tempHit.section, path: tempHit.path } : null,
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
  }
  const minBi = Math.min(a.bigrams.size, b.bigrams.size);
  const bOverlap = minBi > 0 ? bInter / minBi : 0;

  return Math.max(jaccard, wOverlap * 0.65 + bOverlap * 0.35);
}

function analyzePresetBlocks(rawBlocks, blockStates = {}) {
  const blocks = (Array.isArray(rawBlocks) ? rawBlocks : [])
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
  if (normSent.length < 8) return null;

  const tagMatch = normSent.match(/^<([a-z0-9_-]{3,40})>/);
  if (tagMatch) {
    const tagToken = `<${tagMatch[1]}>`;
    const byTag = presetBlocks.find(pb => String(pb.content || '').toLowerCase().includes(tagToken));
    if (byTag) return byTag;
  }

  for (const pb of presetBlocks) {
    const raw = String(pb.content || '').trim();
    if (raw.length < 10) continue;

    const staticParts = raw
      .split(/\{\{[^}]+\}\}/g)
      .map(s => s.replace(/\s+/g, ' ').trim().toLowerCase())
      .filter(s => s.length >= 14);

    if (staticParts.some(part => normSent.includes(part.slice(0, 56)))) {
      return pb;
    }

    const normPb = raw.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normPb.length >= 14 && (normSent.includes(normPb.slice(0, 56)) || normPb.includes(normSent.slice(0, 56)))) {
      return pb;
    }
  }
  return null;
}

// === Safe Dual-Scope Preset Helpers ===
async function safePresetGet(presetId, userId) {
  if (!presetId || !spindle.presets?.get) return null;
  try {
    const p = await spindle.presets.get(presetId);
    if (p) return p;
  } catch {}
  if (userId) {
    try {
      const p = await spindle.presets.get(presetId, userId);
      if (p) return p;
    } catch {}
  }
  return null;
}

async function safePresetList(userId) {
  if (!spindle.presets?.list) return [];
  const attempts = [{ limit: 100, offset: 0 }];
  if (userId) attempts.push({ limit: 100, offset: 0, userId });
  for (const opts of attempts) {
    try {
      const res = await spindle.presets.list(opts);
      const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
      if (list.length) return list;
    } catch {}
  }
  return [];
}

async function safePresetBlocksList(presetId, userId) {
  if (!presetId || !spindle.presets?.blocks?.list) return [];
  try {
    const res = await spindle.presets.blocks.list(presetId);
    if (Array.isArray(res) && res.length) return res;
  } catch {}
  if (userId) {
    try {
      const res = await spindle.presets.blocks.list(presetId, userId);
      if (Array.isArray(res) && res.length) return res;
    } catch {}
  }
  return [];
}

async function safePresetGetActive(chatId, userId) {
  if (!spindle.presets?.getActive) return null;
  const attempts = [];
  if (chatId) attempts.push(() => spindle.presets.getActive(chatId));
  attempts.push(() => spindle.presets.getActive());
  if (chatId && userId) attempts.push(() => spindle.presets.getActive(chatId, userId));
  if (userId) attempts.push(() => spindle.presets.getActive(undefined, userId));

  for (const fn of attempts) {
    try {
      const res = await fn();
      if (res && (res.preset_id || res.id || res.preset)) return res;
    } catch {}
  }
  return null;
}

async function getActivePresetWithStates(chatId, userId, hintPresetId = null) {
  const active = await safePresetGetActive(chatId, userId);
  const blockStates = active?.block_states || {};

  if (active?.preset_id) {
    const preset = await safePresetGet(active.preset_id, userId);
    if (preset) return { preset, blockStates, activeSource: active.source || 'active' };
  }
  if (active?.preset) {
    return { preset: active.preset, blockStates, activeSource: active.source || 'active' };
  }
  if (active?.id) {
    return { preset: active, blockStates, activeSource: active.source || 'active' };
  }

  if (hintPresetId) {
    const preset = await safePresetGet(hintPresetId, userId);
    if (preset) return { preset, blockStates, activeSource: 'hint' };
  }

  const list = await safePresetList(userId);
  if (list.length) {
    const full = list[0]?.id ? await safePresetGet(list[0].id, userId) : null;
    return { preset: full || list[0], blockStates: {}, activeSource: 'list_first' };
  }

  return { preset: null, blockStates: {}, activeSource: 'none' };
}

async function safePresetUpdate(presetId, input, userId) {
  if (!spindle.presets?.update) return null;
  try {
    return await spindle.presets.update(presetId, input);
  } catch {
    if (userId) return await spindle.presets.update(presetId, input, userId);
    throw new Error('Preset update failed');
  }
}

async function safeBlockUpdate(presetId, blockId, input, userId) {
  if (!spindle.presets?.blocks?.update) return null;
  try {
    return await spindle.presets.blocks.update(presetId, blockId, input);
  } catch {
    if (userId) {
      try {
        return await spindle.presets.blocks.update(presetId, blockId, input, userId);
      } catch {}
    }
    return null;
  }
}

async function getActiveChatAvatarUrl(chatId, userId) {
  if (!chatId || !spindle.chats?.get) return null;
  try {
    let chat = null;
    try {
      chat = await spindle.chats.get(chatId);
    } catch {
      if (userId) chat = await spindle.chats.get(chatId, userId);
    }
    const charId = chat?.character_id || chat?.characterId || chat?.character?.id || null;
    if (charId) return `/api/v1/characters/${encodeURIComponent(String(charId))}/avatar`;
  } catch {}
  return null;
}

async function estimateChatHistoryTokensSafe(chatId, userId) {
  if (!chatId) return 0;
  try {
    if (typeof spindle.tokens?.countChat === 'function') {
      const res = await spindle.tokens.countChat(chatId, { modelSource: 'main' });
      if (typeof res?.total_tokens === 'number' && res.total_tokens >= 0) return res.total_tokens;
    }
  } catch {}
  try {
    if (typeof spindle.tokens?.countChat === 'function') {
      const res = await spindle.tokens.countChat(chatId);
      if (typeof res?.total_tokens === 'number' && res.total_tokens >= 0) return res.total_tokens;
    }
  } catch {}
  if (!spindle.chats) return 0;
  try {
    let msgs = null;
    if (typeof spindle.chats.getMessages === 'function') {
      const res = await spindle.chats.getMessages(chatId);
      msgs = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : null;
    } else if (typeof spindle.chats.get === 'function') {
      const chat = await spindle.chats.get(chatId);
      msgs = Array.isArray(chat?.messages) ? chat.messages : null;
    }
    if (!msgs) return 0;
    return msgs.reduce((sum, m) => sum + estimateTokens(flattenContent(m?.content ?? m?.mes ?? '')), 0);
  } catch {
    return 0;
  }
}

function buildContextBreakdown(blocksList, currPrompt, maxContext, fallbackChatTokens = 0) {
  const max = Math.max(1024, Number(maxContext) || 32768);
  const sent = currPrompt || [];
  let systemTokens = 0;
  let chatTokens = 0;

  for (const b of sent) {
    if (b.isChatHistory || b.role === 'user' || b.role === 'assistant') {
      chatTokens += b.tokens;
    } else {
      systemTokens += b.tokens;
    }
  }

  const presetBlockTokens = (blocksList || [])
    .filter(b => b.enabled)
    .reduce((s, b) => s + b.tokens, 0);

  const isExact = sent.length > 0;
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

async function getDrawerTabsSafe(userId) {
  try {
    if (!spindle.ui?.getDrawerTabs) return [];
    const tabs = await spindle.ui.getDrawerTabs(userId ? { userId } : undefined);
    return Array.isArray(tabs) ? tabs : [];
  } catch {
    try {
      const tabs = await spindle.ui.getDrawerTabs();
      return Array.isArray(tabs) ? tabs : [];
    } catch {
      return [];
    }
  }
}

async function buildFullSnapshot(userId, chatIdOverride = null, presetIdOverride = null) {
  const st = getUserState(userId);
  const cfg = await loadUserConfig(userId);
  const chatId = chatIdOverride || st.activeChatId || null;
  if (chatId) st.activeChatId = chatId;
  if (presetIdOverride) st.hintPresetId = presetIdOverride;

  const [{ preset, blockStates, activeSource }, presetsRaw, activeConn, fallbackChatTok, drawerTabs, activeCharAvatarUrl] = await Promise.all([
    getActivePresetWithStates(chatId, userId, st.hintPresetId),
    safePresetList(userId),
    getActiveConnectionSafe(userId),
    st.currPrompt?.length ? Promise.resolve(0) : estimateChatHistoryTokensSafe(chatId, userId),
    getDrawerTabsSafe(userId),
    getActiveChatAvatarUrl(chatId, userId),
  ]);

  if (activeConn?.id && !st.lastConnectionId) {
    st.lastConnectionId = String(activeConn.id);
  }

  let rawBlocks = Array.isArray(preset?.prompt_order) ? preset.prompt_order : [];
  if (!rawBlocks.length && preset?.id) {
    rawBlocks = await safePresetBlocksList(preset.id, userId);
  }

  const presetsList = presetsRaw.map(p => ({ id: p.id, name: p.name || 'Unnamed Preset' }));
  const sampler = extractPresetSampler(preset, activeConn, st.lastInterceptorMaxCtx);
  const { blocks, duplicates, flaggedBlockIds } = analyzePresetBlocks(rawBlocks, blockStates);

  st.duplicates = duplicates;
  st.flaggedBlockIds = flaggedBlockIds;
  st.breakdown = buildContextBreakdown(blocks, st.currPrompt, sampler.max_context, fallbackChatTok);

  const sentBlocks = (st.currPrompt || []).map(b => {
    const matched = b.role === 'system' ? matchSentBlockToPreset(b.content, blocks) : null;
    return {
      index: b.index,
      role: b.role,
      tokens: b.tokens,
      preview: b.content.replace(/\s+/g, ' ').trim().slice(0, 88) || '(empty)',
      fullPreview: b.content.slice(0, 12000),
      matchedBlockId: matched ? matched.id : null,
      matchedBlockName: matched ? matched.name : null,
      matchedBlockEnabled: matched ? matched.enabled : null,
    };
  });

  let enrichedAnalysis = st.analysis;
  if (enrichedAnalysis && enrichedAnalysis.breakIdx >= 0 && sentBlocks[enrichedAnalysis.breakIdx]) {
    const sb = sentBlocks[enrichedAnalysis.breakIdx];
    enrichedAnalysis = {
      ...enrichedAnalysis,
      matchedBlockId: sb.matchedBlockId,
      matchedBlockName: sb.matchedBlockName,
      fullPreview: sb.fullPreview,
    };
  }

  return {
    type: 'state_snapshot',
    chatId,
    activeCharAvatarUrl,
    config: cfg,
    ephemeralNudge: st.ephemeralNudge,
    lastActivityAt: st.lastActivityAt,
    telemetry: st.telemetry,
    analysis: enrichedAnalysis,
    breakdown: st.breakdown,
    duplicates,
    flaggedBlockIds,
    activePresetId: preset?.id || null,
    activePresetName: preset?.name || 'No Preset',
    presets: presetsList,
    sampler: {
      temperature: sampler.temperature,
      max_context: sampler.max_context,
      max_tokens: sampler.max_tokens,
      top_p: sampler.top_p,
      min_p: sampler.min_p,
      frequency_penalty: sampler.frequency_penalty,
      presence_penalty: sampler.presence_penalty,
    },
    blocks: blocks.map(b => ({
      id: b.id,
      name: b.name,
      role: b.role,
      enabled: b.enabled,
      tokens: b.tokens,
      flag: flaggedBlockIds[b.id] || null,
    })),
    sentBlocks,
    debugInfo: {
      activeSource,
      connId: st.lastConnectionId || activeConn?.id || 'none',
      ctxHit: sampler.max_context_hit ? `${sampler.max_context_hit.section}.${sampler.max_context_hit.path.join('.')}` : 'fallback',
      paramKeys: preset?.parameters ? Object.keys(preset.parameters).slice(0, 12) : [],
      drawerTabIds: drawerTabs.map(t => t.id).slice(0, 12),
    },
  };
}

async function pushSnapshot(userId, chatIdOverride = null, presetIdOverride = null) {
  const snap = await buildFullSnapshot(userId, chatIdOverride, presetIdOverride);
  spindle.sendToFrontend(snap, userId);
}

function composeAntiSlopText(cfg) {
  const strength = cfg.antiSlopStrength || 'strict';
  const parts = [];

  if (strength === 'light') {
    parts.push(LIGHT_ANTISLOP_PROMPT);
  } else if (strength === 'strict') {
    parts.push((cfg.antiSlopPrompt || DEFAULT_ANTISLOP_PROMPT).trim());
  } else if (strength === 'custom' && (cfg.antiSlopPrompt || '').trim() && cfg.antiSlopPrompt.trim() !== DEFAULT_ANTISLOP_PROMPT.trim()) {
    parts.push(cfg.antiSlopPrompt.trim());
  }

  const banned = Array.isArray(cfg.customBannedWords)
    ? cfg.customBannedWords.map(w => String(w || '').trim()).filter(Boolean)
    : [];

  if (banned.length) {
    const header = parts.length ? '' : '[Anti-Slop Custom Banned Words — strictly avoid using these words or phrases:]\n';
    parts.push(`${header}- Strictly avoid these banned words and phrases: ${banned.map(w => `"${w}"`).join(', ')}.`);
  }

  return parts.join('\n').trim();
}

function extractFolderFromChar(c) {
  const ext = c?.extensions || {};
  const candidates = [
    c?.folder_name,
    c?.folderName,
    typeof c?.folder === 'string' ? c.folder : c?.folder?.name,
    ext.folder,
    ext.folder_name,
    ext.folderName,
    ext.lumiverse?.folder,
    ext.lumiverse?.folder_name,
    ext.character_folder,
  ];
  for (const val of candidates) {
    if (typeof val === 'string' && val.trim()) return val.trim();
  }
  return '';
}

// === Prompt Interceptor: Ephemeral Nudge + Sticky OOC + Anti-Slop + Cache Analyzer ===
spindle.registerInterceptor(async (messages, context) => {
  const userId = context?.userId;
  const chatId = context?.chatId || null;
  const st = getUserState(userId);
  const cfg = await loadUserConfig(userId);
  if (chatId) st.activeChatId = chatId;
  if (context?.presetId) st.hintPresetId = context.presetId;
  if (context?.connectionId || context?.connection_id) {
    st.lastConnectionId = String(context.connectionId || context.connection_id);
  }

  const ctxCap = findNumericDeep(
    context,
    /^(openai_)?(max_?context(_tokens)?|context_?(size|length|limit|window)|n_ctx)$/i,
    1024,
    10000000,
    3
  );
  if (ctxCap && ctxCap.value > 0) {
    st.lastInterceptorMaxCtx = ctxCap.value;
  }

  const nextMessages = Array.isArray(messages) ? [...messages] : [];
  const breakdownEntries = [];

  if (cfg.antiSlopEnabled) {
    const slopText = composeAntiSlopText(cfg);
    if (slopText) {
      const idx = nextMessages.length;
      nextMessages.push({
        role: 'system',
        content: slopText,
      });
      breakdownEntries.push({ messageIndex: idx, name: 'TypeDeck: Anti-Slop Shield' });
    }
  }

  const stickyEntry = chatId ? cfg.stickyNudges?.[chatId] : null;
  if (stickyEntry && stickyEntry.enabled && String(stickyEntry.text || '').trim()) {
    const idx = nextMessages.length;
    nextMessages.push({
      role: 'system',
      content: `[Persistent Director Note — apply throughout this chat]\n${stickyEntry.text.trim()}`,
    });
    breakdownEntries.push({ messageIndex: idx, name: 'TypeDeck: Sticky OOC' });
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

  setTimeout(() => pushSnapshot(userId, chatId, context?.presetId || null), 50);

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
        if (payload.connectionId) st.lastConnectionId = String(payload.connectionId);
        await pushSnapshot(userId, payload.chatId || null, payload.activePresetId || null);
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
        if (payload.activePresetId) st.hintPresetId = payload.activePresetId;
        if (payload.connectionId) st.lastConnectionId = String(payload.connectionId);
        const cfg = await loadUserConfig(userId);
        if (cfg.perChatTempEnabled && newChatId && typeof cfg.chatTemps[newChatId] === 'number') {
          const { preset } = await getActivePresetWithStates(newChatId, userId, st.hintPresetId);
          if (preset?.id) {
            await safePresetUpdate(
              preset.id,
              {
                expected_cache_revision: preset.cache_revision,
                parameters: { ...(preset.parameters || {}), temperature: cfg.chatTemps[newChatId] },
              },
              userId
            );
          }
        }
        await pushSnapshot(userId, newChatId, payload.activePresetId || null);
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
        const cfg = await loadUserConfig(userId);
        if (cfg.cacheWarmerEnabled === false) {
          spindle.toast?.info?.('Cache Warmer is disabled in settings.', userId);
          spindle.sendToFrontend({ type: 'warm_done', ok: false }, userId);
          return;
        }
        if (!st.currPrompt || !st.currPrompt.length) {
          spindle.toast?.warning?.('Send at least one message first to build a prompt prefix.', userId);
          spindle.sendToFrontend({ type: 'warm_done', ok: false }, userId);
          return;
        }

        const activeConn = await getActiveConnectionSafe(userId);
        const connId = String(payload.connectionId || st.lastConnectionId || activeConn?.id || '').trim() || undefined;

        const warmMessages = st.currPrompt.map(b => ({ role: b.role, content: b.content }));
        warmMessages.push({ role: 'user', content: '.' });

        const baseOpts = {
          messages: warmMessages,
          parameters: { max_tokens: 1 },
          reasoning: { source: 'off' },
          ...(connId ? { connection_id: connId } : {}),
        };

        try {
          await spindle.generate.quiet({ ...baseOpts, ...(userId ? { userId } : {}) });
        } catch (err) {
          const msg = String(err?.message || '');
          if (userId && /userId/i.test(msg)) {
            await spindle.generate.quiet(baseOpts, userId);
          } else if (connId && spindle.generate?.raw) {
            await spindle.generate.raw({ ...baseOpts, ...(userId ? { userId } : {}) });
          } else {
            throw err;
          }
        }

        st.lastActivityAt = Date.now();
        spindle.toast?.success?.('Prompt cache warmed (1-token ping).', userId);
        spindle.sendToFrontend({ type: 'warm_done', ok: true, lastActivityAt: st.lastActivityAt }, userId);
        break;
      }

      case 'update_sampler': {
        const { preset } = await getActivePresetWithStates(st.activeChatId, userId, st.hintPresetId);
        if (!preset?.id) {
          spindle.toast?.warning?.('No active preset found.', userId);
          return;
        }
        const activeConn = await getActiveConnectionSafe(userId);
        const curSampler = extractPresetSampler(preset, activeConn, st.lastInterceptorMaxCtx);
        const incoming = payload.params || {};

        const nextParameters = JSON.parse(JSON.stringify(preset.parameters || {}));
        const nextPrompts = JSON.parse(JSON.stringify(preset.prompts || {}));
        let touchedPrompts = false;

        for (const [k, v] of Object.entries(incoming)) {
          if (k === 'max_context') {
            const num = Math.max(1024, Number(v) || 32768);
            if (curSampler.max_context_hit?.section === 'prompts') {
              setByPath(nextPrompts, curSampler.max_context_hit.path, num);
              touchedPrompts = true;
            } else if (curSampler.max_context_hit?.section === 'parameters') {
              setByPath(nextParameters, curSampler.max_context_hit.path, num);
            } else {
              nextParameters.maxContext = num;
            }
            st.lastInterceptorMaxCtx = num;
          } else if (k === 'max_tokens') {
            const num = Math.max(64, Number(v) || 2048);
            if (curSampler.max_tokens_hit?.section === 'prompts') {
              setByPath(nextPrompts, curSampler.max_tokens_hit.path, num);
              touchedPrompts = true;
            } else if (curSampler.max_tokens_hit?.section === 'parameters') {
              setByPath(nextParameters, curSampler.max_tokens_hit.path, num);
            } else {
              nextParameters.max_tokens = num;
            }
          } else if (k === 'temperature') {
            if (curSampler.temp_hit?.section === 'parameters') {
              setByPath(nextParameters, curSampler.temp_hit.path, v);
            } else {
              nextParameters.temperature = v;
            }
          } else {
            nextParameters[k] = v;
          }
        }

        const updatePayload = {
          expected_cache_revision: preset.cache_revision,
          parameters: nextParameters,
        };
        if (touchedPrompts) updatePayload.prompts = nextPrompts;

        await safePresetUpdate(preset.id, updatePayload, userId);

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

      case 'get_block_detail': {
        const blockId = String(payload.blockId || '');
        if (!blockId) return;
        const { preset, blockStates } = await getActivePresetWithStates(st.activeChatId, userId, st.hintPresetId);
        let rawBlocks = Array.isArray(preset?.prompt_order) ? preset.prompt_order : [];
        if (!rawBlocks.length && preset?.id) rawBlocks = await safePresetBlocksList(preset.id, userId);
        const found = rawBlocks.find(b => String(b.id || b.identifier) === blockId);
        if (found) {
          const effectiveEnabled =
            blockStates && Object.prototype.hasOwnProperty.call(blockStates, blockId)
              ? Boolean(blockStates[blockId])
              : found.enabled !== false;
          spindle.sendToFrontend({
            type: 'block_detail',
            blockId,
            name: String(found.name || found.id || 'Block'),
            role: String(found.role || 'system'),
            enabled: effectiveEnabled,
            content: String(found.content || ''),
          }, userId);
        }
        break;
      }

      case 'update_block_content': {
        const { preset } = await getActivePresetWithStates(st.activeChatId, userId, st.hintPresetId);
        if (!preset?.id || !payload.blockId) return;
        const patch = {};
        if (typeof payload.content === 'string') patch.content = payload.content;
        if (typeof payload.enabled === 'boolean') patch.enabled = payload.enabled;

        const updated = await safeBlockUpdate(preset.id, payload.blockId, patch, userId);
        if (!updated) {
          const nextOrder = (preset.prompt_order || []).map(b =>
            String(b.id || b.identifier) === String(payload.blockId) ? { ...b, ...patch } : b
          );
          await safePresetUpdate(
            preset.id,
            {
              expected_cache_revision: preset.cache_revision,
              prompt_order: nextOrder,
            },
            userId
          );
        }
        spindle.toast?.success?.('Preset block saved.', userId);
        await pushSnapshot(userId);
        break;
      }

      case 'toggle_block': {
        const { preset } = await getActivePresetWithStates(st.activeChatId, userId, st.hintPresetId);
        if (!preset?.id || !payload.blockId) return;
        const updated = await safeBlockUpdate(
          preset.id,
          payload.blockId,
          { enabled: Boolean(payload.enabled) },
          userId
        );
        if (!updated) {
          const nextOrder = (preset.prompt_order || []).map(b =>
            String(b.id || b.identifier) === String(payload.blockId)
              ? { ...b, enabled: Boolean(payload.enabled) }
              : b
          );
          await safePresetUpdate(
            preset.id,
            {
              expected_cache_revision: preset.cache_revision,
              prompt_order: nextOrder,
            },
            userId
          );
        }
        await pushSnapshot(userId);
        break;
      }

      case 'list_characters': {
        const cfg = await loadUserConfig(userId);
        const favSet = new Set(cfg.favoriteCharIds || []);
        const rawChars = [];
        let offset = 0;
        const pageSize = 200;

        for (let page = 0; page < 5; page++) {
          let res = null;
          try {
            res = await spindle.characters.list({ limit: pageSize, offset, ...(userId ? { userId } : {}) });
          } catch {
            res = await spindle.characters.list({ limit: pageSize, offset });
          }
          const batch = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
          rawChars.push(...batch);
          const total = typeof res?.total === 'number' ? res.total : batch.length;
          offset += batch.length;
          if (!batch.length || rawChars.length >= total) break;
        }

        const list = rawChars.map(c => {
          const id = String(c.id);
          const extFolder = extractFolderFromChar(c);
          const nativeFav = Boolean(c.is_favorite || c.isFavorite || c.favorite || c.favorited || c.extensions?.favorite);
          return {
            id,
            name: c.name || 'Unnamed',
            tags: Array.isArray(c.tags) ? c.tags : [],
            creator: c.creator || '',
            folder: extFolder || 'Uncategorized',
            isFavorite: nativeFav || favSet.has(id),
            avatarUrl: c.avatar_url || `/api/v1/characters/${encodeURIComponent(id)}/avatar`,
          };
        });
        spindle.sendToFrontend({ type: 'characters_list', characters: list }, userId);
        break;
      }

      case 'list_char_chats': {
        const charId = String(payload.characterId || '');
        if (!charId) return;
        let chatsRaw = [];
        try {
          const listApi = spindle.chats?.list || spindle.chat?.list;
          if (typeof listApi === 'function') {
            let res = null;
            const attempts = [
              { character_id: charId, limit: 100, offset: 0, ...(userId ? { userId } : {}) },
              { characterId: charId, limit: 100, offset: 0, ...(userId ? { userId } : {}) },
              { limit: 200, offset: 0, ...(userId ? { userId } : {}) },
              { limit: 200, offset: 0 },
            ];
            for (const opts of attempts) {
              try {
                res = await listApi(opts);
                const arr = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
                if (arr.length) {
                  chatsRaw = arr;
                  break;
                }
              } catch {}
            }
          }
        } catch {}

        const filtered = chatsRaw
          .filter(ch => {
            if (!ch) return false;
            const cid = String(ch.character_id || ch.characterId || ch.character?.id || '');
            return !cid || cid === charId;
          })
          .map(ch => ({
            id: String(ch.id || ch.chat_id || ''),
            title: String(ch.title || ch.name || 'Untitled Chat').trim() || 'Untitled Chat',
            messageCount: Number(ch.message_count ?? ch.messageCount ?? ch.messages?.length ?? 0),
            updatedAt: Number(ch.updated_at || ch.updatedAt || ch.last_message_at || ch.created_at || 0),
            preview: String(ch.last_message_preview || ch.lastMessagePreview || ch.preview || '').replace(/\s+/g, ' ').trim().slice(0, 90),
          }))
          .filter(ch => ch.id)
          .sort((a, b) => b.updatedAt - a.updatedAt);

        spindle.sendToFrontend({ type: 'char_chats_list', characterId: charId, chats: filtered }, userId);
        break;
      }

      case 'toggle_favorite_char': {
        const charId = String(payload.characterId || '');
        if (!charId) return;
        const cfg = await loadUserConfig(userId);
        const set = new Set(cfg.favoriteCharIds || []);
        if (set.has(charId)) set.delete(charId);
        else set.add(charId);
        await saveUserConfig(userId, { favoriteCharIds: [...set] });
        spindle.sendToFrontend({ type: 'favorite_updated', characterId: charId, isFavorite: set.has(charId) }, userId);
        break;
      }

      case 'open_preset_editor': {
        const tabs = await getDrawerTabsSafe(userId);
        const found = tabs.find(t => {
          const hay = `${t.id} ${t.tabName || ''} ${t.shortName || ''} ${(t.keywords || []).join(' ')}`.toLowerCase();
          return hay.includes('preset') || hay.includes('loom') || hay.includes('prompt');
        });
        const tabId = found?.id || 'presets';

        if (spindle.ui?.openDrawerTab) {
          try {
            await spindle.ui.openDrawerTab(tabId, userId ? { userId } : undefined);
          } catch {
            await spindle.ui.openDrawerTab(tabId);
          }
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
            const res = await spindle.tokens.countText(text, { modelSource: 'main' });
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
