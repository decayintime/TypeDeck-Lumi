// TypeDeck Lumi — Lumiverse Spindle Frontend Module
// Author: decayintime (https://github.com/decayintime/typedeck-lumi)

const RAIL_ID = 'tdl-rail-root';
const STYLE_ID = 'tdl-glass-styles';
const EXPAND_ID = 'tdl-expand-backdrop';

const AUTOCLOSE_PAIRS = {
  '"': '"',
  '*': '*',
  '{': '}',
};
const AUTOCLOSE_CLOSERS = new Set(Object.values(AUTOCLOSE_PAIRS));

const ICONS = {
  bolt: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  flame: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  sparkle: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
  sliders: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  users: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  chevron: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  expand: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
};

const CSS_TEXT = `
:root {
  --tdl-base: var(--color-surface, var(--bg-primary, #0e1015));
  --tdl-text: var(--color-text, var(--text-primary, #e5e7eb));
  --tdl-muted: color-mix(in srgb, var(--tdl-text) 58%, transparent);
  --tdl-accent: var(--color-accent, var(--accent-primary, #c4b5fd));
  --tdl-dock: color-mix(in srgb, var(--tdl-base) 68%, transparent);
  --tdl-panel: color-mix(in srgb, var(--tdl-base) 88%, transparent);
  --tdl-card: color-mix(in srgb, var(--tdl-text) 5%, transparent);
  --tdl-hover: color-mix(in srgb, var(--tdl-text) 11%, transparent);
  --tdl-border: color-mix(in srgb, var(--color-border, var(--border-color, #ffffff)) 18%, transparent);
  --tdl-border-soft: color-mix(in srgb, var(--tdl-text) 9%, transparent);
  --tdl-blur: blur(14px) saturate(135%);
}

#${RAIL_ID} {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  max-width: 100%;
  flex: 0 0 auto;
  margin-bottom: 5px;
  font-family: inherit;
  color: var(--tdl-text);
  z-index: 35;
  box-sizing: border-box;
}

/* Zen Hairline Mode */
.tdl-zen-hairline {
  display: none;
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: var(--tdl-hover);
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 0 10px color-mix(in srgb, var(--tdl-accent) 45%, transparent);
}
.tdl-zen-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--tdl-accent), #34d399);
  transition: width 0.25s ease;
}
#${RAIL_ID}.zen .tdl-zen-hairline { display: flex; }
#${RAIL_ID}.zen .tdl-ctx-bar,
#${RAIL_ID}.zen .tdl-dock,
#${RAIL_ID}.zen .tdl-popover { display: none !important; }

/* Full-Width Sleek Progress Bar */
.tdl-ctx-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 9px;
  border-radius: 9px;
  background: var(--tdl-dock);
  backdrop-filter: var(--tdl-blur);
  -webkit-backdrop-filter: var(--tdl-blur);
  border: 1px solid var(--tdl-border-soft);
  color: var(--tdl-text);
  cursor: pointer;
  box-sizing: border-box;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.tdl-ctx-bar:hover {
  border-color: var(--tdl-border);
  background: var(--tdl-panel);
}

.tdl-ctx-track {
  flex: 1;
  height: 4px;
  min-width: 60px;
  border-radius: 999px;
  background: var(--tdl-hover);
  overflow: hidden;
  display: flex;
}
.tdl-ctx-fill {
  height: 100%;
  background: var(--tdl-accent);
  border-radius: 999px 0 0 999px;
  transition: width 0.25s ease, background 0.25s ease;
}
.tdl-ctx-fill.warn { background: #f59e0b; }
.tdl-ctx-fill.danger { background: #ef4444; }
.tdl-draft-fill {
  height: 100%;
  background: #38bdf8;
  opacity: 0.72;
  transition: width 0.15s ease;
}

.tdl-ctx-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.tdl-ctx-text {
  font-size: 10.5px;
  font-weight: 600;
  color: var(--tdl-text);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.tdl-draft-delta {
  color: #38bdf8;
  font-weight: 700;
}
.tdl-cache-pill {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 700;
  border: 1px solid transparent;
  white-space: nowrap;
}
.tdl-cache-pill.healthy {
  background: rgba(34, 197, 94, 0.16);
  border-color: rgba(34, 197, 94, 0.4);
  color: #86efac;
}
.tdl-cache-pill.mid,
.tdl-cache-pill.rolling {
  background: rgba(245, 158, 11, 0.16);
  border-color: rgba(245, 158, 11, 0.4);
  color: #fcd34d;
}
.tdl-cache-pill.early {
  background: rgba(239, 68, 68, 0.16);
  border-color: rgba(239, 68, 68, 0.4);
  color: #fca5a5;
}

/* Slim Minimal Icon Dock Row */
.tdl-dock {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  width: 100%;
  padding: 3px 6px;
  border-radius: 10px;
  background: var(--tdl-dock);
  backdrop-filter: var(--tdl-blur);
  -webkit-backdrop-filter: var(--tdl-blur);
  border: 1px solid var(--tdl-border-soft);
  box-sizing: border-box;
  overflow-x: auto;
  scrollbar-width: none;
}
.tdl-dock::-webkit-scrollbar { display: none; }

.tdl-dock-left,
.tdl-dock-right {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.tdl-icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 30px;
  height: 27px;
  padding: 0 7px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--tdl-muted);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}
.tdl-icon-btn:hover,
.tdl-icon-btn.active {
  background: var(--tdl-hover);
  border-color: var(--tdl-border);
  color: var(--tdl-text);
}
.tdl-icon-btn.warm-ok { color: #86efac; }
.tdl-icon-btn.warm-cold { color: #fcd34d; }

.tdl-telem {
  font-size: 10px;
  color: var(--tdl-muted);
  font-variant-numeric: tabular-nums;
  padding: 0 4px;
  white-space: nowrap;
}

.tdl-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}
.tdl-badge-dot {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

/* Frosted Glass Popover */
.tdl-popover {
  display: none;
  width: 100%;
  max-height: 62dvh;
  margin-bottom: 2px;
  border-radius: 13px;
  background: var(--tdl-panel);
  backdrop-filter: var(--tdl-blur);
  -webkit-backdrop-filter: var(--tdl-blur);
  border: 1px solid var(--tdl-border);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  flex-direction: column;
  box-sizing: border-box;
}
.tdl-popover.open { display: flex; }

.tdl-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px 7px 12px;
  border-bottom: 1px solid var(--tdl-border-soft);
  flex-shrink: 0;
}
.tdl-pop-title {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--tdl-muted);
}
.tdl-pop-body {
  padding: 9px 12px 12px 12px;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-height: 0;
  box-sizing: border-box;
}
/* CRITICAL: Prevent flex children (like block lists or selects) from shrinking to 0px */
.tdl-pop-body > * {
  flex-shrink: 0;
}

/* Context Breakdown (Ryse-style) */
.tdl-bd-bar {
  display: flex;
  width: 100%;
  height: 7px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--tdl-hover);
  border: 1px solid var(--tdl-border-soft);
  gap: 1px;
}
.tdl-bd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 12px;
  margin-top: 6px;
}
.tdl-bd-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  min-width: 0;
}
.tdl-bd-lbl {
  color: var(--tdl-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}
.tdl-bd-val {
  color: var(--tdl-text);
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}
.tdl-bd-pct {
  color: var(--tdl-muted);
  font-weight: 400;
  font-size: 10px;
}

/* Accordion */
.tdl-acc {
  border-radius: 9px;
  border: 1px solid var(--tdl-border-soft);
  background: var(--tdl-card);
  overflow: hidden;
  flex-shrink: 0;
}
.tdl-acc-head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  background: transparent;
  border: none;
  color: var(--tdl-text);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.tdl-acc-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}
.tdl-caret {
  font-size: 9px;
  color: var(--tdl-muted);
  transition: transform 0.15s ease;
  flex-shrink: 0;
}
.tdl-acc.open .tdl-caret { transform: rotate(90deg); }
.tdl-acc-body {
  display: none;
  padding: 7px 9px 9px 9px;
  border-top: 1px solid var(--tdl-border-soft);
  flex-direction: column;
  gap: 6px;
}
.tdl-acc.open .tdl-acc-body { display: flex; }

.tdl-count-pill {
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--tdl-hover);
  color: var(--tdl-text);
  font-size: 10px;
  font-weight: 600;
  flex-shrink: 0;
}

/* Status & Warmer Cards */
.tdl-card {
  padding: 9px 10px;
  border-radius: 9px;
  border: 1px solid var(--tdl-border-soft);
  background: var(--tdl-card);
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-shrink: 0;
}
.tdl-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 9px;
  background: var(--tdl-card);
  border: 1px solid var(--tdl-border-soft);
  flex-shrink: 0;
}
.tdl-status-badge {
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: var(--tdl-hover);
  color: var(--tdl-text);
}
.tdl-status-badge.healthy { background: rgba(34, 197, 94, 0.18); color: #86efac; }
.tdl-status-badge.mid,
.tdl-status-badge.rolling { background: rgba(245, 158, 11, 0.18); color: #fcd34d; }
.tdl-status-badge.early { background: rgba(239, 68, 68, 0.18); color: #fca5a5; }

.tdl-ta-wrap {
  position: relative;
  width: 100%;
}
.tdl-expand-btn {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-panel);
  color: var(--tdl-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
}
.tdl-expand-btn:hover {
  color: var(--tdl-text);
  border-color: var(--tdl-accent);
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
.tdl-select option { background: var(--tdl-base); color: var(--tdl-text); }
.tdl-textarea { min-height: 70px; padding-right: 34px; resize: vertical; line-height: 1.45; }
.tdl-input:focus, .tdl-select:focus, .tdl-textarea:focus { border-color: var(--tdl-accent); }

.tdl-btn {
  padding: 5px 10px;
  border-radius: 8px;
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
  border: 1px solid var(--tdl-border-soft);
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
  border: 1px solid var(--tdl-border-soft);
  background: var(--tdl-card);
  width: 100%;
  text-align: left;
  color: var(--tdl-text);
  cursor: pointer;
  box-sizing: border-box;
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

.tdl-note {
  padding: 7px 9px;
  border-radius: 8px;
  border: 1px dashed var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-muted);
  font-size: 10.5px;
  line-height: 1.42;
}
.tdl-note b { color: var(--tdl-text); }
.tdl-note code {
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--tdl-hover);
  color: var(--tdl-text);
}

.tdl-credit {
  text-align: center;
  font-size: 10.5px;
  color: var(--tdl-muted);
  padding-top: 2px;
}
.tdl-credit a {
  color: var(--tdl-accent);
  text-decoration: none;
  font-weight: 600;
}

/* Fullscreen Expand Editor Modal */
#${EXPAND_ID} {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  z-index: 99999;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: none;
  flex-direction: column;
  padding: 12px;
  box-sizing: border-box;
}
#${EXPAND_ID}.open { display: flex; }

.tdl-expand-shell {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 12px;
  border-radius: 14px;
  background: var(--tdl-panel);
  border: 1px solid var(--tdl-border);
  box-sizing: border-box;
  color: var(--tdl-text);
}
.tdl-expand-ta {
  flex: 1;
  width: 100%;
  box-sizing: border-box;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-text);
  font-size: 14px;
  line-height: 1.55;
  font-family: inherit;
  resize: none;
  outline: none;
}
.tdl-expand-ta:focus { border-color: var(--tdl-accent); }

.tdl-locate-flash {
  outline: 2px solid var(--tdl-accent) !important;
  outline-offset: 2px;
  border-radius: 8px;
  transition: outline 0.3s ease;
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

  if (!document.getElementById(STYLE_ID)) {
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
    cleanupFns.push(() => styleEl.remove());
  }

  function openExpandModal(title, initialValue, onDone) {
    let backdrop = document.getElementById(EXPAND_ID);
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = EXPAND_ID;
      document.body.appendChild(backdrop);
      cleanupFns.push(() => backdrop.remove());
    }

    backdrop.innerHTML = `
      <div class="tdl-expand-shell">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="tdl-pop-title">${esc(title)}</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="tdl-btn" id="tdl-exp-cancel">Cancel</button>
            <button type="button" class="tdl-btn primary" id="tdl-exp-done">Done</button>
          </div>
        </div>
        <textarea class="tdl-expand-ta" id="tdl-exp-ta">${esc(initialValue || '')}</textarea>
      </div>
    `;
    backdrop.classList.add('open');

    const ta = backdrop.querySelector('#tdl-exp-ta');
    setTimeout(() => ta?.focus(), 40);

    const close = () => backdrop.classList.remove('open');
    backdrop.querySelector('#tdl-exp-cancel')?.addEventListener('click', close);
    backdrop.querySelector('#tdl-exp-done')?.addEventListener('click', () => {
      onDone(ta.value);
      close();
    });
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

  function findComposerMountTarget() {
    const ta = findComposerTextarea();
    if (!ta) return null;

    let node = ta;
    let best = null;

    for (let i = 0; i < 9 && node && node.parentElement && node.parentElement !== document.body; i++) {
      const parent = node.parentElement;
      const pStyle = getComputedStyle(parent);
      const isRowFlex = pStyle.display.includes('flex') && pStyle.flexDirection.startsWith('row');
      const isMultiColGrid = pStyle.display.includes('grid') && pStyle.gridTemplateColumns.trim().split(/\s+/).length > 1;

      if (!isRowFlex && !isMultiColGrid) {
        best = node;
        const rect = node.getBoundingClientRect();
        if (rect.width >= Math.min(window.innerWidth * 0.7, 420)) {
          break;
        }
      }
      node = parent;
    }

    return best && best.parentElement ? best : ta.closest('form') || ta.parentElement;
  }

  function getActiveChatId() {
    try {
      const fromState = ctx.state?.get?.('chat.activeId') || ctx.state?.get?.('chat.active')?.id;
      if (fromState) return String(fromState);
    } catch {}
    const m = location.pathname.match(/\/chat\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function getActivePresetIdHint() {
    try {
      const id = ctx.state?.get?.('loom.activePresetId') || ctx.state?.get?.('preset.activeId');
      if (id) return String(id);
    } catch {}
    return null;
  }

  // Locate a preset block inside Lumiverse's Preset drawer DOM after opening it
  function locateBlockInPresetDrawer(blockId, blockName) {
    const wantName = String(blockName || '').trim().toLowerCase();
    const wantId = String(blockId || '').trim();
    if (!wantName && !wantId) return;

    let attempts = 0;
    const scan = () => {
      attempts++;
      let matchEl = null;

      if (wantId) {
        matchEl =
          document.querySelector(`[data-block-id="${CSS.escape(wantId)}"]`) ||
          document.querySelector(`[data-id="${CSS.escape(wantId)}"]`);
      }

      if (!matchEl && wantName) {
        const candidates = document.querySelectorAll('aside *, [role="dialog"] *, [class*="drawer"] *, [class*="preset"] *');
        for (const el of candidates) {
          if (rootEl && rootEl.contains(el)) continue;
          if (el.children.length > 2) continue;
          const txt = (el.textContent || '').trim().toLowerCase();
          if (txt === wantName) {
            matchEl = el.closest('button, li, [role="listitem"], [class*="block"], [class*="item"], div') || el;
            break;
          }
        }
      }

      if (matchEl) {
        matchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matchEl.classList.add('tdl-locate-flash');
        setTimeout(() => matchEl.classList.remove('tdl-locate-flash'), 2200);
        return;
      }

      if (attempts < 10) {
        setTimeout(scan, 200);
      }
    };

    setTimeout(scan, 280);
  }

  async function jumpToPromptBlock(blockId = null, blockName = null) {
    closePop();

    let openedDirect = false;
    try {
      const surfaces = ctx.host?.surfaces;
      if (surfaces?.list && surfaces?.invoke) {
        const all = surfaces.list(['drawer_tab', 'settings_tab', 'command', 'route']) || [];
        const match = all.find(t => {
          const hay = `${t.id || ''} ${t.label || ''} ${t.description || ''} ${(t.keywords || []).join(' ')}`.toLowerCase();
          return hay.includes('preset') || hay.includes('loom') || hay.includes('prompt');
        });
        if (match?.id && match?.kind) {
          await surfaces.invoke({ kind: match.kind, id: match.id });
          openedDirect = true;
        }
      }
    } catch (err) {
      console.warn('[TypeDeck Lumi] Direct surface open failed:', err);
    }

    if (!openedDirect) {
      ctx.sendToBackend({ type: 'open_preset_editor', blockId, blockName });
    }

    if (blockId || blockName) {
      locateBlockInPresetDrawer(blockId, blockName);
    }
  }

  function ensureMounted() {
    if (rootEl && document.body.contains(rootEl)) return;
    const target = findComposerMountTarget();
    if (!target || !target.parentElement) return;

    rootEl = document.createElement('div');
    rootEl.id = RAIL_ID;
    rootEl.innerHTML = `
      <div class="tdl-popover" id="tdl-pop"></div>

      <div class="tdl-zen-hairline" id="tdl-zen-hairline" title="Tap to expand TypeDeck Lumi">
        <div class="tdl-zen-fill" id="tdl-zen-fill" style="width:0%;"></div>
      </div>

      <button type="button" class="tdl-ctx-bar" id="tdl-ctx-btn" title="Tap for Context & Prompt Analyzer · Double-tap for Zen Mode">
        <div class="tdl-ctx-track">
          <div class="tdl-ctx-fill" id="tdl-fill" style="width:0%;"></div>
          <div class="tdl-draft-fill" id="tdl-draft-fill" style="width:0%;"></div>
        </div>
        <div class="tdl-ctx-meta">
          <span class="tdl-ctx-text" id="tdl-ctx-label">0 / 32k (0%)</span>
          <span class="tdl-cache-pill" id="tdl-cache-pill" style="display:none;"></span>
        </div>
      </button>

      <div class="tdl-dock" id="tdl-dock">
        <div class="tdl-dock-left">
          <button type="button" class="tdl-icon-btn" id="tdl-ana-btn" title="Context & Prompt Analyzer">${ICONS.bolt}</button>
          <button type="button" class="tdl-icon-btn" id="tdl-warm-btn" title="Tap: Warm cache (1 tok) · Right-click / Long-press: TTL & Zen">${ICONS.flame}<span id="tdl-warm-lbl">5m</span></button>
          <button type="button" class="tdl-icon-btn" id="tdl-nudge-btn" title="One-Turn Nudge & Anti-Slop">${ICONS.sparkle}<span>Nudge</span></button>
          <button type="button" class="tdl-icon-btn" id="tdl-preset-btn" title="Quick Preset, Samplers & Block Toggles">${ICONS.sliders}</button>
          <button type="button" class="tdl-icon-btn" id="tdl-char-btn" title="Quick Character Switcher">${ICONS.users}</button>
        </div>
        <div class="tdl-dock-right">
          <span class="tdl-telem" id="tdl-telem"></span>
          <button type="button" class="tdl-icon-btn" id="tdl-zen-btn" title="Collapse to Zen Hairline">${ICONS.chevron}</button>
        </div>
      </div>
    `;

    target.parentElement.insertBefore(rootEl, target);
    bindRailEvents();
    renderRail();
  }

  function getTtlInfo() {
    const minsSetting = Math.max(1, Number(state?.config?.ttlMinutes || 5));
    const ttlMs = minsSetting * 60 * 1000;
    const last = state?.lastActivityAt;
    if (!last) return { short: `${minsSetting}m`, full: `Idle (${minsSetting}m TTL)`, cls: '' };
    const left = ttlMs - (Date.now() - last);
    if (left <= 0) return { short: 'Cold', full: `Likely expired (>${minsSetting}m idle)`, cls: 'warm-cold' };
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    const ts = `${m}:${String(s).padStart(2, '0')}`;
    return {
      short: ts,
      full: `Warm (~${ts} left)`,
      cls: left < 45000 ? 'warm-cold' : 'warm-ok',
    };
  }

  function renderRail() {
    if (!rootEl) return;
    const cfg = state?.config || {};
    rootEl.classList.toggle('zen', Boolean(cfg.zenMode));

    const max = Math.max(1, Number(state?.breakdown?.max || state?.sampler?.max_context || 32768));
    const used = Math.max(0, Number(state?.breakdown?.totalUsed || 0));
    const usedPct = Math.min(100, (used / max) * 100);
    const draftPct = Math.min(100 - usedPct, (draftTokens / max) * 100);
    const totalPctInt = Math.min(100, Math.round(usedPct));

    const fillEl = rootEl.querySelector('#tdl-fill');
    const draftFillEl = rootEl.querySelector('#tdl-draft-fill');
    const zenFillEl = rootEl.querySelector('#tdl-zen-fill');
    const labelEl = rootEl.querySelector('#tdl-ctx-label');
    const cachePill = rootEl.querySelector('#tdl-cache-pill');
    const telemEl = rootEl.querySelector('#tdl-telem');
    const warmBtn = rootEl.querySelector('#tdl-warm-btn');
    const warmLbl = rootEl.querySelector('#tdl-warm-lbl');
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
      const prefix = state?.breakdown?.isExact ? '' : '~';
      const deltaHtml = draftTokens > 0 ? ` <span class="tdl-draft-delta">+${fmtTok(draftTokens)}</span>` : '';
      labelEl.innerHTML = `${prefix}${fmtTok(used)}${deltaHtml} / ${fmtTok(max)} (${totalPctInt}%)`;
    }

    if (cachePill) {
      const a = state?.analysis;
      if (a && a.cachedPct != null) {
        cachePill.textContent = `Cache ${a.cachedPct}%`;
        cachePill.className = `tdl-cache-pill ${a.status || 'healthy'}`;
        cachePill.style.display = 'inline-flex';
      } else {
        cachePill.style.display = 'none';
      }
    }

    if (telemEl) {
      const t = state?.telemetry;
      const parts = [];
      if (t?.ttftMs != null) parts.push(`${(t.ttftMs / 1000).toFixed(1)}s`);
      if (t?.tps != null) parts.push(`${t.tps} t/s`);
      telemEl.textContent = parts.join(' · ');
    }

    if (warmBtn && warmLbl) {
      const ttl = getTtlInfo();
      warmLbl.textContent = ttl.short;
      warmBtn.className = `tdl-icon-btn ${ttl.cls}`;
    }

    if (nudgeBtn) {
      const hasNudge = Boolean((state?.ephemeralNudge || '').trim());
      const hasSlop = Boolean(cfg.antiSlopEnabled);
      nudgeBtn.classList.toggle('active', activePop === 'nudge' || hasNudge);
      let dot = nudgeBtn.querySelector('.tdl-badge-dot');
      if (hasNudge || hasSlop) {
        if (!dot) {
          dot = document.createElement('span');
          dot.className = 'tdl-badge-dot';
          nudgeBtn.appendChild(dot);
        }
        dot.style.background = hasNudge ? '#38bdf8' : '#34d399';
      } else if (dot) {
        dot.remove();
      }
    }

    if (presetBtn) {
      presetBtn.classList.toggle('active', activePop === 'preset');
      const hasDupes = (state?.duplicates || []).length > 0;
      let dot = presetBtn.querySelector('.tdl-badge-dot');
      if (hasDupes) {
        if (!dot) {
          dot = document.createElement('span');
          dot.className = 'tdl-badge-dot';
          dot.style.background = '#f59e0b';
          presetBtn.appendChild(dot);
        }
      } else if (dot) {
        dot.remove();
      }
    }

    rootEl.querySelector('#tdl-ana-btn')?.classList.toggle('active', activePop === 'analyzer');
    rootEl.querySelector('#tdl-char-btn')?.classList.toggle('active', activePop === 'chars');

    const popTtl = rootEl.querySelector('#tdl-pop-ttl');
    if (popTtl) popTtl.textContent = getTtlInfo().full;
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

    if (name === 'analyzer') {
      renderAnalyzerPop(pop);
      ctx.sendToBackend({ type: 'get_state', chatId: getActiveChatId(), activePresetId: getActivePresetIdHint() });
    } else if (name === 'preset') {
      renderPresetPop(pop);
      ctx.sendToBackend({ type: 'get_state', chatId: getActiveChatId(), activePresetId: getActivePresetIdHint() });
    } else if (name === 'nudge') {
      renderNudgePop(pop);
    } else if (name === 'chars') {
      renderCharsPop(pop);
      ctx.sendToBackend({ type: 'list_characters' });
    }
  }

  // === 1. Context & Cache Analyzer Popover ===
  function renderAnalyzerPop(pop) {
    const bd = state?.breakdown || { max: 32768, totalUsed: 0, freeTokens: 32768, isExact: false, segments: [] };
    const a = state?.analysis;
    const dupes = state?.duplicates || [];
    const sent = state?.sentBlocks || [];
    const ttl = getTtlInfo();
    const dbg = state?.debugInfo || null;
    const totalPct = Math.min(100, Math.round((bd.totalUsed / Math.max(1, bd.max)) * 100));

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Context & Cache Analyzer</span>
        <button type="button" class="tdl-btn" id="tdl-open-loom" style="padding:3px 8px;font-size:10.5px;">Preset ↗</button>
      </div>
      <div class="tdl-pop-body">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
            <span style="font-size:11px;color:var(--tdl-muted);">Context Breakdown (${bd.isExact ? 'Last Prompt' : 'Estimated'})</span>
            <span style="font-size:11.5px;font-weight:600;">${bd.isExact ? '' : '~'}${fmtTok(bd.totalUsed)} / ${fmtTok(bd.max)} (${totalPct}%)</span>
          </div>
          <div class="tdl-bd-bar">
            ${bd.segments.map(s => {
              const w = Math.min(100, (s.tokens / Math.max(1, bd.max)) * 100);
              return w > 0.2 ? `<div style="width:${w.toFixed(2)}%;background:${s.color};height:100%;"></div>` : '';
            }).join('')}
          </div>
          <div class="tdl-bd-grid">
            ${bd.segments.map(s => {
              const spct = Math.round((s.tokens / Math.max(1, bd.max)) * 100);
              return `
                <div class="tdl-bd-row">
                  <span class="tdl-dot" style="background:${s.color};"></span>
                  <span class="tdl-bd-lbl">${esc(s.label)}</span>
                  <span class="tdl-bd-val">${fmtTok(s.tokens)} <span class="tdl-bd-pct">(${spct}%)</span></span>
                </div>
              `;
            }).join('')}
            <div class="tdl-bd-row">
              <span class="tdl-dot" style="background:rgba(255,255,255,0.22);"></span>
              <span class="tdl-bd-lbl">Free Space</span>
              <span class="tdl-bd-val">${fmtTok(bd.freeTokens)} <span class="tdl-bd-pct">(${Math.round((bd.freeTokens / Math.max(1, bd.max)) * 100)}%)</span></span>
            </div>
          </div>
        </div>

        <div class="tdl-acc" id="tdl-dup-acc">
          <button type="button" class="tdl-acc-head" data-acc="tdl-dup-acc">
            <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Similar / Duplicate Prompts</span></span>
            <span class="tdl-count-pill" style="${dupes.length ? 'background:rgba(245,158,11,0.22);color:#fcd34d;' : ''}">${dupes.length ? `${dupes.length} found` : 'Clean'}</span>
          </button>
          <div class="tdl-acc-body" style="max-height:175px;overflow-y:auto;">
            ${dupes.length === 0
              ? `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:6px;">No overlapping enabled blocks detected (≥45%).</div>`
              : dupes.map(d => `
                  <div class="tdl-card" style="padding:7px 8px;gap:5px;">
                    <div style="display:flex;justify-content:space-between;font-size:10.5px;">
                      <b style="color:${d.severity === 'high' ? '#fca5a5' : '#fcd34d'};">${d.pct}% similar</b>
                      <span style="color:var(--tdl-muted);">~${fmtTok(d.a.tokens + d.b.tokens)} tok</span>
                    </div>
                    <button type="button" class="tdl-btn tdl-jump-prompt" data-bid="${esc(d.a.id)}" data-bname="${esc(d.a.name)}" style="text-align:left;display:flex;justify-content:space-between;font-weight:500;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.a.name)}</span><span>↗</span>
                    </button>
                    <button type="button" class="tdl-btn tdl-jump-prompt" data-bid="${esc(d.b.id)}" data-bname="${esc(d.b.name)}" style="text-align:left;display:flex;justify-content:space-between;font-weight:500;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.b.name)}</span><span>↗</span>
                    </button>
                  </div>
                `).join('')
            }
          </div>
        </div>

        <div class="tdl-row">
          <div style="min-width:0;flex:1;">
            <div style="font-size:12px;font-weight:600;">Cache Warmer</div>
            <div id="tdl-pop-ttl" style="font-size:10.5px;color:var(--tdl-muted);">${esc(ttl.full)}</div>
          </div>
          <button type="button" class="tdl-btn primary" id="tdl-pop-warm">🔥 Warm (1 tok)</button>
        </div>

        ${a ? `
          <div class="tdl-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="tdl-status-badge ${a.status || ''}">${esc(a.label)}</span>
              <span style="font-size:11.5px;font-weight:700;">${a.cachedPct != null ? `${a.cachedPct}% prefix` : '— prefix'}</span>
            </div>
            <div style="font-size:11.5px;color:var(--tdl-muted);line-height:1.42;">${esc(a.summary)}</div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--tdl-muted);padding-top:5px;border-top:1px solid var(--tdl-border-soft);">
              <span>Blocks matched: <b style="color:var(--tdl-text);">${a.matchedBlocks}/${a.totalBlocks}</b></span>
              <span>Reusable: <b style="color:var(--tdl-text);">~${fmtTok(a.reusableTokens)}</b></span>
            </div>
          </div>

          ${(a.fixes || []).length ? `
            <div class="tdl-acc" id="tdl-fix-acc">
              <button type="button" class="tdl-acc-head" data-acc="tdl-fix-acc">
                <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>How to Fix (${a.fixes.length})</span></span>
              </button>
              <div class="tdl-acc-body">
                ${a.fixes.map(f => `<div style="font-size:11px;line-height:1.42;">• ${esc(f)}</div>`).join('')}
              </div>
            </div>
          ` : ''}

          ${a.diff ? `
            <div class="tdl-acc" id="tdl-diff-acc">
              <button type="button" class="tdl-acc-head" data-acc="tdl-diff-acc">
                <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>First Breakpoint · #${a.breakIdx} (${esc(a.breakRole)})</span></span>
              </button>
              <div class="tdl-acc-body">
                <div style="font-size:11px;line-height:1.4;"><b style="color:#fca5a5;">Before:</b> ${esc(a.diff.before)}</div>
                <div style="font-size:11px;line-height:1.4;"><b style="color:#86efac;">After:</b> ${esc(a.diff.after)}</div>
                <button type="button" class="tdl-btn primary tdl-jump-prompt" data-bid="${esc(a.matchedBlockId || '')}" data-bname="${esc(a.matchedBlockName || '')}" style="width:100%;margin-top:2px;">
                  ↗ Open ${a.matchedBlockName ? `"${esc(a.matchedBlockName)}"` : 'Preset Editor'} to Fix
                </button>
              </div>
            </div>
          ` : ''}
        ` : `
          <div class="tdl-card" style="text-align:center;color:var(--tdl-muted);font-size:11.5px;">
            No prompt captured yet. Send a reply to measure live prefix stability.
          </div>
        `}

        ${sent.length ? `
          <div class="tdl-acc" id="tdl-sent-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-sent-acc">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Sent Prompt Blocks (${sent.length})</span></span>
            </button>
            <div class="tdl-acc-body" style="max-height:175px;overflow-y:auto;">
              ${sent.map(b => `
                <button type="button" class="tdl-btn tdl-jump-prompt" data-bid="${esc(b.matchedBlockId || '')}" data-bname="${esc(b.matchedBlockName || '')}" title="${b.matchedBlockName ? `Jump to ${esc(b.matchedBlockName)}` : 'Open Preset Editor'}" style="display:flex;align-items:center;gap:6px;text-align:left;font-weight:400;padding:5px 7px;">
                  <b style="color:var(--tdl-muted);">#${b.index}</b>
                  <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:var(--tdl-hover);">${esc(b.role)}</span>
                  <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tdl-muted);">${esc(b.matchedBlockName ? `${b.matchedBlockName} — ${b.preview}` : b.preview)}</span>
                  <span style="font-size:10px;color:var(--tdl-muted);">${fmtTok(b.tokens)}</span>
                  <span>↗</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="tdl-note">
          <b>Note:</b> If <b>Squash System Messages</b> is enabled in your preset or a break comes from a dynamic/unresolved <code>{{macro}}</code>, multiple prompts merge into one block so Tap-to-Fix may not pinpoint a single entry—it will open the <b>Preset Editor</b> instead.
        </div>

        ${dbg ? `
          <div class="tdl-acc" id="tdl-dbg-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-dbg-acc" style="padding:6px 10px;font-size:11px;color:var(--tdl-muted);">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Sync Debug</span></span>
              <span style="font-size:10px;">${esc(dbg.activeSource || '')}</span>
            </button>
            <div class="tdl-acc-body" style="font-size:10px;color:var(--tdl-muted);line-height:1.4;word-break:break-word;">
              <div><b>Preset:</b> ${esc(dbg.presetName || 'none')}</div>
              <div><b>Ctx Hit:</b> ${esc(dbg.ctxHit ? `${dbg.ctxHit.section}.${dbg.ctxHit.path.join('.')}` : 'fallback 32768')}</div>
              <div><b>Param Keys:</b> ${esc((dbg.paramKeys || []).join(', ') || '(none)')}</div>
              <div><b>Prompt Keys:</b> ${esc((dbg.promptKeys || []).join(', ') || '(none)')}</div>
              <div><b>Drawer Tabs:</b> ${esc((dbg.drawerTabIds || []).join(', ') || '(none)')}</div>
            </div>
          </div>
        ` : ''}

        <div class="tdl-credit">
          TypeDeck Lumi · <a href="https://github.com/decayintime/typedeck-lumi" target="_blank" rel="noopener noreferrer">by decayintime ↗</a>
        </div>
      </div>
    `;

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    pop.querySelector('#tdl-open-loom')?.addEventListener('click', () => jumpToPromptBlock());
    pop.querySelectorAll('.tdl-jump-prompt').forEach(btn => {
      btn.addEventListener('click', () => {
        jumpToPromptBlock(btn.dataset.bid || null, btn.dataset.bname || null);
      });
    });
    pop.querySelector('#tdl-pop-warm')?.addEventListener('click', (e) => {
      e.currentTarget.textContent = 'Warming...';
      ctx.sendToBackend({ type: 'warm_cache' });
    });
  }

  // === 2. Quick Preset, Max Context, Samplers & Block Toggles ===
  function renderPresetPop(pop) {
    const presets = state?.presets || [];
    const activeId = state?.activePreset?.id || '';
    const s = state?.sampler || {
      max_context: 32768,
      max_tokens: 2048,
      temperature: 1,
      top_p: null,
      min_p: null,
      frequency_penalty: null,
      presence_penalty: null,
    };
    const cfg = state?.config || {};
    const blocks = state?.blocks || [];

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Preset & Samplers</span>
        <button type="button" class="tdl-btn" id="tdl-pre-open" style="padding:3px 8px;font-size:10.5px;">Full Editor ↗</button>
      </div>
      <div class="tdl-pop-body">
        ${presets.length ? `
          <select class="tdl-select" id="tdl-preset-sel">
            ${presets.map(p => `<option value="${esc(p.id)}" ${p.id === activeId ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        ` : ''}

        <div class="tdl-card">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;">
            <span style="color:var(--tdl-muted);">Temperature</span><b id="tdl-temp-out">${Number(s.temperature).toFixed(2)}</b>
          </div>
          <input type="range" id="tdl-temp-rng" min="0" max="2" step="0.05" value="${Number(s.temperature)}" style="accent-color:var(--tdl-accent);">
        </div>

        <div class="tdl-acc" id="tdl-samp-acc">
          <button type="button" class="tdl-acc-head" data-acc="tdl-samp-acc">
            <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Context & Samplers</span></span>
            <span class="tdl-count-pill">${fmtTok(s.max_context)} · ${fmtTok(s.max_tokens)}</span>
          </button>
          <div class="tdl-acc-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Context Size</div>
                <input type="number" class="tdl-input" id="tdl-maxctx" min="1024" step="1024" value="${Number(s.max_context)}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Max Response</div>
                <input type="number" class="tdl-input" id="tdl-maxtok" min="64" step="128" value="${Number(s.max_tokens)}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Top-P</div>
                <input type="number" class="tdl-input" id="tdl-topp" min="0" max="1" step="0.02" placeholder="—" value="${s.top_p !== null ? Number(s.top_p) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Min-P</div>
                <input type="number" class="tdl-input" id="tdl-minp" min="0" max="1" step="0.01" placeholder="—" value="${s.min_p !== null ? Number(s.min_p) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Freq Penalty</div>
                <input type="number" class="tdl-input" id="tdl-freqp" min="-2" max="2" step="0.05" placeholder="—" value="${s.frequency_penalty !== null ? Number(s.frequency_penalty) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:2px;">Pres Penalty</div>
                <input type="number" class="tdl-input" id="tdl-presp" min="-2" max="2" step="0.05" placeholder="—" value="${s.presence_penalty !== null ? Number(s.presence_penalty) : ''}">
              </div>
            </div>
            <div class="tdl-row" style="padding:5px 8px;">
              <span style="font-size:11.5px;">Remember Temp Per Chat</span>
              <label class="tdl-switch">
                <input type="checkbox" id="tdl-perchat-temp" ${cfg.perChatTempEnabled ? 'checked' : ''}>
                <span class="tdl-slider"></span>
              </label>
            </div>
            <div class="tdl-row" style="padding:5px 8px;">
              <span style="font-size:11.5px;">Auto-Close Markdown (*, **, {{, ")</span>
              <label class="tdl-switch">
                <input type="checkbox" id="tdl-autoclose-cb" ${cfg.autocloseEnabled !== false ? 'checked' : ''}>
                <span class="tdl-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <input type="text" class="tdl-input" id="tdl-blk-filter" placeholder="Filter preset blocks (${blocks.length})...">
        <div id="tdl-blk-list" style="display:flex;flex-direction:column;gap:5px;max-height:210px;overflow-y:auto;"></div>
      </div>
    `;

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    pop.querySelector('#tdl-pre-open')?.addEventListener('click', () => jumpToPromptBlock());

    pop.querySelector('#tdl-preset-sel')?.addEventListener('change', async (e) => {
      const presetId = e.target.value;
      try {
        await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'switch_preset' }, { presetId });
        setTimeout(() => ctx.sendToBackend({ type: 'get_state', chatId: getActiveChatId(), activePresetId: presetId }), 250);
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

    pop.querySelector('#tdl-maxctx')?.addEventListener('change', (e) => {
      const val = parseInt(e.target.value, 10);
      if (val >= 1024) ctx.sendToBackend({ type: 'update_sampler', params: { max_context: val } });
    });
    pop.querySelector('#tdl-maxtok')?.addEventListener('change', (e) => {
      const val = parseInt(e.target.value, 10);
      if (val >= 64) ctx.sendToBackend({ type: 'update_sampler', params: { max_tokens: val } });
    });
    pop.querySelector('#tdl-topp')?.addEventListener('change', (e) => {
      if (e.target.value !== '') ctx.sendToBackend({ type: 'update_sampler', params: { top_p: parseFloat(e.target.value) } });
    });
    pop.querySelector('#tdl-minp')?.addEventListener('change', (e) => {
      if (e.target.value !== '') ctx.sendToBackend({ type: 'update_sampler', params: { min_p: parseFloat(e.target.value) } });
    });
    pop.querySelector('#tdl-freqp')?.addEventListener('change', (e) => {
      if (e.target.value !== '') ctx.sendToBackend({ type: 'update_sampler', params: { frequency_penalty: parseFloat(e.target.value) } });
    });
    pop.querySelector('#tdl-presp')?.addEventListener('change', (e) => {
      if (e.target.value !== '') ctx.sendToBackend({ type: 'update_sampler', params: { presence_penalty: parseFloat(e.target.value) } });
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
      if (!filtered.length) {
        listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:10px;">No prompt blocks found.</div>`;
        return;
      }
      listEl.innerHTML = filtered.map(b => `
        <div class="tdl-row" style="padding:6px 8px;">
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

  // === 3. One-Turn Nudge + Collapsible Templates + Anti-Slop + Fullscreen Expand ===
  function renderNudgePop(pop) {
    const cfg = state?.config || {};
    const templates = cfg.nudgeTemplates || [];
    const currentNudge = state?.ephemeralNudge || '';

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">One-Turn Nudge & Anti-Slop</span>
        <button type="button" class="tdl-btn" id="tdl-nudge-clear" style="padding:3px 8px;font-size:10.5px;">Clear</button>
      </div>
      <div class="tdl-pop-body">
        <div class="tdl-ta-wrap">
          <textarea class="tdl-textarea" id="tdl-nudge-ta" placeholder="e.g. Slow the scene down, focus on body language... (auto-clears after 1 reply)">${esc(currentNudge)}</textarea>
          <button type="button" class="tdl-expand-btn" id="tdl-nudge-expand" title="Expand fullscreen">${ICONS.expand}</button>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:6px;">
          <button type="button" class="tdl-btn primary" id="tdl-nudge-apply" style="flex:1;">✦ Apply for Next Turn</button>
        </div>

        <div class="tdl-acc" id="tdl-tpl-acc">
          <button type="button" class="tdl-acc-head" data-acc="tdl-tpl-acc">
            <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Saved Nudge / OOC Templates</span></span>
            <span class="tdl-count-pill">${templates.length}</span>
          </button>
          <div class="tdl-acc-body">
            <div style="display:flex;gap:5px;">
              <select class="tdl-select" id="tdl-tpl-sel" style="flex:1;">
                <option value="">— Choose a template —</option>
                ${templates.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}
              </select>
              <button type="button" class="tdl-btn" id="tdl-tpl-del" title="Delete selected template">✕</button>
            </div>
            <div style="display:flex;gap:5px;align-items:center;">
              <input type="text" class="tdl-input" id="tdl-tpl-name" placeholder="New template name..." style="flex:1;">
              <button type="button" class="tdl-btn" id="tdl-tpl-add">+ Save Current</button>
            </div>
          </div>
        </div>

        <div class="tdl-acc" id="tdl-slop-acc">
          <div class="tdl-acc-head" style="padding:7px 10px;">
            <button type="button" data-acc="tdl-slop-acc" style="display:flex;align-items:center;gap:7px;background:none;border:none;color:inherit;font:inherit;cursor:pointer;flex:1;text-align:left;padding:0;">
              <span class="tdl-caret">▶</span>
              <div>
                <div style="font-size:12px;font-weight:600;">Anti-Slop Prose Guardrail</div>
                <div style="font-size:10px;font-weight:400;color:var(--tdl-muted);">Persistent late-prompt injection</div>
              </div>
            </button>
            <label class="tdl-switch">
              <input type="checkbox" id="tdl-slop-cb" ${cfg.antiSlopEnabled ? 'checked' : ''}>
              <span class="tdl-slider"></span>
            </label>
          </div>
          <div class="tdl-acc-body">
            <div class="tdl-ta-wrap">
              <textarea class="tdl-textarea" id="tdl-slop-ta" style="min-height:92px;">${esc(cfg.antiSlopPrompt || '')}</textarea>
              <button type="button" class="tdl-expand-btn" id="tdl-slop-expand" title="Expand fullscreen">${ICONS.expand}</button>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="tdl-btn primary" id="tdl-slop-save">Save Anti-Slop Prompt</button>
            </div>
          </div>
        </div>
      </div>
    `;

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    const nudgeTa = pop.querySelector('#tdl-nudge-ta');
    const slopTa = pop.querySelector('#tdl-slop-ta');
    const tplSel = pop.querySelector('#tdl-tpl-sel');
    const tplName = pop.querySelector('#tdl-tpl-name');

    pop.querySelector('#tdl-nudge-expand')?.addEventListener('click', () => {
      openExpandModal('One-Turn Director Nudge', nudgeTa.value, (val) => {
        nudgeTa.value = val;
      });
    });

    pop.querySelector('#tdl-slop-expand')?.addEventListener('click', () => {
      openExpandModal('Anti-Slop Prose Guardrail', slopTa.value, (val) => {
        slopTa.value = val;
      });
    });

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
      ctx.sendToBackend({ type: 'save_config', patch: { antiSlopPrompt: slopTa.value } });
    });
  }

  // === 4. Quick Character Switcher ===
  function renderCharsPop(pop) {
    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Character Switcher</span>
        <span class="tdl-count-pill">${charactersCache.length}</span>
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
      ctx.ui.showContextMenu({ position: { x, y }, items }).then((res) => {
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

    rootEl.querySelector('#tdl-ana-btn')?.addEventListener('click', () => togglePop('analyzer'));

    const warmBtn = rootEl.querySelector('#tdl-warm-btn');
    let pressTimer = null;
    warmBtn?.addEventListener('click', () => {
      const lbl = warmBtn.querySelector('#tdl-warm-lbl');
      if (lbl) lbl.textContent = '...';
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
    const expandEl = document.getElementById(EXPAND_ID);
    if (expandEl && expandEl.contains(e.target)) return;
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
    } else if (msg.type === 'locate_preset_block') {
      locateBlockInPresetDrawer(msg.blockId, msg.blockName);
    }
  });
  cleanupFns.push(unsubBackend);

  let lastChatId = getActiveChatId();
  let lastPresetId = getActivePresetIdHint();
  observer = new MutationObserver(() => {
    ensureMounted();
    const currChatId = getActiveChatId();
    const currPresetId = getActivePresetIdHint();
    if (currChatId !== lastChatId) {
      lastChatId = currChatId;
      lastPresetId = currPresetId;
      draftTokens = 0;
      ctx.sendToBackend({ type: 'chat_changed', chatId: currChatId, activePresetId: currPresetId });
    } else if (currPresetId && currPresetId !== lastPresetId) {
      lastPresetId = currPresetId;
      ctx.sendToBackend({ type: 'get_state', chatId: currChatId, activePresetId: currPresetId });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  cleanupFns.push(() => observer.disconnect());

  ttlTimer = setInterval(() => {
    if (rootEl && state) renderRail();
  }, 1000);
  cleanupFns.push(() => clearInterval(ttlTimer));

  ensureMounted();
  ctx.sendToBackend({ type: 'init', chatId: getActiveChatId(), activePresetId: getActivePresetIdHint() });

  return () => teardown();
}

export function teardown() {
  for (const fn of cleanupFns) {
    try { fn(); } catch {}
  }
  cleanupFns = [];
  document.getElementById(RAIL_ID)?.remove();
  document.getElementById(EXPAND_ID)?.remove();
  }
