<div align="center">

# ✦ TypeDeck Lumi

**A lightweight, theme-aware glassmorphic composer rail for Lumiverse (Spindle) — featuring live context & cache diagnostics, duplicate prompt detection, director nudges + anti-slop shield, quick preset controls, character switcher, and RP auto-close markdown.**

![Platform](https://img.shields.io/badge/Lumiverse-Spindle%20Extension-111418?style=flat-square)
![Author](https://img.shields.io/badge/Author-decayintime-111418?style=flat-square)

</div>

---

## ◈ Features

* **Full-Width Glass Composer Rail & Zen Mode:**
  * Sits flush above the chat composer and adapts to your active Lumiverse theme automatically.
  * **Zen / Hairline Mode:** Tap `▾` (or double-tap the context bar) to collapse the rail into a sleek 5px glowing hairline above the composer.
  * **Customizable Progress Bar Style:** Sync to your **Theme**, auto-extract an accent from your active **Character's avatar**, pick from **8 Gradient templates** (*Aurora, Sunset, Crimson Ember, Cyber Ice, Obsidian Gold, Sakura Mist, Toxic Emerald, Abyssal Violet*), or enter any custom **Hex** color.
* **Live Draft Token Preview & Turn Telemetry:**
  * Shows real-time spent vs. max context synced to your active preset, plus a translucent `+draft` token preview as you type.
  * Displays **TTFT** (`1.2s`), generation speed (`48 t/s`), and live `Cache XX%` stability right on the dock.
* **Context & Cache Analyzer (Tap the Progress Bar):**
  * **Context Breakdown:** Stacked bar and itemized token/percentage breakdown for Preset Blocks, Card / Persona / World Info, Chat History, and Free Space.
  * **Prefix Cache Diagnostics:** Measures prefix stability %, pinpoints the first broken block with Before/After diffs, and gives **How to Fix** advice.
  * **Similar / Duplicate Prompt Detector:** Scans enabled preset blocks (≥45% overlap) and flags redundant instructions.
  * **Instant Prompt Inspector:** Tap any sent block, breakpoint, or duplicate to inspect it fullscreen—with inline editing and toggling for matched Loom preset blocks.
* **Toggleable Cache Warmer + Provider TTL Menu:**
  * Optional 1-token warm ping with live TTL countdown (right-click or long-press for **5m / 15m / 1h** TTL or Zen Mode).
  * Can be toggled **OFF** anytime if you use a daily-request-limited provider.
* **Director Nudge, Sticky OOC & Anti-Slop Shield (`✦ Nudge`):**
  * **One-Turn Nudge:** Injects a late-prompt director note for a single turn, then auto-clears without polluting your chat log or busting your top cache.
  * **Per-Chat Sticky OOC:** Persistent OOC instruction scoped per chat until you turn it off.
  * **Folder-Organized Templates & Fullscreen Expand (`⤢`):** Save and filter reusable OOC templates by folder, with a fullscreen text editor for long notes.
  * **Anti-Slop Shield:** Choose **Light**, **Strict**, or **Custom Only** strength, plus a **Custom Banned Words** list with duplicate detection and Quick Add chips.
* **Quick Preset & Samplers (`🎛`):**
  * Switch active presets, adjust **Temperature** (slider or direct number input), edit **Context Size**, **Max Response**, **Top-P**, **Min-P**, **Freq/Pres Penalties**, toggle **Per-Chat Temp Memory**, and toggle preset blocks live (with warning dots on flagged duplicates/cache-breakers).
* **Quick Character Switcher (`👥`):**
  * Browse characters by folder or **★ Favorites**, tap a card to jump to their latest chat, tap `📁` to open and search their saved chat folder, or tap `+ New` to start fresh.
* **RP Auto-Close Markdown:**
  * Mobile-safe auto-pairing, selection wrapping, skip-over, and empty-pair backspace for `*`, `**`, `***`, `_`, `__`, `~`, `~~`, `"`, `{{`, `[`, `(`, `<`, and `` ` ``.

---

## ◈ Installation (Lumiverse)

1. Open Lumiverse → **Settings → Extensions**.
2. Click **Install from URL** and paste:
   ```text
   https://github.com/decayintime/TypeDeck-Lumi.git
   ```
3. Approve the requested permissions (`interceptor`, `generation`, `presets`, `characters`, `chats`) and enable **TypeDeck Lumi**.

---

## ◈ Repository Layout

```text
TypeDeck-Lumi/
├── spindle.json
├── dist/
│   ├── backend.js
│   └── frontend.js
└── README.md
```

---

<div align="center">
<sub>Made by <a href="https://github.com/decayintime">decayintime</a>.</sub>
</div>
