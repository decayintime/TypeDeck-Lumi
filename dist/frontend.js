// TypeDeck Lumi — Lumiverse Spindle Frontend Module
// Author: decayintime (https://github.com/decayintime/typedeck-lumi)

const RAIL_ID = 'tdl-rail-root';
const STYLE_ID = 'tdl-glass-styles';

const AUTOCLOSE_PAIRS = {
  '"': '"',
  '*': '*',
  '{': '}',
};
const AUTOCLOSE_CLOSERS = new Set(Object.values(AUTOCLOSE_PAIRS));

const CSS_TEXT = `
:root {
  --tdl-bg: color-mix(in srgb, var(--color-surface, var(--bg-secondary, #12141a)) 72%, transparent);
  --tdl-panel: color-mix(in srgb, var(--color-surface, var(--bg-primary, #12141a)) 88%, transparent);
  --tdl-card: color-mix(in srgb, var(--color-text, var(--text-primary, #e5e7eb)) 6%, transparent);
  --tdl-hover: color-mix(in srgb, var(--color-text, var(--text-primary, #e5e7eb)) 12%, transparent);
  --tdl-border: color-mix(in srgb, var(--color-border, var(--border-color, #ffffff)) 22%, transparent);
  --tdl-text: var(--color-text, var(--text-primary, #e5e7eb));
  --tdl-muted: color-mix(in srgb, var(--tdl-text) 62%, transparent);
  --tdl-accent: var(--color-accent, var(--accent-primary, #a78bfa));
  --tdl-blur: blur(14px) saturate(135%);
}

#${RAIL_ID} {
  position: relative;
  width: 100%;
  margin-bottom: 6px;
  font-family: inherit;
  color: var(--tdl-text);
  z-index: 30;
  box-sizing: border-box;
}

.tdl-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 11px;
  background: var(--tdl-bg);
  backdrop-filter: var(--tdl-blur);
  -webkit-backdrop-filter: var(--tdl-blur);
  border: 1px solid var(--tdl-border);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);
  transition: all 0.18s ease;
  flex-wrap: nowrap;
  overflow: hidden;
}

#${RAIL_ID}.zen .tdl-bar {
  padding: 0;
  height: 5px;
  border-radius: 999px;
  cursor: pointer;
  border-color: transparent;
  box-shadow: 0 0 10px color-mix(in srgb, var(--tdl-accent) 40%, transparent);
}
#${RAIL_ID}.zen .tdl-bar > *:not(.tdl-zen-hairline) {
  display: none !important;
}
.tdl-zen-hairline {
  display: none;
  width: 100%;
  height: 100%;
  background: var(--tdl-hover);
  position: relative;
  overflow: hidden;
  border-radius: 999px;
}
#${RAIL_ID}.zen .tdl-zen-hairline {
  display: flex;
}
.tdl-zen-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--tdl-accent), #34d399);
  transition: width 0.25s ease;
}

.tdl-ctx-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  padding: 2px 4px;
  color: inherit;
  cursor: pointer;
  border-radius: 7px;
  text-align: left;
}
.tdl-ctx-btn:hover { background: var(--tdl-hover); }

.tdl-track {
  position: relative;
  flex: 1;
  min-width: 44px;
  height: 6px;
  border-radius: 999px;
  background: var(--tdl-hover);
  overflow: hidden;
  display: flex;
}
.tdl-fill {
  height: 100%;
  background: var(--tdl-accent);
  transition: width 0.22s ease;
}
.tdl-fill.warn { background: #f59e0b; }
.tdl-fill.danger { background: #ef4444; }
.tdl-draft-fill {
  height: 100%;
  background: color-mix(in srgb, var(--tdl-accent) 45%, #38bdf8);
  opacity: 0.65;
  transition: width 0.15s ease;
}

.tdl-ctx-label {
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.tdl-draft-delta {
  color: #38bdf8;
  font-weight: 700;
}

.tdl-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-radius: 8px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-text);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.tdl-pill:hover, .tdl-pill.active {
  background: var(--tdl-hover);
  border-color: var(--tdl-accent);
}
.tdl-pill.healthy { color: #86efac; border-color: rgba(34, 197, 94, 0.35); }
.tdl-pill.warn { color: #fcd34d; border-color: rgba(245, 158, 11, 0.4); }
.tdl-pill.danger { color: #fca5a5; border-color: rgba(239, 68, 68, 0.4); }
.tdl-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.tdl-telem {
  font-size: 10px;
  color: var(--tdl-muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  display: none;
}
@media (min-width: 640px) {
  .tdl-telem { display: inline-flex; align-items: center; gap: 4px; }
}

/* Inline Glass Popover */
.tdl-popover {
  display: none;
  width: 100%;
  max-height: 58vh;
  margin-bottom: 6px;
  border-radius: 13px;
  background: var(--tdl-panel);
  backdrop-filter: var(--tdl-blur);
  -webkit-backdrop-filter: var(--tdl-blur);
  border: 1px solid var(--tdl-border);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  flex-direction: column;
}
.tdl-popover.open { display: flex; }

.tdl-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  border-bottom: 1px solid var(--tdl-border);
  flex-shrink: 0;
}
.tdl-pop-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--tdl-muted);
}
.tdl-pop-body {
  padding: 10px 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdl-input, .tdl-select, .tdl-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 7px 9px;
  border-radius: 8px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-text);
  font-size: 12px;
  font-family: inherit;
  outline: none;
}
.tdl-textarea { min-height: 70px; resize: vertical; line-height: 1.45; }
.tdl-input:focus, .tdl-select:focus, .tdl-textarea:focus { border-color: var(--tdl-accent); }

.tdl-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--tdl-card);
  border: 1px solid var(--tdl-border);
}

.tdl-btn {
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-text);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.tdl-btn:hover { background: var(--tdl-hover); }
.tdl-btn.primary {
  background: var(--tdl-accent);
  color: #0b0d12;
  border-color: var(--tdl-accent);
}

.tdl-bd-bar {
  display: flex;
  width: 100%;
  height: 8px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--tdl-hover);
  gap: 1px;
}
.tdl-bd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 5px 10px;
  margin-top: 6px;
}
.tdl-bd-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
}

.tdl-switch {
  position: relative;
  width: 34px;
  height: 18px;
  flex-shrink: 0;
  display: inline-block;
}
.tdl-switch input { opacity: 0; width: 0; height: 0; }
.tdl-slider {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--tdl-hover);
  border: 1px solid var(--tdl-border);
  cursor: pointer;
  transition: background 0.16s ease;
}
.tdl-slider::before {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  left: 2px;
  top: 2px;
  border-radius: 50%;
  background: var(--tdl-text);
  transition: transform 0.16s ease;
}
.tdl-switch input:checked + .tdl-slider {
  background: var(--tdl-accent);
  border-color: var(--tdl-accent);
}
.tdl-switch input:checked + .tdl-slider::before {
  transform: translateX(16px);
  background: #0b0d12;
}

.tdl-char-card {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 9px;
  border-radius: 9px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  width: 100%;
  text-align: left;
  color: var(--tdl-text);
  cursor: pointer;
}
.tdl-char-card:hover { background: var(--tdl-hover); border-color: var(--tdl-accent); }
.tdl-char-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--tdl-hover);
  flex-shrink: 0;
}
.tdl-credit {
  text-align: center;
  font-size: 10.5px;
  color: var(--tdl-muted);
  padding-top: 4px;
}
.tdl-credit a {
  color: var(--tdl-accent);
  text-decoration: none;
  font-weight: 600;
}
`;

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtTok(n) {
  const num = Math.max(0, Math.round(Number(n) || 0));
  return num >= 1000 ? `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(num);
}

function countRunLeft(str, pos, ch) {
  let n = 0;
  for (let i = pos - 1; i >= 0 && str[i] === ch; i--) n++;
  return n;
}

function countRunRight(str, pos, ch) {
  let n = 0;
  for (let i = pos; i < str.length && str[i] === ch; i++) n++;
  return n;
}

let cleanupFns = [];

export function setup(ctx) {
  let state = null;
  let activePop = null; // 'analyzer' | 'preset' | 'nudge' | 'chars' | null
  let charactersCache = [];
  let draftTokens = 0;
  let draftTimer = null;
  let ttlTimer = null;
  let rootEl = null;
  let observer = null;

  // Inject theme-aware glass styles
  if (!document.getElementById(STYLE_ID)) {
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
    cleanupFns.push(() => styleEl.remove());
  }

  function findComposerTextarea() {
    return (
      document.querySelector('textarea[data-testid="chat-input"]') ||
      document.querySelector('textarea[data-composer-input]') ||
      document.querySelector('.chat-input textarea') ||
      document.querySelector('main textarea') ||
      document.querySelector('textarea')
    );
  }

  function findComposerContainer() {
    const ta = findComposerTextarea();
    if (!ta) return null;
    return ta.closest('form') || ta.closest('[class*="composer"]') || ta.parentElement;
  }

  function getActiveChatId() {
    const m = location.pathname.match(/\/chat\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function ensureMounted() {
    if (rootEl && document.body.contains(rootEl)) return;
    const host = findComposerContainer();
    if (!host || !host.parentElement) return;

    rootEl = document.createElement('div');
    rootEl.id = RAIL_ID;
    rootEl.innerHTML = `
      <div class="tdl-popover" id="tdl-pop"></div>
      <div class="tdl-bar" id="tdl-bar">
        <div class="tdl-zen-hairline" id="tdl-zen-hairline" title="Click to expand TypeDeck Lumi">
          <div class="tdl-zen-fill" id="tdl-zen-fill" style="width:0%;"></div>
        </div>
        <button type="button" class="tdl-ctx-btn" id="tdl-ctx-btn" title="Open Prompt & Context Analyzer (double-click to toggle Zen Mode)">
          <div class="tdl-track">
            <div class="tdl-fill" id="tdl-fill" style="width:0%;"></div>
            <div class="tdl-draft-fill" id="tdl-draft-fill" style="width:0%;"></div>
          </div>
          <span class="tdl-ctx-label" id="tdl-ctx-label">0 / 32k</span>
        </button>
        <span class="tdl-telem" id="tdl-telem"></span>
        <button type="button" class="tdl-pill" id="tdl-warm-btn" title="Tap: Warm cache (1 tok) · Right-click / Long-press: TTL & Zen">🔥 5:00</button>
        <button type="button" class="tdl-pill" id="tdl-nudge-btn" title="One-Turn Director Nudge & Anti-Slop">+ Nudge</button>
        <button type="button" class="tdl-pill" id="tdl-preset-btn" title="Quick Preset, Samplers & Block Toggles">🎛</button>
        <button type="button" class="tdl-pill" id="tdl-char-btn" title="Quick Character Switcher">👥</button>
        <button type="button" class="tdl-pill" id="tdl-zen-btn" title="Collapse to Zen Hairline">▾</button>
      </div>
    `;

    host.parentElement.insertBefore(rootEl, host);
    bindRailEvents();
    renderRail();
  }

  function getTtlInfo() {
    const minsSetting = Math.max(1, Number(state?.config?.ttlMinutes || 5));
    const ttlMs = minsSetting * 60 * 1000;
    const last = state?.lastActivityAt;
    if (!last) return { label: `Idle (${minsSetting}m)`, cls: '' };
    const left = ttlMs - (Date.now() - last);
    if (left <= 0) return { label: 'Cold', cls: 'warn' };
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    return {
      label: `${m}:${String(s).padStart(2, '0')}`,
      cls: left < 45000 ? 'warn' : 'healthy',
    };
  }

  function renderRail() {
    if (!rootEl) return;
    const cfg = state?.config || {};
    rootEl.classList.toggle('zen', Boolean(cfg.zenMode));

    const max = Math.max(1, Number(state?.breakdown?.max || 32768));
    const used = Math.max(0, Number(state?.breakdown?.totalUsed || 0));
    const usedPct = Math.min(100, (used / max) * 100);
    const draftPct = Math.min(100 - usedPct, (draftTokens / max) * 100);

    const fillEl = rootEl.querySelector('#tdl-fill');
    const draftFillEl = rootEl.querySelector('#tdl-draft-fill');
    const zenFillEl = rootEl.querySelector('#tdl-zen-fill');
    const labelEl = rootEl.querySelector('#tdl-ctx-label');
    const telemEl = rootEl.querySelector('#tdl-telem');
    const warmBtn = rootEl.querySelector('#tdl-warm-btn');
    const nudgeBtn = rootEl.querySelector('#tdl-nudge-btn');
    const presetBtn = rootEl.querySelector('#tdl-preset-btn');

    if (fillEl) {
      fillEl.style.width = `${usedPct.toFixed(1)}%`;
      fillEl.classList.toggle('warn', usedPct >= 75 && usedPct < 90);
      fillEl.classList.toggle('danger', usedPct >= 90);
    }
    if (draftFillEl) draftFillEl.style.width = `${draftPct.toFixed(1)}%`;
    if (zenFillEl) zenFillEl.style.width = `${Math.min(100, usedPct + draftPct).toFixed(1)}%`;

    if (labelEl) {
      const deltaHtml = draftTokens > 0 ? ` <span class="tdl-draft-delta">+${fmtTok(draftTokens)}</span>` : '';
      labelEl.innerHTML = `${fmtTok(used)}${deltaHtml} / ${fmtTok(max)}`;
    }

    if (telemEl) {
      const t = state?.telemetry;
      const parts = [];
      if (t?.ttftMs != null) parts.push(`${(t.ttftMs / 1000).toFixed(1)}s`);
      if (t?.tps != null) parts.push(`${t.tps} t/s`);
      if (state?.analysis?.cachedPct != null) parts.push(`Cache ${state.analysis.cachedPct}%`);
      telemEl.textContent = parts.join(' · ');
    }

    if (warmBtn) {
      const ttl = getTtlInfo();
      warmBtn.textContent = `🔥 ${ttl.label}`;
      warmBtn.className = `tdl-pill ${ttl.cls}`;
    }

    if (nudgeBtn) {
      const hasNudge = Boolean((state?.ephemeralNudge || '').trim());
      const hasAntiSlop = Boolean(cfg.antiSlopEnabled);
      const dot = hasNudge
        ? '<span class="tdl-dot" style="background:#38bdf8;"></span>'
        : hasAntiSlop
          ? '<span class="tdl-dot" style="background:#34d399;"></span>'
          : '';
      nudgeBtn.innerHTML = `${dot}${hasNudge ? 'Nudge Set' : '+ Nudge'}`;
      nudgeBtn.classList.toggle('active', activePop === 'nudge' || hasNudge);
    }

    if (presetBtn) {
      const hasDupes = (state?.duplicates || []).length > 0;
      presetBtn.innerHTML = hasDupes
        ? `🎛 <span class="tdl-dot" style="background:#f59e0b;"></span>`
        : '🎛';
      presetBtn.classList.toggle('active', activePop === 'preset');
    }

    rootEl.querySelector('#tdl-char-btn')?.classList.toggle('active', activePop === 'chars');
  }

  function closePop() {
    activePop = null;
    const pop = rootEl?.querySelector('#tdl-pop');
    if (pop) {
      pop.classList.remove('open');
      pop.innerHTML = '';
    }
    renderRail();
  }

  function togglePop(name) {
    if (activePop === name) {
      closePop();
      return;
    }
    activePop = name;
    const pop = rootEl?.querySelector('#tdl-pop');
    if (!pop) return;
    pop.classList.add('open');
    renderRail();

    if (name === 'analyzer') renderAnalyzerPop(pop);
    else if (name === 'preset') renderPresetPop(pop);
    else if (name === 'nudge') renderNudgePop(pop);
    else if (name === 'chars') {
      renderCharsPop(pop);
      ctx.sendToBackend({ type: 'list_characters' });
    }
  }

  // === 1. Prompt & Context Analyzer Popover ===
  function renderAnalyzerPop(pop) {
    const bd = state?.breakdown || { max: 32768, totalUsed: 0, freeTokens: 32768, segments: [] };
    const a = state?.analysis;
    const dupes = state?.duplicates || [];
    const sent = state?.sentBlocks || [];

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Context & Prompt Analyzer</span>
        <button type="button" class="tdl-btn" id="tdl-open-loom">Open Preset Editor ↗</button>
      </div>
      <div class="tdl-pop-body">
        <div>
          <div class="tdl-bd-bar">
            ${bd.segments.map(s => {
              const w = Math.min(100, (s.tokens / bd.max) * 100);
              return w > 0.2 ? `<div style="width:${w.toFixed(1)}%;background:${s.color};height:100%;"></div>` : '';
            }).join('')}
          </div>
          <div class="tdl-bd-grid">
            ${bd.segments.map(s => `
              <div class="tdl-bd-item">
                <span class="tdl-dot" style="background:${s.color};"></span>
                <span style="color:var(--tdl-muted);flex:1;">${esc(s.label)}</span>
                <b>${fmtTok(s.tokens)}</b>
              </div>
            `).join('')}
            <div class="tdl-bd-item">
              <span class="tdl-dot" style="background:rgba(255,255,255,0.22);"></span>
              <span style="color:var(--tdl-muted);flex:1;">Free Space</span>
              <b>${fmtTok(bd.freeTokens)}</b>
            </div>
          </div>
        </div>

        ${a ? `
          <div class="tdl-row" style="flex-direction:column;align-items:stretch;gap:5px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <b style="font-size:11.5px;">${esc(a.label)}</b>
              <span style="font-size:11px;font-weight:700;">${a.cachedPct != null ? `${a.cachedPct}% prefix` : '—'}</span>
            </div>
            <div style="font-size:11px;color:var(--tdl-muted);line-height:1.4;">${esc(a.summary)}</div>
            ${(a.fixes || []).map(f => `<div style="font-size:10.5px;color:var(--tdl-text);">• ${esc(f)}</div>`).join('')}
            ${a.diff ? `
              <div style="font-size:10.5px;padding:6px;border-radius:6px;background:rgba(0,0,0,0.22);display:flex;flex-direction:column;gap:4px;">
                <div><b style="color:#fca5a5;">Before:</b> ${esc(a.diff.before)}</div>
                <div><b style="color:#86efac;">After:</b> ${esc(a.diff.after)}</div>
              </div>
            ` : ''}
          </div>
        ` : `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:8px;">Send a message to capture live prompt blocks & cache stability.</div>`}

        <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tdl-muted);margin-top:2px;">
          Similar / Duplicate Preset Blocks (${dupes.length})
        </div>
        ${dupes.length === 0
          ? `<div style="font-size:11px;color:var(--tdl-muted);padding:4px 2px;">No overlapping enabled blocks detected (≥45%).</div>`
          : dupes.map(d => `
              <div class="tdl-row" style="flex-direction:column;align-items:stretch;gap:4px;">
                <div style="display:flex;justify-content:space-between;font-size:10.5px;">
                  <b style="color:${d.severity === 'high' ? '#fca5a5' : '#fcd34d'};">${d.pct}% similar</b>
                  <span style="color:var(--tdl-muted);">~${fmtTok(d.a.tokens + d.b.tokens)} tok</span>
                </div>
                <button type="button" class="tdl-btn tdl-jump-prompt" style="text-align:left;display:flex;justify-content:space-between;">
                  <span>${esc(d.a.name)}</span><span>↗</span>
                </button>
                <button type="button" class="tdl-btn tdl-jump-prompt" style="text-align:left;display:flex;justify-content:space-between;">
                  <span>${esc(d.b.name)}</span><span>↗</span>
                </button>
              </div>
            `).join('')
        }

        ${sent.length ? `
          <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tdl-muted);margin-top:2px;">
            Last Sent Prompt Blocks (${sent.length}) — tap to jump
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;max-height:150px;overflow-y:auto;">
            ${sent.map(b => `
              <button type="button" class="tdl-btn tdl-jump-prompt" style="display:flex;align-items:center;gap:6px;text-align:left;font-weight:400;">
                <b style="color:var(--tdl-muted);">#${b.index}</b>
                <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:var(--tdl-hover);">${esc(b.role)}</span>
                <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tdl-muted);">${esc(b.preview)}</span>
                <span style="font-size:10px;color:var(--tdl-muted);">${fmtTok(b.tokens)}</span>
                <span>↗</span>
              </button>
            `).join('')}
          </div>
        ` : ''}

        <div class="tdl-credit">
          TypeDeck Lumi · <a href="https://github.com/decayintime/typedeck-lumi" target="_blank" rel="noopener noreferrer">by decayintime ↗</a>
        </div>
      </div>
    `;

    const jumpToPreset = () => {
      closePop();
      ctx.sendToBackend({ type: 'open_preset_editor' });
    };
    pop.querySelector('#tdl-open-loom')?.addEventListener('click', jumpToPreset);
    pop.querySelectorAll('.tdl-jump-prompt').forEach(btn => btn.addEventListener('click', jumpToPreset));
  }

  // === 2. Quick Preset, Samplers, Per-Chat Temp & Block Toggles ===
  function renderPresetPop(pop) {
    const presets = state?.presets || [];
    const activeId = state?.activePreset?.id || '';
    const s = state?.sampler || { temperature: 1, max_tokens: 2048, top_p: null, min_p: null };
    const cfg = state?.config || {};
    const blocks = state?.blocks || [];

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Preset & Samplers</span>
        <button type="button" class="tdl-btn" id="tdl-pre-open">Full Editor ↗</button>
      </div>
      <div class="tdl-pop-body">
        ${presets.length ? `
          <select class="tdl-select" id="tdl-preset-sel">
            ${presets.map(p => `<option value="${esc(p.id)}" ${p.id === activeId ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        ` : ''}

        <div class="tdl-row" style="flex-direction:column;align-items:stretch;gap:6px;">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;">
            <span>Temperature</span><b id="tdl-temp-out">${Number(s.temperature).toFixed(2)}</b>
          </div>
          <input type="range" id="tdl-temp-rng" min="0" max="2" step="0.05" value="${Number(s.temperature)}">

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:2px;">
            <div>
              <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Max Tokens</div>
              <input type="number" class="tdl-input" id="tdl-maxtok" min="64" step="128" value="${Number(s.max_tokens)}">
            </div>
            ${s.top_p !== null ? `
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Top-P</div>
                <input type="number" class="tdl-input" id="tdl-topp" min="0" max="1" step="0.02" value="${Number(s.top_p)}">
              </div>
            ` : ''}
            ${s.min_p !== null ? `
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Min-P</div>
                <input type="number" class="tdl-input" id="tdl-minp" min="0" max="1" step="0.01" value="${Number(s.min_p)}">
              </div>
            ` : ''}
          </div>
        </div>

        <div class="tdl-row">
          <div>
            <div style="font-size:12px;font-weight:600;">Remember Temp Per Chat</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">Auto-restore temperature when switching chats</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-perchat-temp" ${cfg.perChatTempEnabled ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <div class="tdl-row">
          <div>
            <div style="font-size:12px;font-weight:600;">Auto-Close Markdown</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">Pairs *, **, ***, {{, and " in composer</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-autoclose-cb" ${cfg.autocloseEnabled !== false ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <input type="text" class="tdl-input" id="tdl-blk-filter" placeholder="Filter preset blocks (${blocks.length})...">
        <div id="tdl-blk-list" style="display:flex;flex-direction:column;gap:5px;max-height:175px;overflow-y:auto;"></div>
      </div>
    `;

    pop.querySelector('#tdl-pre-open')?.addEventListener('click', () => {
      closePop();
      ctx.sendToBackend({ type: 'open_preset_editor' });
    });

    pop.querySelector('#tdl-preset-sel')?.addEventListener('change', async (e) => {
      const presetId = e.target.value;
      try {
        await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'switch_preset' }, { presetId });
        setTimeout(() => ctx.sendToBackend({ type: 'get_state', chatId: getActiveChatId() }), 250);
      } catch (err) {
        console.warn('[TypeDeck Lumi] Preset switch failed:', err);
      }
    });

    const tempRng = pop.querySelector('#tdl-temp-rng');
    const tempOut = pop.querySelector('#tdl-temp-out');
    tempRng?.addEventListener('input', (e) => {
      tempOut.textContent = parseFloat(e.target.value).toFixed(2);
    });
    tempRng?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'update_sampler', params: { temperature: parseFloat(e.target.value) } });
    });
    pop.querySelector('#tdl-maxtok')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'update_sampler', params: { max_tokens: parseInt(e.target.value, 10) || 2048 } });
    });
    pop.querySelector('#tdl-topp')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'update_sampler', params: { top_p: parseFloat(e.target.value) } });
    });
    pop.querySelector('#tdl-minp')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'update_sampler', params: { min_p: parseFloat(e.target.value) } });
    });

    pop.querySelector('#tdl-perchat-temp')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'save_config', patch: { perChatTempEnabled: e.target.checked } });
    });
    pop.querySelector('#tdl-autoclose-cb')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'save_config', patch: { autocloseEnabled: e.target.checked } });
    });

    const drawBlocks = (q = '') => {
      const listEl = pop.querySelector('#tdl-blk-list');
      if (!listEl) return;
      const query = q.trim().toLowerCase();
      const filtered = blocks.filter(b => !query || b.name.toLowerCase().includes(query));
      listEl.innerHTML = filtered.map(b => `
        <div class="tdl-row">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
            ${b.flag ? `<span class="tdl-dot" style="background:${b.flag.severity === 'high' ? '#ef4444' : '#f59e0b'};" title="${esc(b.flag.reason)}"></span>` : ''}
            <span style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(b.name)}</span>
          </div>
          <span style="font-size:10px;color:var(--tdl-muted);">${fmtTok(b.tokens)}</span>
          <label class="tdl-switch">
            <input type="checkbox" class="tdl-blk-cb" data-id="${esc(b.id)}" ${b.enabled ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>
      `).join('');

      listEl.querySelectorAll('.tdl-blk-cb').forEach(cb => {
        cb.addEventListener('change', (e) => {
          ctx.sendToBackend({ type: 'toggle_block', blockId: cb.dataset.id, enabled: e.target.checked });
        });
      });
    };

    pop.querySelector('#tdl-blk-filter')?.addEventListener('input', e => drawBlocks(e.target.value));
    drawBlocks('');
  }

  // === 3. Ephemeral Nudge + Templates + Anti-Slop Guardrail Popover ===
  function renderNudgePop(pop) {
    const cfg = state?.config || {};
    const templates = cfg.nudgeTemplates || [];
    const currentNudge = state?.ephemeralNudge || '';

    pop.innerHTML = `
      <div class="td-pop-head tdl-pop-head">
        <span class="tdl-pop-title">One-Turn Nudge & Anti-Slop</span>
        <button type="button" class="tdl-btn" id="tdl-nudge-clear">Clear Nudge</button>
      </div>
      <div class="tdl-pop-body">
        <div style="display:flex;gap:5px;">
          <select class="tdl-select" id="tdl-tpl-sel" style="flex:1;">
            <option value="">— Load Nudge / OOC Template (${templates.length}) —</option>
            ${templates.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}
          </select>
          <button type="button" class="tdl-btn" id="tdl-tpl-del" title="Delete selected template">✕</button>
        </div>

        <textarea class="tdl-textarea" id="tdl-nudge-ta" placeholder="e.g. Slow the scene down, focus on body language... (auto-clears after 1 reply)">${esc(currentNudge)}</textarea>

        <div style="display:flex;gap:5px;align-items:center;">
          <input type="text" class="tdl-input" id="tdl-tpl-name" placeholder="Save as template name..." style="flex:1;">
          <button type="button" class="tdl-btn" id="tdl-tpl-add">+ Save</button>
          <button type="button" class="tdl-btn primary" id="tdl-nudge-apply">Apply 1-Turn</button>
        </div>

        <div class="tdl-row" style="margin-top:4px;">
          <div>
            <div style="font-size:12px;font-weight:600;">Anti-Slop Prose Guardrail</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">Persistent late-prompt injection (cache-friendly)</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-slop-cb" ${cfg.antiSlopEnabled ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <textarea class="tdl-textarea" id="tdl-slop-ta" style="min-height:92px;">${esc(cfg.antiSlopPrompt || '')}</textarea>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="tdl-btn primary" id="tdl-slop-save">Save Anti-Slop Prompt</button>
        </div>
      </div>
    `;

    const nudgeTa = pop.querySelector('#tdl-nudge-ta');
    const tplSel = pop.querySelector('#tdl-tpl-sel');
    const tplName = pop.querySelector('#tdl-tpl-name');

    tplSel?.addEventListener('change', () => {
      const found = templates.find(t => t.id === tplSel.value);
      if (found) nudgeTa.value = found.text;
    });

    pop.querySelector('#tdl-tpl-add')?.addEventListener('click', () => {
      const name = (tplName.value || '').trim();
      const text = (nudgeTa.value || '').trim();
      if (!name || !text) return;
      const next = [...templates, { id: `tpl_${Date.now()}`, name, text }];
      ctx.sendToBackend({ type: 'save_config', patch: { nudgeTemplates: next } });
      tplName.value = '';
    });

    pop.querySelector('#tdl-tpl-del')?.addEventListener('click', () => {
      if (!tplSel.value) return;
      const next = templates.filter(t => t.id !== tplSel.value);
      ctx.sendToBackend({ type: 'save_config', patch: { nudgeTemplates: next } });
    });

    pop.querySelector('#tdl-nudge-apply')?.addEventListener('click', () => {
      ctx.sendToBackend({ type: 'set_nudge', text: nudgeTa.value.trim() });
      closePop();
    });

    pop.querySelector('#tdl-nudge-clear')?.addEventListener('click', () => {
      nudgeTa.value = '';
      ctx.sendToBackend({ type: 'set_nudge', text: '' });
    });

    pop.querySelector('#tdl-slop-cb')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'save_config', patch: { antiSlopEnabled: e.target.checked } });
    });

    pop.querySelector('#tdl-slop-save')?.addEventListener('click', () => {
      const val = pop.querySelector('#tdl-slop-ta').value;
      ctx.sendToBackend({ type: 'save_config', patch: { antiSlopPrompt: val } });
    });
  }

  // === 4. Quick Character Switcher Popover ===
  function renderCharsPop(pop) {
    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Character Switcher</span>
        <span style="font-size:10.5px;color:var(--tdl-muted);">${charactersCache.length}</span>
      </div>
      <div class="tdl-pop-body">
        <input type="text" class="tdl-input" id="tdl-char-q" placeholder="Search characters or tags...">
        <div id="tdl-char-list" style="display:flex;flex-direction:column;gap:5px;max-height:220px;overflow-y:auto;"></div>
      </div>
    `;

    const draw = (q = '') => {
      const listEl = pop.querySelector('#tdl-char-list');
      if (!listEl) return;
      if (!charactersCache.length) {
        listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:12px;">Loading characters...</div>`;
        return;
      }
      const query = q.trim().toLowerCase();
      const filtered = charactersCache.filter(c =>
        !query ||
        c.name.toLowerCase().includes(query) ||
        (c.tags || []).some(t => t.toLowerCase().includes(query))
      );

      listEl.innerHTML = filtered.slice(0, 60).map(c => `
        <div class="tdl-char-card" data-cid="${esc(c.id)}">
          <img class="tdl-char-avatar" src="${esc(c.avatarUrl)}" alt="" onerror="this.style.visibility='hidden'">
          <div style="min-width:0;flex:1;">
            <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc((c.tags || []).join(' · ') || c.creator || 'Character')}</div>
          </div>
          <button type="button" class="tdl-btn tdl-char-new" data-cid="${esc(c.id)}" title="Start new chat">+ New</button>
        </div>
      `).join('');

      listEl.querySelectorAll('.tdl-char-card').forEach(card => {
        card.addEventListener('click', async (e) => {
          if (e.target.closest('.tdl-char-new')) return;
          closePop();
          await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'character_chat' }, { characterId: card.dataset.cid, mode: 'latest' });
        });
      });
      listEl.querySelectorAll('.tdl-char-new').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          closePop();
          await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'character_chat' }, { characterId: btn.dataset.cid, mode: 'new' });
        });
      });
    };

    pop.querySelector('#tdl-char-q')?.addEventListener('input', e => draw(e.target.value));
    draw('');
  }

  function showTtlMenu(x, y) {
    const cfg = state?.config || {};
    const items = [
      { id: 'ttl_5', label: `${cfg.ttlMinutes === 5 ? '✓ ' : ''}5m TTL (Anthropic Default)` },
      { id: 'ttl_60', label: `${cfg.ttlMinutes === 60 ? '✓ ' : ''}1h TTL (Extended Cache)` },
      { id: 'ttl_15', label: `${cfg.ttlMinutes === 15 ? '✓ ' : ''}15m TTL (Custom)` },
      { id: 'zen', label: cfg.zenMode ? 'Exit Zen Hairline Mode' : 'Enter Zen Hairline Mode' },
    ];

    if (ctx.ui?.showContextMenu) {
      ctx.ui.showContextMenu({
        position: { x, y },
        items,
      }).then((res) => {
        const id = res?.id || res;
        if (id === 'ttl_5') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 5 } });
        else if (id === 'ttl_60') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 60 } });
        else if (id === 'ttl_15') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 15 } });
        else if (id === 'zen') ctx.sendToBackend({ type: 'save_config', patch: { zenMode: !cfg.zenMode } });
      }).catch(() => {});
    }
  }

  function bindRailEvents() {
    if (!rootEl) return;

    rootEl.querySelector('#tdl-zen-hairline')?.addEventListener('click', () => {
      ctx.sendToBackend({ type: 'save_config', patch: { zenMode: false } });
    });
    rootEl.querySelector('#tdl-zen-btn')?.addEventListener('click', () => {
      closePop();
      ctx.sendToBackend({ type: 'save_config', patch: { zenMode: true } });
    });

    const ctxBtn = rootEl.querySelector('#tdl-ctx-btn');
    ctxBtn?.addEventListener('click', () => togglePop('analyzer'));
    ctxBtn?.addEventListener('dblclick', (e) => {
      e.preventDefault();
      closePop();
      ctx.sendToBackend({ type: 'save_config', patch: { zenMode: !(state?.config?.zenMode) } });
    });

    const warmBtn = rootEl.querySelector('#tdl-warm-btn');
    let pressTimer = null;
    warmBtn?.addEventListener('click', () => {
      warmBtn.textContent = '🔥 Warming...';
      ctx.sendToBackend({ type: 'warm_cache' });
    });
    warmBtn?.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      showTtlMenu(e.clientX, e.clientY);
    });
    warmBtn?.addEventListener('touchstart', (e) => {
      const touch = e.touches?.[0];
      pressTimer = setTimeout(() => {
        if (touch) showTtlMenu(touch.clientX, touch.clientY);
      }, 500);
    }, { passive: true });
    warmBtn?.addEventListener('touchend', () => clearTimeout(pressTimer));
    warmBtn?.addEventListener('touchmove', () => clearTimeout(pressTimer));

    rootEl.querySelector('#tdl-nudge-btn')?.addEventListener('click', () => togglePop('nudge'));
    rootEl.querySelector('#tdl-preset-btn')?.addEventListener('click', () => togglePop('preset'));
    rootEl.querySelector('#tdl-char-btn')?.addEventListener('click', () => togglePop('chars'));
  }

  // === Auto-Close Markdown (*, **, ***, {, {{, ") & Live Draft Token Preview ===
  const onBeforeInput = (e) => {
    if (state?.config?.autocloseEnabled === false) return;
    const el = e.target;
    const ta = findComposerTextarea();
    if (!el || el !== ta) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = el.value;

    const dispatchInput = () => el.dispatchEvent(new Event('input', { bubbles: true }));

    if (e.inputType === 'deleteContentBackward' && start === end && start > 0) {
      const prev = val[start - 1];
      const next = val[start];
      if (AUTOCLOSE_PAIRS[prev] && AUTOCLOSE_PAIRS[prev] === next) {
        e.preventDefault();
        el.value = val.slice(0, start - 1) + val.slice(start + 1);
        el.setSelectionRange(start - 1, start - 1);
        dispatchInput();
      }
      return;
    }

    if (e.inputType !== 'insertText' || !e.data || e.data.length !== 1) return;
    const ch = e.data;
    const prev = val[start - 1] || '';
    const next = val[end] || '';

    if (start !== end && AUTOCLOSE_PAIRS[ch]) {
      e.preventDefault();
      const close = AUTOCLOSE_PAIRS[ch];
      el.value = val.slice(0, start) + ch + val.slice(start, end) + close + val.slice(end);
      el.setSelectionRange(start + 1, end + 1);
      dispatchInput();
      return;
    }

    // * -> ** -> *** (capped at 3)
    if (ch === '*' && prev === '*' && next === '*') {
      const left = countRunLeft(val, start, '*');
      const right = countRunRight(val, end, '*');
      if (left < 3 && right >= left) {
        e.preventDefault();
        el.value = val.slice(0, start) + '**' + val.slice(end);
        el.setSelectionRange(start + 1, start + 1);
        dispatchInput();
        return;
      }
    }

    // { -> {{ (capped at 2)
    if (ch === '{' && prev === '{' && next === '}') {
      const left = countRunLeft(val, start, '{');
      const right = countRunRight(val, end, '}');
      if (left < 2 && right >= left) {
        e.preventDefault();
        el.value = val.slice(0, start) + '{}' + val.slice(end);
        el.setSelectionRange(start + 1, start + 1);
        dispatchInput();
        return;
      }
    }

    if (AUTOCLOSE_CLOSERS.has(ch) && next === ch) {
      const isSym = AUTOCLOSE_PAIRS[ch] === ch;
      if (!isSym || ch === '*' || prev !== ch) {
        e.preventDefault();
        el.setSelectionRange(start + 1, start + 1);
        return;
      }
    }

    if (AUTOCLOSE_PAIRS[ch]) {
      e.preventDefault();
      const close = AUTOCLOSE_PAIRS[ch];
      el.value = val.slice(0, start) + ch + close + val.slice(end);
      el.setSelectionRange(start + 1, start + 1);
      dispatchInput();
    }
  };

  const onComposerInput = (e) => {
    const ta = findComposerTextarea();
    if (!ta || e.target !== ta) return;
    const text = ta.value || '';
    draftTokens = text.trim() ? Math.ceil(text.length / 3.8) : 0;
    renderRail();
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      ctx.sendToBackend({ type: 'count_draft', text });
    }, 320);
  };

  const onDocClick = (e) => {
    if (!activePop || !rootEl) return;
    if (document.contains(e.target) && !rootEl.contains(e.target)) {
      closePop();
    }
  };

  document.addEventListener('beforeinput', onBeforeInput);
  document.addEventListener('input', onComposerInput);
  document.addEventListener('click', onDocClick);
  cleanupFns.push(() => {
    document.removeEventListener('beforeinput', onBeforeInput);
    document.removeEventListener('input', onComposerInput);
    document.removeEventListener('click', onDocClick);
  });

  // Backend message handler
  const unsubBackend = ctx.onBackendMessage((msg) => {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'state_snapshot') {
      state = msg;
      ensureMounted();
      renderRail();
      const pop = rootEl?.querySelector('#tdl-pop');
      if (pop && activePop) {
        if (activePop === 'analyzer') renderAnalyzerPop(pop);
        else if (activePop === 'preset') renderPresetPop(pop);
        else if (activePop === 'nudge') renderNudgePop(pop);
      }
    } else if (msg.type === 'nudge_updated' && state) {
      state.ephemeralNudge = msg.text || '';
      renderRail();
    } else if (msg.type === 'draft_tokens') {
      draftTokens = Number(msg.tokens || 0);
      renderRail();
    } else if (msg.type === 'warm_done') {
      if (state && msg.lastActivityAt) state.lastActivityAt = msg.lastActivityAt;
      renderRail();
    } else if (msg.type === 'characters_list') {
      charactersCache = msg.characters || [];
      const pop = rootEl?.querySelector('#tdl-pop');
      if (pop && activePop === 'chars') renderCharsPop(pop);
    }
  });
  cleanupFns.push(unsubBackend);

  // Watch DOM & route changes to keep the rail mounted above the composer
  let lastChatId = getActiveChatId();
  observer = new MutationObserver(() => {
    ensureMounted();
    const currChatId = getActiveChatId();
    if (currChatId !== lastChatId) {
      lastChatId = currChatId;
      draftTokens = 0;
      ctx.sendToBackend({ type: 'chat_changed', chatId: currChatId });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  cleanupFns.push(() => observer.disconnect());

  // 1-second TTL ticker
  ttlTimer = setInterval(() => {
    if (rootEl && state) renderRail();
  }, 1000);
  cleanupFns.push(() => clearInterval(ttlTimer));

  ensureMounted();
  ctx.sendToBackend({ type: 'init', chatId: getActiveChatId() });

  return () => teardown();
}

export function teardown() {
  for (const fn of cleanupFns) {
    try { fn(); } catch {}
  }
  cleanupFns = [];
  document.getElementById(RAIL_ID)?.remove();
}
