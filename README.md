<div align="center">

# MD Helper

**Free, local-first Markdown editor, reader, and exporter right in your browser.**

[![Launch App](https://img.shields.io/badge/Launch-mdhelper.github.io-0969DA?style=flat-square&logo=markdown&logoColor=white)](https://mdhelper.github.io/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline%20Ready-2EA44F?style=flat-square&logo=pwa&logoColor=white)](https://mdhelper.github.io/)
[![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local-1F2328?style=flat-square)](https://mdhelper.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2EA44F?style=flat-square)](LICENSE)

</div>

---

Try it live at **[mdhelper.github.io](https://mdhelper.github.io/)** — zero installation, zero account required, and installable as an offline **Progressive Web App (PWA)**.

## Features

- **Four Editing Modes (`Alt+1/2/3/4`)**:
  - **Edit**, **Split**, **Preview**, and **Pro (WYSIWYG)** — edit rendered content directly with a formatting toolbar, interactive table grid picker, row/column controls, media/link popovers, inline callout/math/Mermaid editing, clipboard image paste optimization, and an interactive canvas image editor (crop, rotate, flip, resize) while storing clean Markdown.
- **Smart Paste & Clean Markdown Tables**:
  - Paste tables from **Excel, Google Sheets, Word, Notion, or web pages** directly into Pro mode — noisy presentation styles are stripped automatically so regular tables become **clean GFM Markdown pipe tables** (preserving alignment, bold/italic/code/links, and line breaks), while tables with merged cells (`colspan`/`rowspan`) gracefully stay as sanitized HTML.
  - Select text and paste a URL to turn it into a Markdown link automatically.
- **Rich Markdown Extensions**:
  - GitHub Flavored Markdown (GFM) & clickable task checkboxes,
  - **GitHub Alerts** (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`),
  - **KaTeX** LaTeX math (`$inline$` and `$$block$$`),
  - **Mermaid** diagrams (rendered inline, zoomable in a lightbox, openable in a new tab, editable in Pro mode, and converted to images when exporting to Word or copying),
  - Syntax highlighting (`highlight.js`).
- **Nested Folders, Folder Import & Direct Local Folder Sync**:
  - Organize documents into **unlimited nested folders** with drag-and-drop for both documents and folders, subtree counts, collapsible tree view, and automatic parent promotion with **Undo** on delete.
  - Choose how you open local content from the **Open** menu: open individual files (`Ctrl+O`), **Import folder…** (copy `.md`/`.txt` files and nested subfolders into the browser workspace — also supported via drag-and-drop), or **Open local folder…** (File System Access API on Chrome/Edge/Brave to read, edit, create, rename, move, and save `.md` files straight back to disk, with one-click reopen).
  - Pin documents, sort by date/title/length, create from **Templates**, navigate via live **Outline (TOC)**, run accent-insensitive **Global Search** (`/` or `Ctrl+Shift+F`), **Find & Replace** (`Ctrl+F` / `Ctrl+H`), and restore deleted docs from **Trash**.
- **Flexible Export & Backup**:
  - Export to **Markdown (`.md`)**, **HTML**, **Word (`.doc`)**, **PDF**, or bulk **ZIP** (preserving nested folder paths); hover any block or heading in Preview to copy with formatting; back up and restore your full workspace as **JSON**.
- **Privacy-First & Offline Desktop PWA**:
  - 100% client-side — documents are stored locally in IndexedDB (with `localStorage` fallback) or directly in your chosen local folder on disk, and are never uploaded to any server.
  - Installable as an offline **Desktop PWA** with `.md` file handler integration, Light / Dark / System theme, and built-in English & Vietnamese UI toggle.

## Run Locally

No build step or dependencies required. Clone the repository and serve it with any static HTTP server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Core parsing (`marked`) and base styles live in `lib/`; syntax highlighting, KaTeX, and Mermaid load on demand from CDN when used.

## Data Storage Note

- **Browser workspace (default)**: Documents are stored locally in this browser (IndexedDB) and do not sync automatically across browsers or devices. Use **Back up all documents** (JSON) or **Export all as Markdown (.zip)** to keep a safe backup.
- **Local folder mode (`Open local folder…`)**: Edits save directly to your chosen folder on disk (Chrome, Edge, Brave, Opera on desktop) without overwriting your browser workspace.

## License

Released under the [MIT License](LICENSE).
