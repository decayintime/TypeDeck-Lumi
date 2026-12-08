// TypeDeck Lumi — Lumiverse Spindle Frontend Module
// Author: decayintime (https://github.com/decayintime/TypeDeck-Lumi)

const RAIL_ID = 'tdl-rail-root';
const STYLE_ID = 'tdl-glass-styles';
const EXPAND_ID = 'tdl-expand-backdrop';

const AUTOCLOSE_PAIRS = {
  '"': '"',
  '*': '*',
  '_': '_',
  '~': '~',
  '{': '}',
  '[': ']',
  '(': ')',
  '<': '>',
  '`': '`',
};
const AUTOCLOSE_CLOSERS = new Set(Object.values(AUTOCLOSE_PAIRS));

const BAR_GRADIENTS = {
  aurora: { label: 'Aurora', css: 'linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)', glow: '#818cf8' },
  sunset: { label: 'Sunset', css: 'linear-gradient(90deg, #f97316, #fb7185, #c084fc)', glow: '#fb7185' },
  crimson: { label: 'Crimson Ember', css: 'linear-gradient(90deg, #991b1b, #ef4444, #f97316)', glow: '#ef4444' },
  cyber: { label: 'Cyber Ice', css: 'linear-gradient(90deg, #06b6d4, #38bdf8, #a78bfa)', glow: '#38bdf8' },
  gold: { label: 'Obsidian Gold', css: 'linear-gradient(90deg, #92400e, #d97706, #fde68a)', glow: '#f59e0b' },
  sakura: { label: 'Sakura Mist', css: 'linear-gradient(90deg, #f472b6, #fbcfe8, #c4b5fd)', glow: '#f472b6' },
  emerald: { label: 'Toxic Emerald', css: 'linear-gradient(90deg, #059669, #34d399, #a7f3d0)', glow: '#34d399' },
  abyss: { label: 'Abyssal Violet', css: 'linear-gradient(90deg, #4c1d95, #8b5cf6, #ec4899)', glow: '#8b5cf6' },
};

const ICONS = {
  bolt: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  flame: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  sparkle: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
  sliders: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
  users: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  chevron: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  expand: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  folder: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
};

const QUICK_BAN_SUGGESTIONS = [
  'smell of ozone',
  'ministrations',
  'claimed her lips',
  'predatory',
  'breath hitched',
  'chuckles darkly',
  'white knuckles',
  'ghost of a smile',
];

const BUILTIN_LIGHT_BANS = [
  'smell of ozone', 'breath hitched', 'heart skipped a beat', 'shiver down the spine',
  "smile didn't reach his eyes", "smile didn't reach her eyes", 'ghost of a smile',
];

const BUILTIN_STRICT_BANS = [
  ...BUILTIN_LIGHT_BANS,
  'white knuckles', 'air thickened', 'silence stretched', 'jaw ticked', 'jaw clenched',
  'something shifted inside', "it wasn't a question", 'growled', 'purred',
  'eyes darkened', 'predatory', 'towering', 'claiming', 'ministrations',
];

