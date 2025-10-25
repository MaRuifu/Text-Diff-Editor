[README in 中文](README_ZH.md)

# Text Diff Viewer

A lightweight text diff viewer built with Text Editor. It supports side-by-side diff, swap, trim-whitespace ignore, theme switching, and syntax highlighting.

The current version focuses on diff only; the previous "report" panel has been removed for a cleaner UI.

## Features
- Side-by-side text diff (Text Diff Editor)
- One-click swap (left/right)
- Ignore leading/trailing whitespace
- Themes: Light / Dark / High Contrast
- Languages: PlainText / JSON / JS / TS / CSS / HTML / Markdown

## Quick Start
1) Install
- npm install

2) Dev server
- npm run dev
- Open the printed local URL (default http://localhost:5173)

3) Build and preview
- npm run build
- npm run preview

## Structure
- index.html: page and basic styles
- src/main.js: Text Diff setup and interactions
- package.json: scripts and dependencies (vite)

## Usage
- Paste original text (left) and modified text (right) at the top
- Click "Compare" to update the diff result
- Click "Swap" to exchange left/right
- Change theme/language, toggle ignore-trim-whitespace for better readability

## Troubleshooting
- If Vite overlay shows syntax errors, fix by the given line number; you can disable it via server.hmr.overlay=false in vite.config.js (not included by default).
- Text Web Workers are configured via `?worker` imports and handled by Vite.

## Customize
- Tweak base styles in index.html
- Adjust Diff Editor options in `src/main.js` (e.g., `renderSideBySide`, `ignoreTrimWhitespace`).