const CSS_TEXT = `
:root {
  --tdl-text: var(--color-text-primary, var(--text-primary, #e2e8f0));
  --tdl-muted: color-mix(in srgb, var(--tdl-text) 62%, transparent);
  --tdl-accent: var(--color-accent, var(--accent-primary, #c4b5fd));
  --tdl-bar-bg: var(--tdl-accent);
  --tdl-bar-glow: var(--tdl-accent);
  --tdl-base: var(--color-bg-secondary, var(--bg-secondary, #0d0f14));
  --tdl-dock: color-mix(in srgb, var(--tdl-base) 82%, transparent);
  --tdl-panel: color-mix(in srgb, var(--tdl-base) 92%, transparent);
  --tdl-card: color-mix(in srgb, var(--tdl-text) 5%, transparent);
  --tdl-hover: color-mix(in srgb, var(--tdl-text) 11%, transparent);
  --tdl-border: color-mix(in srgb, var(--color-border, var(--border-color, #ffffff)) 18%, transparent);
  --tdl-border-soft: color-mix(in srgb, var(--tdl-text) 9%, transparent);
  --tdl-blur: blur(6px);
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
  contain: layout style;
}

.tdl-zen-hairline {
  display: none;
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: var(--tdl-hover);
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 0 8px color-mix(in srgb, var(--tdl-bar-glow) 42%, transparent);
}
.tdl-zen-fill {
  height: 100%;
  background: var(--tdl-bar-bg);
  transition: width 0.25s ease, background 0.2s ease;
}
#${RAIL_ID}.zen .tdl-zen-hairline { display: flex; }
#${RAIL_ID}.zen .tdl-ctx-bar,
#${RAIL_ID}.zen .tdl-dock,
#${RAIL_ID}.zen .tdl-popover { display: none !important; }

.tdl-ctx-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 9px;
  border-radius: 9px;
  background: var(--tdl-dock);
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
  background: var(--tdl-bar-bg);
  border-radius: 999px 0 0 999px;
  transition: width 0.25s ease, background 0.2s ease;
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

.tdl-dock {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  width: 100%;
  padding: 3px 6px;
  border-radius: 10px;
  background: var(--tdl-dock);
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
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.42);
  overflow: hidden;
  flex-direction: column;
  box-sizing: border-box;
  contain: layout style;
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
.tdl-pop-body > * {
  flex-shrink: 0;
}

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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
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
  gap: 8px;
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
  font-size: 13.5px;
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

.tdl-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
  padding: 3px;
  border-radius: 10px;
  background: var(--tdl-card);
  border: 1px solid var(--tdl-border-soft);
}
.tdl-tab {
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--tdl-muted);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}
.tdl-tab.active {
  background: color-mix(in srgb, var(--tdl-accent) 22%, transparent);
  border-color: color-mix(in srgb, var(--tdl-accent) 45%, transparent);
  color: var(--tdl-text);
}

.tdl-seg-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
}
.tdl-seg-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}
.tdl-seg-btn {
  padding: 6px 5px;
  border-radius: 8px;
  border: 1px solid var(--tdl-border-soft);
  background: var(--tdl-card);
  color: var(--tdl-muted);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  text-align: center;
}
.tdl-seg-btn.active {
  background: color-mix(in srgb, var(--tdl-accent) 24%, transparent);
  border-color: var(--tdl-accent);
  color: var(--tdl-text);
}

.tdl-grad-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
}
.tdl-grad-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 7px;
  border-radius: 8px;
  border: 1px solid var(--tdl-border-soft);
  background: var(--tdl-card);
  color: var(--tdl-text);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
}
.tdl-grad-card.active {
  border-color: var(--tdl-accent);
  background: var(--tdl-hover);
}
.tdl-grad-strip {
  width: 100%;
  height: 7px;
  border-radius: 999px;
}

.tdl-chip-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.tdl-ban-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--tdl-accent) 42%, transparent);
  background: color-mix(in srgb, var(--tdl-accent) 16%, transparent);
  color: var(--tdl-text);
  font-size: 11px;
}
.tdl-ban-chip.flash {
  border-color: #f59e0b;
  background: rgba(245, 158, 11, 0.25);
}
.tdl-ban-del {
  background: none;
  border: none;
  color: var(--tdl-muted);
  font-size: 11px;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;
}
.tdl-ban-del:hover { color: #fca5a5; }

.tdl-quick-chip {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--tdl-border);
  background: var(--tdl-card);
  color: var(--tdl-muted);
  font-size: 10.5px;
  cursor: pointer;
}
.tdl-quick-chip:hover:not(:disabled) {
  background: var(--tdl-hover);
  color: var(--tdl-text);
  border-color: var(--tdl-accent);
}
.tdl-quick-chip:disabled {
  opacity: 0.45;
  cursor: default;
}

.tdl-dup-warn {
  font-size: 10.5px;
  color: #fcd34d;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.35);
  border-radius: 7px;
  padding: 5px 8px;
}

.tdl-star-btn {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--tdl-muted);
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}
.tdl-star-btn:hover { background: var(--tdl-hover); color: #fcd34d; }
.tdl-star-btn.fav { color: #fbbf24; }

.tdl-color-picker {
  width: 34px;
  height: 30px;
  border: 1px solid var(--tdl-border);
  border-radius: 8px;
  background: transparent;
  padding: 2px;
  cursor: pointer;
  flex-shrink: 0;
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

function fmtShortDate(ts) {
  if (!ts) return '';
  const ms = ts < 1e12 ? ts * 1000 : ts;
  try {
    return new Date(ms).toLocaleDateString([], { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

function normalizeHex(str) {
  const clean = String(str || '').trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) return `#${clean.toLowerCase()}`;
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return `#${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`.toLowerCase();
  }
  return null;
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
  let nudgeTab = 'nudge'; // 'nudge' | 'slop'
  let nudgeSubMode = 'one_turn'; // 'one_turn' | 'sticky'
  let tplFolderFilter = '__all__';
  let charTab = 'all'; // 'all' | 'favs'
  let viewingCharFolder = null; // { id, name, loading, chats }
  let charactersCache = [];
  let hostCharMeta = { folderByCharId: new Map(), favIds: new Set(), debugKeys: [] };
  let charAvatarColorCache = new Map();
  let currentCharAccent = null;
  let activeInspectorBlockId = null;
  let draftTokens = 0;
  let draftTimer = null;
  let draftUiTimer = null;
  let ttlTimer = null;
  let mountPollTimer = null;
  let rootEl = null;
  let localTelem = { startedAt: 0, firstTokenAt: 0, tokenCount: 0, ttftMs: null, tps: null };

  if (!document.getElementById(STYLE_ID)) {
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = CSS_TEXT;
    document.head.appendChild(styleEl);
    cleanupFns.push(() => styleEl.remove());
  }

  function closePop() {
    activePop = null;
    viewingCharFolder = null;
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
    viewingCharFolder = null;
    const pop = rootEl?.querySelector('#tdl-pop');
    if (!pop) return;
    pop.classList.add('open');

    if (name === 'analyzer') renderAnalyzerPop(pop);
    else if (name === 'preset') renderPresetPop(pop);
    else if (name === 'nudge') renderNudgePop(pop);
    else if (name === 'chars') {
      renderCharsPop(pop);
      syncHostCharacterFolders().then(() => {
        if (activePop === 'chars' && !viewingCharFolder) renderCharsPop(pop);
      });
      ctx.sendToBackend({ type: 'list_characters' });
    }
    renderRail();
  }

  // === Extract Dominant Vibrant Color from Character Avatar ===
  function extractAvatarAccent(avatarUrl) {
    if (!avatarUrl) return Promise.resolve(null);
    if (charAvatarColorCache.has(avatarUrl)) return Promise.resolve(charAvatarColorCache.get(avatarUrl));

    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = 24;
          c.height = 24;
          const g = c.getContext('2d');
          g.drawImage(img, 0, 0, 24, 24);
          const data = g.getImageData(0, 0, 24, 24).data;

          let bestR = 196, bestG = 181, bestB = 253, bestScore = -1;
          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 180) continue;
            const r = data[i], gr = data[i + 1], b = data[i + 2];
            const max = Math.max(r, gr, b);
            const min = Math.min(r, gr, b);
            const lum = (max + min) / 2;
            const sat = max === min ? 0 : (max - min) / (255 - Math.abs(2 * lum - 255));
            if (lum < 45 || lum > 225) continue;
            const score = sat * 1.6 + (1 - Math.abs(lum - 145) / 145) * 0.6;
            if (score > bestScore) {
              bestScore = score;
              bestR = r;
              bestG = gr;
              bestB = b;
            }
          }
          const hex = `#${[bestR, bestG, bestB].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
          charAvatarColorCache.set(avatarUrl, hex);
          resolve(hex);
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = avatarUrl;
    });
  }

  function refreshCharAccent() {
    const url = state?.activeCharAvatarUrl;
    if (!url || state?.config?.barColorMode !== 'char') return;
    extractAvatarAccent(url).then((hex) => {
      if (hex && hex !== currentCharAccent) {
        currentCharAccent = hex;
        renderRail();
      }
    });
  }

  // === Sync Native Lumiverse Character Folders & Favorites ===
  function parseMaybeJson(val) {
    if (typeof val !== 'string') return val;
    const t = val.trim();
    if (!t || (t[0] !== '{' && t[0] !== '[')) return val;
    try {
      return JSON.parse(t);
    } catch {
      return val;
    }
  }

  function ingestFolderData(val, folderByCharId) {
    if (!val) return;
    if (Array.isArray(val)) {
      for (const f of val) {
        if (!f || typeof f !== 'object') continue;
        const fname = String(f.name || f.title || f.label || '').trim();
        if (!fname) continue;
        const memberLists = [f.characterIds, f.character_ids, f.items, f.members, f.ids, f.characters];
        for (const members of memberLists) {
          if (!Array.isArray(members)) continue;
          for (const item of members) {
            if (typeof item === 'string' || typeof item === 'number') {
              folderByCharId.set(String(item), fname);
            } else if (item && typeof item === 'object' && (item.id || item.characterId || item.character_id)) {
              folderByCharId.set(String(item.id || item.characterId || item.character_id), fname);
            }
          }
        }
      }
    } else if (typeof val === 'object') {
      const folderIdToName = new Map();
      const nestedArr = val.folders || val.list || val.items;
      if (Array.isArray(nestedArr)) {
        for (const f of nestedArr) {
          if (f?.id && (f.name || f.title)) folderIdToName.set(String(f.id), String(f.name || f.title).trim());
        }
        ingestFolderData(nestedArr, folderByCharId);
      }
      const mapCandidate = val.map || val.folderMap || val.assignments || val.characterFolderMap || val;
      if (mapCandidate && typeof mapCandidate === 'object' && !Array.isArray(mapCandidate)) {
        for (const [k, v] of Object.entries(mapCandidate)) {
          if (typeof v === 'string' && v.trim() && !/^(folders|list|items|map|version|updatedAt)$/i.test(k)) {
            const resolved = folderIdToName.get(v) || v.trim();
            folderByCharId.set(String(k), resolved);
          } else if (Array.isArray(v)) {
            for (const item of v) {
              if (typeof item === 'string' || typeof item === 'number') {
                folderByCharId.set(String(item), k);
              }
            }
          }
        }
      }
    }
  }

  function ingestFavoritesData(val, favIds) {
    if (!val) return;
    if (Array.isArray(val)) {
      for (const item of val) {
        if (typeof item === 'string' || typeof item === 'number') favIds.add(String(item));
        else if (item && typeof item === 'object' && (item.id || item.characterId || item.character_id)) {
          favIds.add(String(item.id || item.characterId || item.character_id));
        }
      }
    } else if (typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) {
        if (v === true) favIds.add(String(k));
        else if (Array.isArray(v) && /fav/i.test(k)) ingestFavoritesData(v, favIds);
      }
    }
  }

  async function syncHostCharacterFolders() {
    const folderByCharId = new Map();
    const favIds = new Set();
    const folderIdToName = new Map();
    const debugKeys = [];

    const scanKvEntry = (rawKey, rawVal) => {
      const k = String(rawKey || '').toLowerCase();
      const val = parseMaybeJson(rawVal);
      if (!val) return;
      const isOtherDomain = /preset|connection|model|world|lore|persona|regex|theme/.test(k);
      if (isOtherDomain) return;

      if (/fav|star|pin/.test(k)) {
        debugKeys.push(rawKey);
        ingestFavoritesData(val, favIds);
      }
      if (/folder|categor|group|collect/.test(k)) {
        debugKeys.push(rawKey);
        ingestFolderData(val, folderByCharId);
      }
      if (k.includes('char') && typeof val === 'object') {
        if (val.favorites || val.favoriteIds || val.favorite_ids) {
          debugKeys.push(`${rawKey}.favs`);
          ingestFavoritesData(val.favorites || val.favoriteIds || val.favorite_ids, favIds);
        }
        if (val.folders || val.folderMap || val.characterFolders || val.groups) {
          debugKeys.push(`${rawKey}.folders`);
          ingestFolderData(val, folderByCharId);
        }
      }
    };

    try {
      const res = await fetch('/api/v1/settings', { credentials: 'include' });
      if (res.ok) {
        const raw = await res.json();
        const rows = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : null;
        if (rows) {
          for (const row of rows) {
            if (row && typeof row.key === 'string') scanKvEntry(row.key, row.value);
          }
        } else if (raw && typeof raw === 'object') {
          const obj = raw.settings && typeof raw.settings === 'object'
            ? raw.settings
            : raw.data && typeof raw.data === 'object'
              ? raw.data
              : raw;
          for (const [k, v] of Object.entries(obj)) scanKvEntry(k, v);
        }
      }
    } catch {}

    const extraEndpoints = ['/api/v1/folders', '/api/v1/character-folders', '/api/v1/characters/folders', '/api/v1/collections'];
    for (const url of extraEndpoints) {
      try {
        const res = await fetch(url, { credentials: 'include' });
        if (!res.ok) continue;
        const json = await res.json();
        const list = Array.isArray(json) ? json : json?.data || json?.folders || json?.collections || json;
        if (Array.isArray(list)) {
          for (const f of list) {
            if (f?.id && (f.name || f.title)) folderIdToName.set(String(f.id), String(f.name || f.title).trim());
          }
        }
        ingestFolderData(list, folderByCharId);
      } catch {}
    }

    try {
      const res = await fetch('/api/v1/characters?limit=500', { credentials: 'include' });
      if (res.ok) {
        const raw = await res.json();
        const arr = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : Array.isArray(raw?.characters) ? raw.characters : [];
        for (const c of arr) {
          if (!c || !c.id) continue;
          const id = String(c.id);
          if (c.is_favorite || c.isFavorite || c.favorite || c.favorited || c.extensions?.favorite) {
            favIds.add(id);
          }
          const fid = c.folder_id || c.folderId || c.extensions?.folder_id || c.extensions?.folderId;
          const fname =
            c.folder_name ||
            c.folderName ||
            (typeof c.folder === 'string' ? c.folder : c.folder?.name) ||
            (fid ? folderIdToName.get(String(fid)) : '') ||
            c.category ||
            c.extensions?.folder ||
            c.extensions?.folder_name ||
            '';
          if (fname && String(fname).trim()) folderByCharId.set(id, String(fname).trim());
        }
      }
    } catch {}

    try {
      const stateKeys = ['characters.folders', 'characterFolders', 'folders', 'characters.favorites', 'favoriteCharacters', 'favorites'];
      for (const sk of stateKeys) {
        const v = ctx.state?.get?.(sk);
        if (v) scanKvEntry(sk, v);
      }
    } catch {}

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (/folder|fav|char|group|categor|star|lumi/i.test(k)) {
          scanKvEntry(k, localStorage.getItem(k));
        }
      }
    } catch {}

    hostCharMeta = { folderByCharId, favIds, debugKeys: [...new Set(debugKeys)].slice(0, 8) };
    applyHostMetaToChars();
  }

  function applyHostMetaToChars() {
    if (!charactersCache.length) return;
    for (const c of charactersCache) {
      const hostFolder = hostCharMeta.folderByCharId.get(c.id);
      if (hostFolder) c.folder = hostFolder;
      if (hostCharMeta.favIds.has(c.id)) c.isFavorite = true;
    }
  }

  // === Fullscreen Text Editor & Prompt Inspector Modal ===
  function openExpandModal(title, initialValue, onDone, readOnly = false) {
    activeInspectorBlockId = null;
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
            <button type="button" class="tdl-btn" id="tdl-exp-cancel">${readOnly ? 'Close' : 'Cancel'}</button>
            ${readOnly ? '' : '<button type="button" class="tdl-btn primary" id="tdl-exp-done">Done</button>'}
          </div>
        </div>
        <textarea class="tdl-expand-ta" id="tdl-exp-ta" ${readOnly ? 'readonly' : ''}>${esc(initialValue || '')}</textarea>
      </div>
    `;
    backdrop.classList.add('open');

    const ta = backdrop.querySelector('#tdl-exp-ta');
    setTimeout(() => ta?.focus(), 40);

    const close = () => backdrop.classList.remove('open');
    backdrop.querySelector('#tdl-exp-cancel')?.addEventListener('click', close);
    backdrop.querySelector('#tdl-exp-done')?.addEventListener('click', () => {
      if (onDone) onDone(ta.value);
      close();
    });
  }

  function openPromptInspectorModal({ blockId = null, blockName = null, role = 'system', enabled = null, content = '', tokens = null }) {
    activeInspectorBlockId = blockId || null;
    let backdrop = document.getElementById(EXPAND_ID);
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = EXPAND_ID;
      document.body.appendChild(backdrop);
      cleanupFns.push(() => backdrop.remove());
    }

    const isPresetBlock = Boolean(blockId);
    const title = blockName ? `${blockName}` : `Sent ${role} Block`;

    backdrop.innerHTML = `
      <div class="tdl-expand-shell">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div style="min-width:0;flex:1;">
            <div class="tdl-pop-title" style="color:var(--tdl-text);font-size:12px;">${esc(title)}</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);margin-top:2px;">
              ${esc(role)}${tokens != null ? ` · ~${fmtTok(tokens)} tok` : ''}${isPresetBlock ? ' · Matched Loom Preset Block' : ' · Read-only Sent Snapshot'}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            ${isPresetBlock ? `
              <label class="tdl-switch" title="Toggle this preset block">
                <input type="checkbox" id="tdl-insp-enabled" ${enabled !== false ? 'checked' : ''}>
                <span class="tdl-slider"></span>
              </label>
            ` : ''}
            <button type="button" class="tdl-btn" id="tdl-insp-copy">Copy</button>
            <button type="button" class="tdl-btn" id="tdl-insp-close">✕</button>
          </div>
        </div>
        <textarea class="tdl-expand-ta" id="tdl-insp-ta" ${isPresetBlock ? '' : 'readonly'}>${esc(content || '(loading...)')}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="tdl-btn" id="tdl-insp-loom">Open Loom Drawer ↗</button>
          ${isPresetBlock ? '<button type="button" class="tdl-btn primary" id="tdl-insp-save">Save to Preset</button>' : ''}
        </div>
      </div>
    `;

    backdrop.classList.add('open');

    const close = () => {
      activeInspectorBlockId = null;
      backdrop.classList.remove('open');
    };

    backdrop.querySelector('#tdl-insp-close')?.addEventListener('click', close);
    backdrop.querySelector('#tdl-insp-copy')?.addEventListener('click', () => {
      const ta = backdrop.querySelector('#tdl-insp-ta');
      navigator.clipboard?.writeText(ta?.value || '');
    });

    backdrop.querySelector('#tdl-insp-loom')?.addEventListener('click', () => {
      close();
      openNativeLoomDrawer(blockId, blockName);
    });

    if (isPresetBlock) {
      backdrop.querySelector('#tdl-insp-save')?.addEventListener('click', () => {
        const ta = backdrop.querySelector('#tdl-insp-ta');
        const cb = backdrop.querySelector('#tdl-insp-enabled');
        ctx.sendToBackend({
          type: 'update_block_content',
          blockId,
          content: ta?.value ?? '',
          enabled: cb ? cb.checked : true,
        });
        close();
      });

      backdrop.querySelector('#tdl-insp-enabled')?.addEventListener('change', (e) => {
        ctx.sendToBackend({ type: 'toggle_block', blockId, enabled: e.target.checked });
      });

      ctx.sendToBackend({ type: 'get_block_detail', blockId });
    }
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

  function getActiveConnectionIdHint() {
    try {
      const id =
        ctx.state?.get?.('connection.activeId') ||
        ctx.state?.get?.('connections.activeId') ||
        ctx.state?.get?.('connection.active')?.id;
      if (id) return String(id);
    } catch {}
    return null;
  }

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
          document.querySelector(`[data-prompt-id="${CSS.escape(wantId)}"]`) ||
          document.querySelector(`[data-id="${CSS.escape(wantId)}"]`);
      }

      if (!matchEl && wantName) {
        const candidates = document.querySelectorAll('aside *, [role="dialog"] *, [class*="drawer"] *, [class*="preset"] *, [class*="loom"] *, [class*="block"] *');
        let fuzzyEl = null;
        for (const el of candidates) {
          if (rootEl && rootEl.contains(el)) continue;
          if (el.children.length > 3) continue;
          const txt = (el.textContent || '').trim().toLowerCase();
          if (!txt) continue;
          if (txt === wantName) {
            matchEl = el.closest('button, li, [role="listitem"], [class*="block"], [class*="item"], div') || el;
            break;
          }
          if (!fuzzyEl && txt.length < wantName.length + 24 && txt.includes(wantName)) {
            fuzzyEl = el.closest('button, li, [role="listitem"], [class*="block"], [class*="item"], div') || el;
          }
        }
        if (!matchEl && fuzzyEl) matchEl = fuzzyEl;
      }

      if (matchEl) {
        matchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matchEl.classList.add('tdl-locate-flash');
        setTimeout(() => matchEl.classList.remove('tdl-locate-flash'), 2400);
        return;
      }

      if (attempts < 14) setTimeout(scan, 220);
    };

    setTimeout(scan, 320);
  }

  function clickNativePresetToolbarButton() {
    const buttons = Array.from(document.querySelectorAll('button, [role="button"], a'));
    let fallbackBtn = null;
    for (const btn of buttons) {
      if (rootEl && rootEl.contains(btn)) continue;
      if (btn.closest(`#${EXPAND_ID}`)) continue;
      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const label = [
        btn.getAttribute('aria-label') || '',
        btn.getAttribute('title') || '',
        btn.getAttribute('data-testid') || '',
        btn.getAttribute('data-tooltip') || '',
      ].join(' ').toLowerCase();

      if (/\b(loom|presets?|prompt\s*manager|sampler|generation\s*settings)\b/.test(label)) {
        btn.click();
        return true;
      }
      if (!fallbackBtn && /preset|loom|sliders/.test(label)) {
        fallbackBtn = btn;
      }
    }
    if (fallbackBtn) {
      fallbackBtn.click();
      return true;
    }
    return false;
  }

  async function openNativeLoomDrawer(blockId = null, blockName = null) {
    let openedDirect = false;

    // 1. Try Lumiverse Spindle host surfaces (drawer_tab prioritized)
    try {
      const surfaces = ctx.host?.surfaces;
      if (surfaces?.list && surfaces?.invoke) {
        const all = surfaces.list(['drawer_tab', 'settings_tab', 'command', 'route']) || [];
        const match =
          all.find(t => t.kind === 'drawer_tab' && /^(loom|presets?|prompts?)$/i.test(String(t.id || ''))) ||
          all.find(t => {
            const hay = `${t.id || ''} ${t.label || ''} ${t.description || ''} ${(t.keywords || []).join(' ')}`.toLowerCase();
            return t.kind === 'drawer_tab' && (hay.includes('preset') || hay.includes('loom') || hay.includes('prompt'));
          }) ||
          all.find(t => {
            const hay = `${t.id || ''} ${t.label || ''}`.toLowerCase();
            return hay.includes('preset') || hay.includes('loom');
          });
        if (match?.id && match?.kind) {
          const res = await surfaces.invoke({ kind: match.kind, id: match.id });
          if (res !== false && res?.ok !== false) openedDirect = true;
        }
      }
    } catch {}

    // 2. Try native DOM toolbar button fallback (clicks Lumiverse's own Preset/Loom icon)
    if (!openedDirect) {
      openedDirect = clickNativePresetToolbarButton();
    }

    // 3. Backend spindle.ui.openDrawerTab fallback
    if (!openedDirect) {
      ctx.sendToBackend({ type: 'open_preset_editor', blockId, blockName });
    }

    if (blockId || blockName) locateBlockInPresetDrawer(blockId, blockName);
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
          <button type="button" class="tdl-icon-btn" id="tdl-nudge-btn" title="One-Turn Nudge, Sticky OOC & Anti-Slop">${ICONS.sparkle}<span>Nudge</span></button>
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

  function applyBarStyle() {
    if (!rootEl) return;
    const cfg = state?.config || {};
    const mode = cfg.barColorMode || 'theme';

    if (mode === 'gradient') {
      const g = BAR_GRADIENTS[cfg.barGradient] || BAR_GRADIENTS.aurora;
      rootEl.style.setProperty('--tdl-bar-bg', g.css);
      rootEl.style.setProperty('--tdl-bar-glow', g.glow);
    } else if (mode === 'hex' && cfg.barColor) {
      rootEl.style.setProperty('--tdl-bar-bg', cfg.barColor);
      rootEl.style.setProperty('--tdl-bar-glow', cfg.barColor);
    } else if (mode === 'char' && currentCharAccent) {
      rootEl.style.setProperty('--tdl-bar-bg', currentCharAccent);
      rootEl.style.setProperty('--tdl-bar-glow', currentCharAccent);
    } else {
      rootEl.style.removeProperty('--tdl-bar-bg');
      rootEl.style.removeProperty('--tdl-bar-glow');
    }
  }

  function renderRail() {
    if (!rootEl) return;
    const cfg = state?.config || {};
    rootEl.classList.toggle('zen', Boolean(cfg.zenMode));
    applyBarStyle();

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

    const useDefaultWarnColors = (cfg.barColorMode || 'theme') === 'theme';
    if (fillEl) {
      fillEl.style.width = `${usedPct.toFixed(1)}%`;
      fillEl.classList.toggle('warn', useDefaultWarnColors && usedPct >= 75 && usedPct < 90);
      fillEl.classList.toggle('danger', useDefaultWarnColors && usedPct >= 90);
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
      const t = state?.telemetry || localTelem;
      const ttft = t?.ttftMs != null ? t.ttftMs : localTelem.ttftMs;
      const tps = t?.tps != null ? t.tps : localTelem.tps;
      const parts = [];
      if (ttft != null) parts.push(`${(ttft / 1000).toFixed(1)}s`);
      if (tps != null) parts.push(`${tps} t/s`);
      telemEl.textContent = parts.join(' · ');
    }

    if (warmBtn && warmLbl) {
      const warmerOn = cfg.cacheWarmerEnabled !== false;
      warmBtn.style.display = warmerOn ? 'inline-flex' : 'none';
      if (warmerOn) {
        const ttl = getTtlInfo();
        warmLbl.textContent = ttl.short;
        warmBtn.className = `tdl-icon-btn ${ttl.cls}`;
      }
    }

    if (nudgeBtn) {
      const hasNudge = Boolean((state?.ephemeralNudge || '').trim());
      const chatId = state?.chatId || getActiveChatId();
      const sticky = chatId ? cfg.stickyNudges?.[chatId] : null;
      const hasSticky = Boolean(sticky?.enabled && String(sticky?.text || '').trim());
      const hasSlop = Boolean(cfg.antiSlopEnabled);
      nudgeBtn.classList.toggle('active', activePop === 'nudge' || hasNudge || hasSticky);
      let dot = nudgeBtn.querySelector('.tdl-badge-dot');
      if (hasNudge || hasSticky || hasSlop) {
        if (!dot) {
          dot = document.createElement('span');
          dot.className = 'tdl-badge-dot';
          nudgeBtn.appendChild(dot);
        }
        dot.style.background = hasNudge ? '#38bdf8' : hasSticky ? '#c084fc' : '#34d399';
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

  function updateTtlOnly() {
    if (!rootEl || !state) return;
    const cfg = state.config || {};
    if (cfg.zenMode || cfg.cacheWarmerEnabled === false || !state.lastActivityAt) return;
    const ttl = getTtlInfo();
    const warmLbl = rootEl.querySelector('#tdl-warm-lbl');
    const warmBtn = rootEl.querySelector('#tdl-warm-btn');
    if (warmLbl && warmLbl.textContent !== ttl.short) warmLbl.textContent = ttl.short;
    if (warmBtn) {
      const nextCls = `tdl-icon-btn ${ttl.cls}`;
      if (warmBtn.className !== nextCls) warmBtn.className = nextCls;
    }
    const popTtl = rootEl.querySelector('#tdl-pop-ttl');
    if (popTtl && popTtl.textContent !== ttl.full) popTtl.textContent = ttl.full;
  }

  function updateDraftBarOnly() {
    if (!rootEl) return;
    const max = Math.max(1, Number(state?.breakdown?.max || state?.sampler?.max_context || 32768));
    const used = Math.max(0, Number(state?.breakdown?.totalUsed || 0));
    const usedPct = Math.min(100, (used / max) * 100);
    const draftPct = Math.min(100 - usedPct, (draftTokens / max) * 100);
    const totalPctInt = Math.min(100, Math.round(usedPct));

    const draftFillEl = rootEl.querySelector('#tdl-draft-fill');
    const zenFillEl = rootEl.querySelector('#tdl-zen-fill');
    const labelEl = rootEl.querySelector('#tdl-ctx-label');
    if (draftFillEl) draftFillEl.style.width = `${draftPct.toFixed(1)}%`;
    if (zenFillEl) zenFillEl.style.width = `${Math.min(100, usedPct + draftPct).toFixed(1)}%`;
    if (labelEl) {
      const prefix = state?.breakdown?.isExact ? '' : '~';
      const deltaHtml = draftTokens > 0 ? ` <span class="tdl-draft-delta">+${fmtTok(draftTokens)}</span>` : '';
      labelEl.innerHTML = `${prefix}${fmtTok(used)}${deltaHtml} / ${fmtTok(max)} (${totalPctInt}%)`;
    }
  }

  // === 1. Context & Cache Analyzer Popover ===
  function renderAnalyzerPop(pop) {
    const cfg = state?.config || {};
    const warmerOn = cfg.cacheWarmerEnabled !== false;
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
                    <button type="button" class="tdl-btn tdl-inspect-btn" data-bid="${esc(d.a.id)}" data-bname="${esc(d.a.name)}" data-btok="${d.a.tokens}" style="text-align:left;display:flex;justify-content:space-between;font-weight:500;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.a.name)}</span><span>↗</span>
                    </button>
                    <button type="button" class="tdl-btn tdl-inspect-btn" data-bid="${esc(d.b.id)}" data-bname="${esc(d.b.name)}" data-btok="${d.b.tokens}" style="text-align:left;display:flex;justify-content:space-between;font-weight:500;">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.b.name)}</span><span>↗</span>
                    </button>
                  </div>
                `).join('')}
          </div>
        </div>

        <div class="tdl-row">
          <div style="min-width:0;flex:1;">
            <div style="font-size:12px;font-weight:600;">Cache Warmer</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);" id="tdl-pop-ttl">${warmerOn ? esc(ttl.full) : 'Disabled (saves daily API requests)'}</div>
          </div>
          ${warmerOn ? '<button type="button" class="tdl-btn primary" id="tdl-pop-warm">🔥 Warm</button>' : ''}
          <label class="tdl-switch" title="Enable or disable Cache Warmer">
            <input type="checkbox" id="tdl-warmer-cb" ${warmerOn ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        ${a ? `
          <div class="tdl-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="tdl-status-badge ${a.status}">${esc(a.label)}</span>
              <span style="font-size:11.5px;font-weight:700;">${a.cachedPct != null ? `${a.cachedPct}% prefix` : '— prefix'}</span>
            </div>
            <div style="font-size:11.5px;color:var(--tdl-muted);line-height:1.4;">${esc(a.summary)}</div>
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--tdl-muted);padding-top:4px;border-top:1px solid var(--tdl-border-soft);">
              <span>Blocks matched: <b style="color:var(--tdl-text);">${a.matchedBlocks}/${a.totalBlocks}</b></span>
              <span>Reusable: <b style="color:var(--tdl-text);">~${fmtTok(a.reusableTokens)}</b></span>
            </div>
          </div>

          <div class="tdl-acc" id="tdl-fix-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-fix-acc">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>How to Fix (${(a.fixes || []).length})</span></span>
            </button>
            <div class="tdl-acc-body">
              ${(a.fixes || []).map(f => `<div style="font-size:11px;line-height:1.45;">• ${esc(f)}</div>`).join('')}
            </div>
          </div>

          ${a.breakIdx >= 0 && a.diff ? `
            <div class="tdl-acc" id="tdl-diff-acc">
              <button type="button" class="tdl-acc-head" data-acc="tdl-diff-acc">
                <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>First Breakpoint · #${a.breakIdx} (${esc(a.breakRole)})</span></span>
              </button>
              <div class="tdl-acc-body" style="font-size:11px;line-height:1.4;">
                <div><b style="color:#fca5a5;">Before:</b> ${esc(a.diff.before)}</div>
                <div><b style="color:#86efac;">After:</b> ${esc(a.diff.after)}</div>
                <button type="button" class="tdl-btn primary tdl-inspect-btn" data-break="1" data-bid="${esc(a.matchedBlockId || '')}" data-bname="${esc(a.matchedBlockName || '')}" data-brole="${esc(a.breakRole || '')}" style="margin-top:4px;">
                  ↗ Inspect / Fix${a.matchedBlockName ? `: ${esc(a.matchedBlockName)}` : ''}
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
              ${sent.map((b, sidx) => `
                <button type="button" class="tdl-btn tdl-inspect-btn" data-sidx="${sidx}" data-bid="${esc(b.matchedBlockId || '')}" data-bname="${esc(b.matchedBlockName || '')}" data-brole="${esc(b.role)}" data-btok="${b.tokens}" style="display:flex;align-items:center;gap:6px;text-align:left;font-weight:400;padding:5px 7px;">
                  <span style="color:var(--tdl-muted);font-weight:700;flex-shrink:0;">#${b.index}</span>
                  <span style="font-size:10px;padding:1px 5px;border-radius:4px;background:var(--tdl-hover);flex-shrink:0;">${esc(b.role)}</span>
                  <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tdl-muted);">${esc(b.matchedBlockName ? `[${b.matchedBlockName}] ${b.preview}` : b.preview)}</span>
                  <span style="font-size:10px;color:var(--tdl-muted);flex-shrink:0;">${fmtTok(b.tokens)}</span>
                  <span style="color:var(--tdl-accent);flex-shrink:0;">↗</span>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="tdl-note">
          <b>Note:</b> Tapping any sent block opens the instant Prompt Inspector (with live toggle &amp; edit if it matches a Loom preset block). If <b>Squash System Messages</b> is enabled in your preset or a block is a dynamic <code>{{macro}}</code>, multiple prompts merge into one block so it opens the full sent snapshot instead.
        </div>

        ${dbg ? `
          <div class="tdl-acc" id="tdl-dbg-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-dbg-acc" style="padding:6px 10px;font-size:11px;color:var(--tdl-muted);">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Sync Debug</span></span>
              <span class="tdl-count-pill">${esc(dbg.activeSource || '')}</span>
            </button>
            <div class="tdl-acc-body" style="font-size:10px;color:var(--tdl-muted);font-family:monospace;line-height:1.45;">
              <div>Preset: ${esc(state?.activePresetName || 'none')} (${esc(state?.activePresetId || 'null')})</div>
              <div>ConnId: ${esc(dbg.connId || 'none')}</div>
              <div>MaxCtx: ${esc(bd.max)} via ${esc(dbg.ctxHit || 'fallback')}</div>
              <div>HostFolders: ${hostCharMeta.folderByCharId.size} mapped · HostFavs: ${hostCharMeta.favIds.size}</div>
              ${hostCharMeta.debugKeys?.length ? `<div>Keys: ${esc(hostCharMeta.debugKeys.join(', '))}</div>` : ''}
            </div>
          </div>
        ` : ''}

        <div class="tdl-credit">TypeDeck Lumi · <a href="https://github.com/decayintime/TypeDeck-Lumi" target="_blank" rel="noopener noreferrer">by decayintime ↗</a></div>
      </div>
    `;

    pop.querySelector('#tdl-open-loom')?.addEventListener('click', () => {
      closePop();
      openNativeLoomDrawer(null, null);
    });
    pop.querySelector('#tdl-pop-warm')?.addEventListener('click', () => {
      ctx.sendToBackend({ type: 'warm_cache', connectionId: getActiveConnectionIdHint() });
    });
    pop.querySelector('#tdl-warmer-cb')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'save_config', patch: { cacheWarmerEnabled: e.target.checked } });
    });

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    pop.querySelectorAll('.tdl-inspect-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sidx = btn.dataset.sidx != null ? parseInt(btn.dataset.sidx, 10) : -1;
        const sentObj = sidx >= 0 ? sent[sidx] : null;
        const isBreak = btn.dataset.break === '1';
        const bid = btn.dataset.bid || null;
        const bname = btn.dataset.bname || null;
        const brole = btn.dataset.brole || 'system';
        const btok = btn.dataset.btok ? parseInt(btn.dataset.btok, 10) : null;
        const content = sentObj?.fullPreview || (isBreak ? a?.fullPreview || a?.diff?.after || '' : '');

        openPromptInspectorModal({
          blockId: bid,
          blockName: bname,
          role: brole,
          enabled: sentObj?.matchedBlockEnabled ?? true,
          content,
          tokens: btok,
        });
      });
    });
  }

  // === 2. Quick Preset, Samplers & Bar Appearance Popover ===
  function renderPresetPop(pop) {
    const cfg = state?.config || {};
    const s = state?.sampler || {
      temperature: 1.0,
      max_context: 32768,
      max_tokens: 2048,
      top_p: null,
      min_p: null,
      frequency_penalty: null,
      presence_penalty: null,
    };
    const presets = state?.presets || [];
    const blocks = state?.blocks || [];
    const barMode = cfg.barColorMode || 'theme';
    const barGrad = cfg.barGradient || 'aurora';
    const barHex = cfg.barColor || '#c4b5fd';

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Preset & Samplers</span>
        <button type="button" class="tdl-btn" id="tdl-open-loom-2" style="padding:3px 8px;font-size:10.5px;">Full Editor ↗</button>
      </div>
      <div class="tdl-pop-body">
        ${presets.length ? `
          <select class="tdl-select" id="tdl-preset-sel">
            ${presets.map(p => `<option value="${esc(p.id)}" ${p.id === state?.activePresetId ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
          </select>
        ` : `<div style="font-size:11.5px;color:var(--tdl-muted);">Active Preset: <b style="color:var(--tdl-text);">${esc(state?.activePresetName || 'None')}</b></div>`}

        <div class="tdl-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;">
            <span style="color:var(--tdl-muted);">Temperature</span>
            <input type="number" class="tdl-input" id="tdl-temp-num" min="0" max="2" step="0.01" value="${Number(s.temperature ?? 1).toFixed(2)}" style="width:72px;padding:3px 7px;text-align:right;font-weight:700;">
          </div>
          <input type="range" id="tdl-temp-rng" min="0" max="2" step="0.05" value="${Number(s.temperature ?? 1)}" style="width:100%;accent-color:var(--tdl-accent);">
        </div>

        <div class="tdl-acc" id="tdl-samplers-acc">
          <button type="button" class="tdl-acc-head" data-acc="tdl-samplers-acc">
            <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Context & Samplers</span></span>
            <span class="tdl-count-pill">${fmtTok(s.max_context)} · ${fmtTok(s.max_tokens)}</span>
          </button>
          <div class="tdl-acc-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Context Size</div>
                <input type="number" class="tdl-input" id="tdl-maxctx-in" min="1024" step="1024" value="${Number(s.max_context || 32768)}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Max Response</div>
                <input type="number" class="tdl-input" id="tdl-maxtok-in" min="64" step="128" value="${Number(s.max_tokens || 2048)}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Top-P</div>
                <input type="number" class="tdl-input" id="tdl-topp-in" min="0" max="1" step="0.02" placeholder="—" value="${s.top_p != null ? Number(s.top_p) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Min-P</div>
                <input type="number" class="tdl-input" id="tdl-minp-in" min="0" max="1" step="0.01" placeholder="—" value="${s.min_p != null ? Number(s.min_p) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Freq Penalty</div>
                <input type="number" class="tdl-input" id="tdl-freq-in" min="-2" max="2" step="0.05" placeholder="—" value="${s.frequency_penalty != null ? Number(s.frequency_penalty) : ''}">
              </div>
              <div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-bottom:3px;">Pres Penalty</div>
                <input type="number" class="tdl-input" id="tdl-pres-in" min="-2" max="2" step="0.05" placeholder="—" value="${s.presence_penalty != null ? Number(s.presence_penalty) : ''}">
              </div>
            </div>
          </div>
        </div>

        <div class="tdl-acc" id="tdl-barcolor-acc">
          <button type="button" class="tdl-acc-head" data-acc="tdl-barcolor-acc">
            <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Progress Bar Style</span></span>
            <span class="tdl-count-pill">${esc(barMode)}</span>
          </button>
          <div class="tdl-acc-body">
            <div class="tdl-seg-4">
              <button type="button" class="tdl-seg-btn ${barMode === 'theme' ? 'active' : ''}" data-bmode="theme">Theme</button>
              <button type="button" class="tdl-seg-btn ${barMode === 'char' ? 'active' : ''}" data-bmode="char">Char</button>
              <button type="button" class="tdl-seg-btn ${barMode === 'gradient' ? 'active' : ''}" data-bmode="gradient">Gradient</button>
              <button type="button" class="tdl-seg-btn ${barMode === 'hex' ? 'active' : ''}" data-bmode="hex">Hex</button>
            </div>

            ${barMode === 'gradient' ? `
              <div class="tdl-grad-grid">
                ${Object.entries(BAR_GRADIENTS).map(([gid, g]) => `
                  <button type="button" class="tdl-grad-card ${barGrad === gid ? 'active' : ''}" data-bgrad="${esc(gid)}">
                    <div class="tdl-grad-strip" style="background:${g.css};"></div>
                    <span>${esc(g.label)}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}

            ${barMode === 'hex' ? `
              <div style="display:flex;gap:6px;align-items:center;">
                <input type="color" class="tdl-color-picker" id="tdl-hex-picker" value="${esc(barHex)}">
                <input type="text" class="tdl-input" id="tdl-hex-in" placeholder="#c4b5fd" value="${esc(barHex)}" style="flex:1;font-family:monospace;">
                <button type="button" class="tdl-btn primary" id="tdl-hex-apply">Apply</button>
              </div>
            ` : ''}

            ${barMode === 'char' ? `
              <div style="font-size:10.5px;color:var(--tdl-muted);">Auto-syncs bar color to the active character's avatar palette${currentCharAccent ? ` (<b style="color:${esc(currentCharAccent)};">${esc(currentCharAccent)}</b>)` : ''}.</div>
            ` : ''}
          </div>
        </div>

        <div class="tdl-row">
          <div>
            <div style="font-size:12px;font-weight:600;">Cache Warmer Button</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">Turn off if on daily request limit</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-pre-warmer-cb" ${cfg.cacheWarmerEnabled !== false ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <div class="tdl-row">
          <div>
            <div style="font-size:12px;font-weight:600;">Remember Temp Per Chat</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">Auto-restore temperature per chat</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-perchat-temp" ${cfg.perChatTempEnabled ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <div class="tdl-row">
          <div>
            <div style="font-size:12px;font-weight:600;">Auto-Close Markdown</div>
            <div style="font-size:10.5px;color:var(--tdl-muted);">*, **, ***, _, ~, ", {{, [, (, &lt;, \`</div>
          </div>
          <label class="tdl-switch">
            <input type="checkbox" id="tdl-autoclose-cb" ${cfg.autocloseEnabled !== false ? 'checked' : ''}>
            <span class="tdl-slider"></span>
          </label>
        </div>

        <input type="text" class="tdl-input" id="tdl-blk-filter" placeholder="Filter preset blocks (${blocks.length})...">
        <div id="tdl-blk-list" style="display:flex;flex-direction:column;gap:5px;max-height:220px;overflow-y:auto;"></div>
      </div>
    `;

    pop.querySelector('#tdl-open-loom-2')?.addEventListener('click', () => {
      closePop();
      openNativeLoomDrawer(null, null);
    });

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    pop.querySelectorAll('[data-bmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.bmode;
        ctx.sendToBackend({ type: 'save_config', patch: { barColorMode: nextMode } });
        if (nextMode === 'char') setTimeout(refreshCharAccent, 60);
      });
    });

    pop.querySelectorAll('[data-bgrad]').forEach(btn => {
      btn.addEventListener('click', () => {
        ctx.sendToBackend({ type: 'save_config', patch: { barColorMode: 'gradient', barGradient: btn.dataset.bgrad } });
      });
    });

    const hexPicker = pop.querySelector('#tdl-hex-picker');
    const hexIn = pop.querySelector('#tdl-hex-in');
    hexPicker?.addEventListener('input', () => {
      if (hexIn) hexIn.value = hexPicker.value;
    });
    hexPicker?.addEventListener('change', () => {
      ctx.sendToBackend({ type: 'save_config', patch: { barColorMode: 'hex', barColor: hexPicker.value } });
    });
    const commitHex = () => {
      const norm = normalizeHex(hexIn?.value);
      if (!norm) return;
      if (hexIn) hexIn.value = norm;
      if (hexPicker) hexPicker.value = norm;
      ctx.sendToBackend({ type: 'save_config', patch: { barColorMode: 'hex', barColor: norm } });
    };
    pop.querySelector('#tdl-hex-apply')?.addEventListener('click', commitHex);
    hexIn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitHex();
      }
    });

    pop.querySelector('#tdl-preset-sel')?.addEventListener('change', async (e) => {
      const presetId = e.target.value;
      try {
        await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'switch_preset' }, { presetId });
      } catch {}
      setTimeout(() => ctx.sendToBackend({
        type: 'get_state',
        chatId: getActiveChatId(),
        activePresetId: presetId,
        connectionId: getActiveConnectionIdHint(),
      }), 260);
    });

    const tempRng = pop.querySelector('#tdl-temp-rng');
    const tempNum = pop.querySelector('#tdl-temp-num');
    tempRng?.addEventListener('input', () => {
      if (tempNum) tempNum.value = Number(tempRng.value).toFixed(2);
    });
    tempRng?.addEventListener('change', () => {
      ctx.sendToBackend({ type: 'update_sampler', params: { temperature: Number(tempRng.value) } });
    });
    const commitTempNum = () => {
      const raw = parseFloat(tempNum?.value);
      if (Number.isNaN(raw)) return;
      const clamped = Math.max(0, Math.min(2, Math.round(raw * 100) / 100));
      if (tempNum) tempNum.value = clamped.toFixed(2);
      if (tempRng) tempRng.value = String(clamped);
      ctx.sendToBackend({ type: 'update_sampler', params: { temperature: clamped } });
    };
    tempNum?.addEventListener('change', commitTempNum);
    tempNum?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitTempNum();
      }
    });

    const bindNumSampler = (sel, key) => {
      pop.querySelector(sel)?.addEventListener('change', (e) => {
        const raw = e.target.value.trim();
        if (raw === '') return;
        const val = Number(raw);
        if (!Number.isNaN(val)) ctx.sendToBackend({ type: 'update_sampler', params: { [key]: val } });
      });
    };

    bindNumSampler('#tdl-maxctx-in', 'max_context');
    bindNumSampler('#tdl-maxtok-in', 'max_tokens');
    bindNumSampler('#tdl-topp-in', 'top_p');
    bindNumSampler('#tdl-minp-in', 'min_p');
    bindNumSampler('#tdl-freq-in', 'frequency_penalty');
    bindNumSampler('#tdl-pres-in', 'presence_penalty');

    pop.querySelector('#tdl-pre-warmer-cb')?.addEventListener('change', (e) => {
      ctx.sendToBackend({ type: 'save_config', patch: { cacheWarmerEnabled: e.target.checked } });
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
        listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:10px;">No preset blocks found.</div>`;
        return;
      }
      listEl.innerHTML = filtered.map(b => {
        const dotColor = b.flag ? (b.flag.severity === 'high' ? '#ef4444' : '#f59e0b') : '';
        return `
          <div class="tdl-row" style="padding:5px 8px;">
            <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
              ${dotColor ? `<span class="tdl-dot" style="background:${dotColor};" title="${esc(b.flag.reason)}"></span>` : ''}
              <span style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(b.name)}</span>
            </div>
            <span style="font-size:10px;color:var(--tdl-muted);flex-shrink:0;">${fmtTok(b.tokens)}</span>
            <label class="tdl-switch">
              <input type="checkbox" class="tdl-blk-cb" data-bid="${esc(b.id)}" ${b.enabled ? 'checked' : ''}>
              <span class="tdl-slider"></span>
            </label>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('.tdl-blk-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          ctx.sendToBackend({ type: 'toggle_block', blockId: cb.dataset.bid, enabled: cb.checked });
        });
      });
    };

    pop.querySelector('#tdl-blk-filter')?.addEventListener('input', e => drawBlocks(e.target.value));
    drawBlocks('');
  }

  // === 3. One-Turn Nudge + Sticky OOC + Folder Templates + Silent Director Anti-Slop ===
  function renderNudgePop(pop) {
    const cfg = state?.config || {};
    const templates = (cfg.nudgeTemplates || []).map(t => ({ ...t, folder: (t.folder || 'General').trim() || 'General' }));
    const folders = [...new Set(templates.map(t => t.folder))].sort((a, b) => a.localeCompare(b));
    const filteredTemplates = tplFolderFilter === '__all__'
      ? templates
      : templates.filter(t => t.folder === tplFolderFilter);

    const chatId = state?.chatId || getActiveChatId() || '__global__';
    const stickyObj = cfg.stickyNudges?.[chatId] || { enabled: false, text: '' };
    const currentNudge = state?.ephemeralNudge || '';

    const strength = cfg.antiSlopStrength || 'strict';
    const bannedWords = Array.isArray(cfg.customBannedWords) ? cfg.customBannedWords : [];
    const strengthDesc =
      strength === 'light'
        ? 'Blocks classic AI clichés (ozone, breath hitched, ghost of a smile, not X but Y).'
        : strength === 'strict'
          ? 'Blocks classic AI clichés plus repetitive body-language tags (growled, purred, predatory, eyes darkened, ministrations).'
          : 'Uses only your custom banned words & advanced prompt below.';

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Director Nudge & Anti-Slop</span>
        <button type="button" class="tdl-btn" id="tdl-nudge-close" style="padding:3px 8px;font-size:10.5px;">✕</button>
      </div>
      <div class="tdl-pop-body">
        <div class="tdl-tabs">
          <button type="button" class="tdl-tab ${nudgeTab === 'nudge' ? 'active' : ''}" data-ntab="nudge">✦ Nudge & Sticky</button>
          <button type="button" class="tdl-tab ${nudgeTab === 'slop' ? 'active' : ''}" data-ntab="slop">🛡 Anti-Slop${cfg.antiSlopEnabled ? ' · ON' : ''}</button>
        </div>

        ${nudgeTab === 'nudge' ? `
          <div class="tdl-tabs" style="padding:2px;">
            <button type="button" class="tdl-tab ${nudgeSubMode === 'one_turn' ? 'active' : ''}" data-nmode="one_turn" style="font-size:11px;padding:4px 6px;">One-Turn (Auto-Clear)</button>
            <button type="button" class="tdl-tab ${nudgeSubMode === 'sticky' ? 'active' : ''}" data-nmode="sticky" style="font-size:11px;padding:4px 6px;">📌 Sticky OOC${stickyObj.enabled ? ' · ON' : ''}</button>
          </div>

          ${nudgeSubMode === 'one_turn' ? `
            <div class="tdl-ta-wrap">
              <textarea class="tdl-textarea" id="tdl-nudge-ta" placeholder="e.g. Slow the scene down, focus on body language... (auto-clears after 1 reply)">${esc(currentNudge)}</textarea>
              <button type="button" class="tdl-expand-btn" id="tdl-nudge-expand" title="Expand fullscreen">${ICONS.expand}</button>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="tdl-btn" id="tdl-nudge-clear">Clear</button>
              <button type="button" class="tdl-btn primary" id="tdl-nudge-apply" style="flex:1;">✦ Apply for Next Turn</button>
            </div>
          ` : `
            <div class="tdl-row">
              <div style="min-width:0;flex:1;">
                <div style="font-size:12px;font-weight:600;">Sticky OOC (This Chat)</div>
                <div style="font-size:10.5px;color:var(--tdl-muted);">Stays active for every reply in this chat until turned off.</div>
              </div>
              <label class="tdl-switch">
                <input type="checkbox" id="tdl-sticky-cb" ${stickyObj.enabled ? 'checked' : ''}>
                <span class="tdl-slider"></span>
              </label>
            </div>
            <div class="tdl-ta-wrap">
              <textarea class="tdl-textarea" id="tdl-sticky-ta" placeholder="Persistent OOC instruction for this whole chat...">${esc(stickyObj.text || '')}</textarea>
              <button type="button" class="tdl-expand-btn" id="tdl-sticky-expand" title="Expand fullscreen">${ICONS.expand}</button>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="tdl-btn" id="tdl-sticky-clear">Clear</button>
              <button type="button" class="tdl-btn primary" id="tdl-sticky-save" style="flex:1;">📌 Save Sticky OOC</button>
            </div>
          `}

          <div class="tdl-acc" id="tdl-tpl-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-tpl-acc">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Saved Templates & Folders</span></span>
              <span class="tdl-count-pill">${templates.length}</span>
            </button>
            <div class="tdl-acc-body">
              <div style="display:flex;gap:5px;align-items:center;">
                <select class="tdl-select" id="tdl-tpl-folder-filter" style="flex:0 0 38%;font-size:11px;padding:6px 7px;">
                  <option value="__all__" ${tplFolderFilter === '__all__' ? 'selected' : ''}>All Folders</option>
                  ${folders.map(f => `<option value="${esc(f)}" ${tplFolderFilter === f ? 'selected' : ''}>📁 ${esc(f)}</option>`).join('')}
                </select>
                <select class="tdl-select" id="tdl-tpl-sel" style="flex:1;font-size:11px;padding:6px 7px;">
                  <option value="">— Load template (${filteredTemplates.length}) —</option>
                  ${filteredTemplates.map(t => `<option value="${esc(t.id)}">[${esc(t.folder)}] ${esc(t.name)}</option>`).join('')}
                </select>
                <button type="button" class="tdl-btn" id="tdl-tpl-del" title="Delete selected template">✕</button>
              </div>
              <div style="display:grid;grid-template-columns:1fr 0.8fr auto;gap:5px;align-items:center;">
                <input type="text" class="tdl-input" id="tdl-tpl-name" placeholder="Template name..." style="font-size:11px;padding:6px 8px;">
                <input type="text" class="tdl-input" id="tdl-tpl-folder-in" placeholder="Folder (General)" value="${tplFolderFilter !== '__all__' ? esc(tplFolderFilter) : ''}" style="font-size:11px;padding:6px 8px;">
                <button type="button" class="tdl-btn" id="tdl-tpl-add" style="padding:6px 8px;">+ Save</button>
              </div>
            </div>
          </div>
        ` : `
          <div class="tdl-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;flex:1;">
                <div style="font-size:12.5px;font-weight:700;">Anti-Slop Shield</div>
                <div style="font-size:10.5px;color:var(--tdl-muted);margin-top:1px;">Stays active across every reply even after one-turn nudges reset.</div>
              </div>
              <label class="tdl-switch">
                <input type="checkbox" id="tdl-slop-cb" ${cfg.antiSlopEnabled ? 'checked' : ''}>
                <span class="tdl-slider"></span>
              </label>
            </div>
            <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tdl-muted);margin-top:4px;">Guardrail Strength</div>
            <div class="tdl-seg-3">
              <button type="button" class="tdl-seg-btn ${strength === 'light' ? 'active' : ''}" data-strength="light">Light</button>
              <button type="button" class="tdl-seg-btn ${strength === 'strict' ? 'active' : ''}" data-strength="strict">Strict</button>
              <button type="button" class="tdl-seg-btn ${strength === 'custom' ? 'active' : ''}" data-strength="custom">Custom Only</button>
            </div>
            <div style="font-size:10.5px;color:var(--tdl-muted);line-height:1.4;">${esc(strengthDesc)}</div>
          </div>

          <div class="tdl-card">
            <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tdl-muted);">Custom Banned Words & Phrases</div>
            <div style="display:flex;gap:5px;">
              <input type="text" class="tdl-input" id="tdl-ban-in" placeholder="e.g. ministrations, predatory grin..." style="flex:1;">
              <button type="button" class="tdl-btn primary" id="tdl-ban-add">Add</button>
            </div>
            <div id="tdl-ban-warn" class="tdl-dup-warn" style="display:none;"></div>
            ${bannedWords.length ? `
              <div class="tdl-chip-wrap" id="tdl-ban-list">
                ${bannedWords.map((w, i) => `
                  <span class="tdl-ban-chip" data-ban-norm="${esc(w.toLowerCase())}">
                    <span>${esc(w)}</span>
                    <button type="button" class="tdl-ban-del" data-bidx="${i}" title="Remove">✕</button>
                  </span>
                `).join('')}
              </div>
            ` : `<div style="font-size:11px;color:var(--tdl-muted);">No custom bans added yet.</div>`}

            <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tdl-muted);margin-top:4px;">Quick Add</div>
            <div class="tdl-chip-wrap">
              ${QUICK_BAN_SUGGESTIONS.map(s => {
                const exists = bannedWords.some(w => w.toLowerCase() === s.toLowerCase());
                return `<button type="button" class="tdl-quick-chip" data-qban="${esc(s)}" ${exists ? 'disabled' : ''}>${exists ? '✓ ' : '+ '}${esc(s)}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="tdl-acc" id="tdl-slop-raw-acc">
            <button type="button" class="tdl-acc-head" data-acc="tdl-slop-raw-acc">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>Edit Base Anti-Slop Prompt</span></span>
            </button>
            <div class="tdl-acc-body">
              <div class="tdl-ta-wrap">
                <textarea class="tdl-textarea" id="tdl-slop-ta" style="min-height:86px;">${esc(cfg.antiSlopPrompt || '')}</textarea>
                <button type="button" class="tdl-expand-btn" id="tdl-slop-expand" title="Expand fullscreen">${ICONS.expand}</button>
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button type="button" class="tdl-btn primary" id="tdl-slop-save">Save Prompt</button>
              </div>
            </div>
          </div>
        `}
      </div>
    `;

    pop.querySelector('#tdl-nudge-close')?.addEventListener('click', closePop);

    pop.querySelectorAll('[data-ntab]').forEach(btn => {
      btn.addEventListener('click', () => {
        nudgeTab = btn.dataset.ntab;
        renderNudgePop(pop);
      });
    });

    pop.querySelectorAll('[data-nmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        nudgeSubMode = btn.dataset.nmode;
        renderNudgePop(pop);
      });
    });

    pop.querySelectorAll('[data-acc]').forEach(btn => {
      btn.addEventListener('click', () => {
        pop.querySelector(`#${btn.dataset.acc}`)?.classList.toggle('open');
      });
    });

    if (nudgeTab === 'nudge') {
      const activeTa = () => pop.querySelector('#tdl-nudge-ta') || pop.querySelector('#tdl-sticky-ta');
      const tplSel = pop.querySelector('#tdl-tpl-sel');
      const tplName = pop.querySelector('#tdl-tpl-name');
      const tplFolderIn = pop.querySelector('#tdl-tpl-folder-in');

      pop.querySelector('#tdl-nudge-expand')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-nudge-ta');
        openExpandModal('One-Turn Director Nudge', ta.value, (val) => { ta.value = val; });
      });

      pop.querySelector('#tdl-sticky-expand')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-sticky-ta');
        openExpandModal('Sticky OOC (Whole Chat)', ta.value, (val) => { ta.value = val; });
      });

      pop.querySelector('#tdl-nudge-apply')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-nudge-ta');
        ctx.sendToBackend({ type: 'set_nudge', text: ta.value.trim() });
        closePop();
      });

      pop.querySelector('#tdl-nudge-clear')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-nudge-ta');
        if (ta) ta.value = '';
        ctx.sendToBackend({ type: 'set_nudge', text: '' });
      });

      const saveStickyPatch = (enabledVal, textVal) => {
        const nextSticky = { ...(cfg.stickyNudges || {}), [chatId]: { enabled: Boolean(enabledVal), text: String(textVal || '') } };
        ctx.sendToBackend({ type: 'save_config', patch: { stickyNudges: nextSticky } });
      };

      pop.querySelector('#tdl-sticky-cb')?.addEventListener('change', (e) => {
        const ta = pop.querySelector('#tdl-sticky-ta');
        saveStickyPatch(e.target.checked, ta ? ta.value : stickyObj.text);
      });

      pop.querySelector('#tdl-sticky-save')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-sticky-ta');
        const cb = pop.querySelector('#tdl-sticky-cb');
        const txt = (ta?.value || '').trim();
        saveStickyPatch(txt ? true : Boolean(cb?.checked), txt);
      });

      pop.querySelector('#tdl-sticky-clear')?.addEventListener('click', () => {
        const ta = pop.querySelector('#tdl-sticky-ta');
        if (ta) ta.value = '';
        saveStickyPatch(false, '');
      });

      pop.querySelector('#tdl-tpl-folder-filter')?.addEventListener('change', (e) => {
        tplFolderFilter = e.target.value;
        renderNudgePop(pop);
        pop.querySelector('#tdl-tpl-acc')?.classList.add('open');
      });

      tplSel?.addEventListener('change', () => {
        const found = templates.find(t => t.id === tplSel.value);
        const ta = activeTa();
        if (found && ta) ta.value = found.text;
      });

      pop.querySelector('#tdl-tpl-add')?.addEventListener('click', () => {
        const name = (tplName?.value || '').trim();
        const folder = (tplFolderIn?.value || '').trim() || 'General';
        const text = (activeTa()?.value || '').trim();
        if (!name || !text) return;
        const next = [...templates, { id: `tpl_${Date.now()}`, name, folder, text }];
        ctx.sendToBackend({ type: 'save_config', patch: { nudgeTemplates: next } });
      });

      pop.querySelector('#tdl-tpl-del')?.addEventListener('click', () => {
        if (!tplSel?.value) return;
        const next = templates.filter(t => t.id !== tplSel.value);
        ctx.sendToBackend({ type: 'save_config', patch: { nudgeTemplates: next } });
      });
    } else {
      pop.querySelector('#tdl-slop-cb')?.addEventListener('change', (e) => {
        ctx.sendToBackend({ type: 'save_config', patch: { antiSlopEnabled: e.target.checked } });
      });

      pop.querySelectorAll('[data-strength]').forEach(btn => {
        btn.addEventListener('click', () => {
          ctx.sendToBackend({ type: 'save_config', patch: { antiSlopStrength: btn.dataset.strength } });
        });
      });

      const warnEl = pop.querySelector('#tdl-ban-warn');
      const showWarn = (msg) => {
        if (!warnEl) return;
        warnEl.textContent = msg;
        warnEl.style.display = 'block';
      };

      const addBannedPhrases = (rawInput) => {
        const incoming = String(rawInput || '')
          .split(',')
          .map(s => s.trim())
          .filter(Boolean);
        if (!incoming.length) return;

        const existingNorm = new Set(bannedWords.map(w => w.toLowerCase()));
        const builtinPool = strength === 'light' ? BUILTIN_LIGHT_BANS : strength === 'strict' ? BUILTIN_STRICT_BANS : [];
        const builtinNorm = new Set(builtinPool.map(w => w.toLowerCase()));

        const added = [];
        const dupes = [];
        const builtinNotes = [];

        for (const phrase of incoming) {
          const norm = phrase.toLowerCase();
          if (existingNorm.has(norm)) {
            dupes.push(phrase);
            const chip = pop.querySelector(`.tdl-ban-chip[data-ban-norm="${CSS.escape(norm)}"]`);
            if (chip) {
              chip.classList.add('flash');
              setTimeout(() => chip.classList.remove('flash'), 1200);
            }
            continue;
          }
          existingNorm.add(norm);
          added.push(phrase);
          if (builtinNorm.has(norm)) builtinNotes.push(phrase);
        }

        if (dupes.length) {
          showWarn(`Already in your banned list: ${dupes.map(d => `"${d}"`).join(', ')}.`);
        } else if (builtinNotes.length) {
          showWarn(`Added — note: ${builtinNotes.map(b => `"${b}"`).join(', ')} is also covered by ${strength} strength.`);
        }

        if (added.length) {
          ctx.sendToBackend({ type: 'save_config', patch: { customBannedWords: [...bannedWords, ...added] } });
        }
      };

      const banIn = pop.querySelector('#tdl-ban-in');
      pop.querySelector('#tdl-ban-add')?.addEventListener('click', () => {
        addBannedPhrases(banIn?.value || '');
        if (banIn) banIn.value = '';
      });
      banIn?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addBannedPhrases(banIn.value);
          banIn.value = '';
        }
      });

      pop.querySelectorAll('.tdl-ban-del').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.bidx, 10);
          const next = bannedWords.filter((_, i) => i !== idx);
          ctx.sendToBackend({ type: 'save_config', patch: { customBannedWords: next } });
        });
      });

      pop.querySelectorAll('.tdl-quick-chip').forEach(btn => {
        btn.addEventListener('click', () => addBannedPhrases(btn.dataset.qban || ''));
      });

      const slopTa = pop.querySelector('#tdl-slop-ta');
      pop.querySelector('#tdl-slop-expand')?.addEventListener('click', () => {
        openExpandModal('Base Anti-Slop Prompt', slopTa.value, (val) => { slopTa.value = val; });
      });
      pop.querySelector('#tdl-slop-save')?.addEventListener('click', () => {
        ctx.sendToBackend({ type: 'save_config', patch: { antiSlopPrompt: slopTa.value } });
      });
    }
  }

  // === 4. Quick Character Switcher (Synced Folders + Favorites Tab + Searchable Chat Folder) ===
  async function openSpecificChat(chatId) {
    closePop();
    try {
      await ctx.host?.surfaces?.invoke?.({ kind: 'route', id: '/chat/:chatId' }, { chatId });
      return;
    } catch {}
    try {
      location.href = `/chat/${encodeURIComponent(chatId)}`;
    } catch {}
  }

  function renderCharsPop(pop) {
    if (viewingCharFolder) {
      const f = viewingCharFolder;
      pop.innerHTML = `
        <div class="tdl-pop-head">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <button type="button" class="tdl-btn" id="tdl-cf-back" style="padding:3px 7px;font-size:10.5px;">← Back</button>
            <span class="tdl-pop-title" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(f.name)} · Chats (${f.chats.length})</span>
          </div>
          <button type="button" class="tdl-btn primary" id="tdl-cf-new" style="padding:3px 8px;font-size:10.5px;">+ New</button>
        </div>
        <div class="tdl-pop-body">
          <input type="text" class="tdl-input" id="tdl-cf-q" placeholder="Search chats in ${esc(f.name)}...">
          <div id="tdl-cf-list" style="display:flex;flex-direction:column;gap:5px;max-height:240px;overflow-y:auto;"></div>
        </div>
      `;

      pop.querySelector('#tdl-cf-back')?.addEventListener('click', () => {
        viewingCharFolder = null;
        renderCharsPop(pop);
      });

      pop.querySelector('#tdl-cf-new')?.addEventListener('click', async () => {
        const cid = f.id;
        closePop();
        await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'character_chat' }, { characterId: cid, mode: 'new' });
      });

      const drawChats = (q = '') => {
        const listEl = pop.querySelector('#tdl-cf-list');
        if (!listEl) return;
        if (f.loading) {
          listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:16px;">Loading chat folder...</div>`;
          return;
        }
        const query = q.trim().toLowerCase();
        const filtered = f.chats.filter(ch =>
          !query ||
          ch.title.toLowerCase().includes(query) ||
          (ch.preview || '').toLowerCase().includes(query)
        );
        if (!filtered.length) {
          listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:16px;">${query ? 'No matching chats.' : `No saved chats for ${esc(f.name)} yet.`}</div>`;
          return;
        }
        listEl.innerHTML = filtered.map(ch => `
          <button type="button" class="tdl-char-card tdl-open-chat-row" data-chatid="${esc(ch.id)}" style="flex-direction:column;align-items:stretch;gap:3px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ch.title)}</span>
              <span style="font-size:10px;color:var(--tdl-muted);flex-shrink:0;">${ch.messageCount ? `${ch.messageCount} msgs` : ''}${ch.updatedAt ? ` · ${fmtShortDate(ch.updatedAt)}` : ''}</span>
            </div>
            ${ch.preview ? `<div style="font-size:10.5px;color:var(--tdl-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(ch.preview)}</div>` : ''}
          </button>
        `).join('');

        listEl.querySelectorAll('.tdl-open-chat-row').forEach(btn => {
          btn.addEventListener('click', () => openSpecificChat(btn.dataset.chatid));
        });
      };

      pop.querySelector('#tdl-cf-q')?.addEventListener('input', e => drawChats(e.target.value));
      drawChats('');
      return;
    }

    const favCount = charactersCache.filter(c => c.isFavorite).length;

    pop.innerHTML = `
      <div class="tdl-pop-head">
        <span class="tdl-pop-title">Quick Character Switcher</span>
        <span class="tdl-count-pill">${charactersCache.length}</span>
      </div>
      <div class="tdl-pop-body">
        <div class="tdl-tabs">
          <button type="button" class="tdl-tab ${charTab === 'all' ? 'active' : ''}" data-ctab="all">All (${charactersCache.length})</button>
          <button type="button" class="tdl-tab ${charTab === 'favs' ? 'active' : ''}" data-ctab="favs">★ Favorites (${favCount})</button>
        </div>
        <input type="text" class="tdl-input" id="tdl-char-q" placeholder="Search characters, folders, or tags...">
        <div id="tdl-char-list" style="display:flex;flex-direction:column;gap:6px;max-height:240px;overflow-y:auto;"></div>
      </div>
    `;

    pop.querySelectorAll('[data-ctab]').forEach(btn => {
      btn.addEventListener('click', () => {
        charTab = btn.dataset.ctab;
        renderCharsPop(pop);
      });
    });

    const cardHtml = (c) => `
      <div class="tdl-char-card" data-cid="${esc(c.id)}">
        <img class="tdl-char-avatar" loading="lazy" decoding="async" src="${esc(c.avatarUrl)}" alt="" onerror="this.style.visibility='hidden'">
        <div style="min-width:0;flex:1;">
          <div style="font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</div>
          <div style="font-size:10.5px;color:var(--tdl-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc((c.tags || []).slice(0, 3).join(' · ') || c.creator || 'Character')}</div>
        </div>
        <button type="button" class="tdl-star-btn ${c.isFavorite ? 'fav' : ''}" data-fav-cid="${esc(c.id)}" title="${c.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}">${c.isFavorite ? '★' : '☆'}</button>
        <button type="button" class="tdl-btn tdl-char-folder" data-cid="${esc(c.id)}" data-cname="${esc(c.name)}" style="padding:5px 7px;" title="Open chat folder">${ICONS.folder}</button>
        <button type="button" class="tdl-btn tdl-char-new" data-cid="${esc(c.id)}" title="Start new chat">+ New</button>
      </div>
    `;

    const bindCardClicks = (container) => {
      container.querySelectorAll('.tdl-star-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const cid = btn.dataset.favCid;
          const target = charactersCache.find(c => c.id === cid);
          if (target) target.isFavorite = !target.isFavorite;
          ctx.sendToBackend({ type: 'toggle_favorite_char', characterId: cid });
          renderCharsPop(pop);
        });
      });

      container.querySelectorAll('.tdl-char-folder').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          viewingCharFolder = {
            id: btn.dataset.cid,
            name: btn.dataset.cname || 'Character',
            loading: true,
            chats: [],
          };
          renderCharsPop(pop);
          ctx.sendToBackend({ type: 'list_char_chats', characterId: btn.dataset.cid });
        });
      });

      container.querySelectorAll('.tdl-char-card').forEach(card => {
        card.addEventListener('click', async (e) => {
          if (e.target.closest('.tdl-char-new') || e.target.closest('.tdl-star-btn') || e.target.closest('.tdl-char-folder')) return;
          closePop();
          await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'character_chat' }, { characterId: card.dataset.cid, mode: 'latest' });
        });
      });

      container.querySelectorAll('.tdl-char-new').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          closePop();
          await ctx.host?.surfaces?.invoke?.({ kind: 'entity_action', id: 'character_chat' }, { characterId: btn.dataset.cid, mode: 'new' });
        });
      });
    };

    const draw = (q = '') => {
      const listEl = pop.querySelector('#tdl-char-list');
      if (!listEl) return;
      if (!charactersCache.length) {
        listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:12px;">Loading characters...</div>`;
        return;
      }

      const query = q.trim().toLowerCase();
      const baseList = charTab === 'favs' ? charactersCache.filter(c => c.isFavorite) : charactersCache;
      const filtered = baseList.filter(c =>
        !query ||
        c.name.toLowerCase().includes(query) ||
        (c.folder || '').toLowerCase().includes(query) ||
        (c.tags || []).some(t => t.toLowerCase().includes(query))
      );

      if (!filtered.length) {
        listEl.innerHTML = `<div style="font-size:11.5px;color:var(--tdl-muted);text-align:center;padding:14px;">${charTab === 'favs' ? 'No favorite characters yet. Tap ☆ on any character to star them.' : 'No matching characters.'}</div>`;
        return;
      }

      if (charTab === 'favs') {
        listEl.innerHTML = filtered.map(cardHtml).join('');
        bindCardClicks(listEl);
        return;
      }

      const groups = new Map();
      for (const c of filtered) {
        const f = c.folder || 'Uncategorized';
        if (!groups.has(f)) groups.set(f, []);
        groups.get(f).push(c);
      }

      const folderNames = [...groups.keys()].sort((a, b) => {
        if (a === 'Uncategorized') return 1;
        if (b === 'Uncategorized') return -1;
        return a.localeCompare(b);
      });

      const autoOpen = Boolean(query) || folderNames.length === 1;
      listEl.innerHTML = folderNames.map((fname, idx) => {
        const chars = groups.get(fname).sort((a, b) => a.name.localeCompare(b.name));
        return `
          <div class="tdl-acc ${autoOpen || idx === 0 ? 'open' : ''}" data-facc="${idx}">
            <button type="button" class="tdl-acc-head" data-ftoggle="${idx}" style="padding:7px 9px;">
              <span class="tdl-acc-left"><span class="tdl-caret">▶</span><span>📁 ${esc(fname)}</span></span>
              <span class="tdl-count-pill">${chars.length}</span>
            </button>
            <div class="tdl-acc-body" style="padding:6px;gap:5px;">
              ${chars.map(cardHtml).join('')}
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-ftoggle]').forEach(btn => {
        btn.addEventListener('click', () => {
          listEl.querySelector(`.tdl-acc[data-facc="${btn.dataset.ftoggle}"]`)?.classList.toggle('open');
        });
      });

      bindCardClicks(listEl);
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
      { id: 'warmer_off', label: 'Disable Cache Warmer Button' },
      { id: 'zen', label: cfg.zenMode ? 'Exit Zen Hairline Mode' : 'Enter Zen Hairline Mode' },
    ];

    if (ctx.ui?.showContextMenu) {
      ctx.ui.showContextMenu({ position: { x, y }, items }).then((res) => {
        const id = res?.id || res;
        if (id === 'ttl_5') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 5 } });
        else if (id === 'ttl_60') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 60 } });
        else if (id === 'ttl_15') ctx.sendToBackend({ type: 'save_config', patch: { ttlMinutes: 15 } });
        else if (id === 'warmer_off') ctx.sendToBackend({ type: 'save_config', patch: { cacheWarmerEnabled: false } });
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
      ctx.sendToBackend({ type: 'warm_cache', connectionId: getActiveConnectionIdHint() });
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

  // === Auto-Close Markdown (*, **, ***, _, __, ~, ~~, {, {{, [, (, <, ", `) ===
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

    if ((ch === '~' || ch === '_') && prev === ch && next === ch) {
      const left = countRunLeft(val, start, ch);
      const right = countRunRight(val, end, ch);
      if (left < 2 && right >= left) {
        e.preventDefault();
        el.value = val.slice(0, start) + ch + ch + val.slice(end);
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
      if (!isSym || ch === '*' || ch === '~' || ch === '_' || prev !== ch) {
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
    clearTimeout(draftUiTimer);
    draftUiTimer = setTimeout(updateDraftBarOnly, 110);
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => {
      ctx.sendToBackend({ type: 'count_draft', text });
    }, 450);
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
      refreshCharAccent();
      const pop = rootEl?.querySelector('#tdl-pop');
      if (pop && activePop) {
        if (activePop === 'analyzer') renderAnalyzerPop(pop);
        else if (activePop === 'preset') renderPresetPop(pop);
        else if (activePop === 'nudge') renderNudgePop(pop);
      }
    } else if (msg.type === 'block_detail') {
      if (activeInspectorBlockId && msg.blockId === activeInspectorBlockId) {
        const backdrop = document.getElementById(EXPAND_ID);
        const ta = backdrop?.querySelector('#tdl-insp-ta');
        const cb = backdrop?.querySelector('#tdl-insp-enabled');
        if (ta) ta.value = msg.content || '';
        if (cb) cb.checked = Boolean(msg.enabled);
      }
    } else if (msg.type === 'nudge_updated' && state) {
      state.ephemeralNudge = msg.text || '';
      renderRail();
    } else if (msg.type === 'draft_tokens') {
      draftTokens = Number(msg.tokens || 0);
      updateDraftBarOnly();
    } else if (msg.type === 'telemetry_update') {
      if (state) {
        state.telemetry = msg.telemetry || state.telemetry;
        if (msg.lastActivityAt) state.lastActivityAt = msg.lastActivityAt;
      }
      renderRail();
    } else if (msg.type === 'warm_done') {
      if (msg.ok && state && msg.lastActivityAt) {
        state.lastActivityAt = msg.lastActivityAt;
      }
      renderRail();
    } else if (msg.type === 'characters_list') {
      charactersCache = Array.isArray(msg.characters) ? msg.characters : [];
      applyHostMetaToChars();
      const pop = rootEl?.querySelector('#tdl-pop');
      if (pop && activePop === 'chars' && !viewingCharFolder) renderCharsPop(pop);
    } else if (msg.type === 'char_chats_list') {
      if (viewingCharFolder && viewingCharFolder.id === msg.characterId) {
        viewingCharFolder.loading = false;
        viewingCharFolder.chats = Array.isArray(msg.chats) ? msg.chats : [];
        const pop = rootEl?.querySelector('#tdl-pop');
        if (pop && activePop === 'chars') renderCharsPop(pop);
      }
    } else if (msg.type === 'favorite_updated') {
      const target = charactersCache.find(c => c.id === msg.characterId);
      if (target) target.isFavorite = Boolean(msg.isFavorite);
      const pop = rootEl?.querySelector('#tdl-pop');
      if (pop && activePop === 'chars' && !viewingCharFolder) renderCharsPop(pop);
    } else if (msg.type === 'locate_preset_block') {
      locateBlockInPresetDrawer(msg.blockId, msg.blockName);
    }
  });
  if (typeof unsubBackend === 'function') cleanupFns.push(unsubBackend);

  // Frontend telemetry fallback (catches events even if backend worker doesn't receive userId on stream events)
  if (ctx.events?.on) {
    try {
      const u1 = ctx.events.on('GENERATION_STARTED', () => {
        localTelem.startedAt = Date.now();
        localTelem.firstTokenAt = 0;
        localTelem.tokenCount = 0;
      });
      const u2 = ctx.events.on('STREAM_TOKEN_RECEIVED', () => {
        if (!localTelem.startedAt) localTelem.startedAt = Date.now();
        if (!localTelem.firstTokenAt) {
          localTelem.firstTokenAt = Date.now();
          localTelem.ttftMs = Math.max(1, localTelem.firstTokenAt - localTelem.startedAt);
          const telemEl = rootEl?.querySelector('#tdl-telem');
          if (telemEl) telemEl.textContent = `${(localTelem.ttftMs / 1000).toFixed(1)}s`;
        }
        localTelem.tokenCount += 1;
      });
      const u3 = ctx.events.on('GENERATION_ENDED', () => {
        const now = Date.now();
        if (!localTelem.firstTokenAt && localTelem.startedAt) {
          localTelem.ttftMs = Math.max(1, now - localTelem.startedAt);
        }
        const genStart = localTelem.firstTokenAt || localTelem.startedAt || now;
        const sec = Math.max(0.05, (now - genStart) / 1000);
        if (localTelem.tokenCount > 0) {
          localTelem.tps = Math.round((localTelem.tokenCount / sec) * 10) / 10;
        }
        if (state) state.lastActivityAt = now;
        renderRail();
      });
      if (typeof u1 === 'function') cleanupFns.push(u1);
      if (typeof u2 === 'function') cleanupFns.push(u2);
      if (typeof u3 === 'function') cleanupFns.push(u3);
    } catch {}
  }

  // Lightweight route / mount watcher (replaces heavy document.body MutationObserver for mobile performance)
  let lastChatId = getActiveChatId();
  let lastPresetId = getActivePresetIdHint();
  const checkRouteAndMount = () => {
    ensureMounted();
    const currChatId = getActiveChatId();
    const currPresetId = getActivePresetIdHint();
    if (currChatId !== lastChatId) {
      lastChatId = currChatId;
      lastPresetId = currPresetId;
      currentCharAccent = null;
      draftTokens = 0;
      ctx.sendToBackend({
        type: 'chat_changed',
        chatId: currChatId,
        activePresetId: currPresetId,
        connectionId: getActiveConnectionIdHint(),
      });
    } else if (currPresetId && currPresetId !== lastPresetId) {
      lastPresetId = currPresetId;
      ctx.sendToBackend({
        type: 'get_state',
        chatId: currChatId,
        activePresetId: currPresetId,
        connectionId: getActiveConnectionIdHint(),
      });
    }
  };

  window.addEventListener('popstate', checkRouteAndMount);
  cleanupFns.push(() => window.removeEventListener('popstate', checkRouteAndMount));
  mountPollTimer = setInterval(checkRouteAndMount, 1500);
  cleanupFns.push(() => clearInterval(mountPollTimer));

  ttlTimer = setInterval(updateTtlOnly, 1000);
  cleanupFns.push(() => clearInterval(ttlTimer));

  ensureMounted();
  syncHostCharacterFolders();
  ctx.sendToBackend({
    type: 'init',
    chatId: getActiveChatId(),
    activePresetId: getActivePresetIdHint(),
    connectionId: getActiveConnectionIdHint(),
  });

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
