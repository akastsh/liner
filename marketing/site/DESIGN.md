---
name: Liner Public Website
description: A paper home page with marker headings and terminal panels, and a dark terminal manual for the docs and the changelog.
surfaces:
  home: "src/pages/index.astro, src/styles/home.css (paper ground)"
  docs-and-changelog: "src/styles/global.css, src/styles/starlight.css (dark ground)"
colors:
  home:
    paper: "#f4f3ed"
    paper-card: "#fbfaf6"
    paper-tile: "#eceae2"
    ink: "#0a0a0a"
    ink-heading: "#2a2925"
    ink-soft: "#3d3c38"
    ink-muted: "#5b5a55"
    ink-faint: "#8a8880"
    rule: "#0a0a0a33"
    rule-firm: "#0a0a0a55"
    signal: "#ff4500"
    signal-ink: "#c23400"
    band: "#000000"
    band-ink: "#f4f3ed"
    band-muted: "#b8b6ae"
    term: "#050505"
    term-ink: "#f7f7f2"
    term-soft: "#c3c5cc"
    term-muted: "#8b8c89"
    term-selected: "#30323d"
    term-bar: "#ff5a1f"
    term-live: "#7acb7a"
    shell: "#2f2e2b"
    spine-yellow: "#e2b53f"
    spine-pink: "#eba7b8"
    spine-blue: "#8db4d9"
    spine-green: "#9fc29b"
  docs-and-changelog:
    bg-void: "#0a0a0a"
    bg-workspace: "#0f0f0f"
    bg-deep: "#050505"
    text-primary: "#ffffff"
    text-secondary: "#d4d4d8"
    text-muted: "#a1a1aa"
    accent-orange: "#ff4500"
typography:
  marker:
    fontFamily: "Permanent Marker, Marker Felt, ui-rounded, system-ui, sans-serif"
    use: "Home page headings only"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, monospace"
    use: "All home page text; labels, commands and artifacts everywhere"
  sans:
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"
    use: "Docs and changelog text"
---

# Design System: Liner Public Website

The site has two looks. The home page is a light, printed page: ivory paper, headings written in marker, text in mono, one black band, and terminal panels that show the product. The docs and the changelog are still the dark terminal manual they were before December 2026. Each look is described below. Don't mix them on one page.

Arturo approved the home page direction in December 2026, from the Paper file "Site review — Liner editorial direction" (round 8). Its values in `src/styles/home.css` were read from that file.

## 1. The home page

### What it is

Seven numbered sections and a footer. Each section shows one thing a visitor can check: the folder, the files, the steps, a source, the upkeep commands, when to use it, and how to install it.

| No. | Section | What it shows |
| --- | --- | --- |
| 001 | First screen | The headline, the example folder, three commands, the install command, and the navigator's view of the example liner |
| 002 | Inside a liner | The folder as a table: path, when an agent reads it, what it holds |
| 003 | From research to reuse | Four steps as cassette spines on a black band |
| 004 | Follow a point to its source | A paragraph of the synthesis, and the source it cites, open in the navigator's reader |
| 005 | Liners improve with use | The long cassette, side B: four upkeep commands |
| 006 | The right size of work | When to keep a liner, when a chat is enough, three example jobs |
| 007 | Start here | The install command and the install panel |

The validator `scripts/validate-public-surfaces.py` checks these seven `data-home-section` keys, in this order.

### Colour

- **Paper** (`#f4f3ed`) is the page. **Card** (`#fbfaf6`) is a sheet lying on it, such as the excerpt and the open step card. **Tile** (`#eceae2`) is the example rows.
- **Ink** (`#0a0a0a`) is text and the firm rules. Headings use the slightly softer `#2a2925`, body notes `#3d3c38`, labels and metadata `#5b5a55`.
- **Orange** is the only accent. On dark surfaces it is `#ff4500`. On paper it is the darker `#c23400`, because `#ff4500` on paper fails contrast for text. Orange marks commands, the install path, the link in the excerpt and the arrow to its source. Nothing else.
- **Black band** (`#000000`) appears once, behind the steps. **Terminal black** (`#050505`) is the three panels and the cassette label.
- The four spine colours (yellow, pink, blue, green) belong to the four step tapes and appear nowhere else. They tell the tapes apart; they carry no other meaning.

The faint grey `#8a8880` is about 3.2:1 on paper. It is only for the tree's branch lines, which are drawing and not text. Don't set text in it: the excerpt's line numbers were drawn in it and are built in the muted `#5b5a55` instead.

### Type

- **Permanent Marker** for headings only: the display line (52px on a phone to 96px at 1440), section titles (40px to 64px), side titles and the "first / second / if needed" marks in the tree. One weight. Never for a paragraph, a label or a command.
- **JetBrains Mono** for everything else: 14px body, 13px notes, 12px terminal text, 11px labels. The font file carries weights 400 to 600.
- Labels are 11px mono capitals with 0.08em tracking. They are the only capitals on the page.
- No ligatures in mono text (`font-variant-ligatures: none`), so commands read as typed.

Sizes are tokens at the top of `home.css` (`--text-*`). Fluid sizes use `cqw`, the width of `.home`, so they follow the page and not the scrollbar.

### Layout

- A 1360px column with a gutter of 40px (20px under 700px). `--gutter` grows on wide screens so the column stays centred.
- Terminal panels run off the right edge of the page. Their text stops 12px short of the gutter.
- Sections are separated by a hairline or by a change of ground, never by a card.
- The section number sits top right of each section.
- The structure changes at two widths: 820px (the shelf stands upright; lists sit side by side) and 1100px (side columns, the terminal panels beside the text, the tree as a real table). `.wide-only` and `.narrow-only` switch at 1100px.
- Corners are square. The exceptions are drawings of real objects: the install pill (6px), and the cassette shell and its label.

### Components

**Install pill.** A black pill with `$ npx linersh`, a hand-drawn underline, and a fixed-width Copy button. It appears in 001 and 007 and uses the shared copy script (`src/scripts/copy-command.ts`, hooks `data-copy-button`, `data-command`).

**Terminal panel.** A black panel that reproduces what the navigator prints: the breadcrumb, `* live` or the line count, the rows, the key hints. Every string in it must match `packages/go-tui/internal/navigator/view.go`. The source panel in 004 is the reader (`renderReader`) open on source 19 at its first line: the yellow evidence line, the title in bold, then the saved file's lines with `#` and `**` removed, wrapped as the reader wraps them. Nothing is left out or tidied, so the repeated author names stay; on a phone the panel is a shorter window and the note runs on below its edge. A panel is a picture of the product, so it never holds marketing copy.

**Tree table (002).** A real `<table>`. On a phone each row is a block with the description under the path, and the five less important rows fold behind "Show all" (`src/scripts/tree-fold.ts`). Without scripts every row shows.

**The shelf (003).** Four cassette spines choose between four step cards. It is an ARIA tab list: arrow keys move focus along the spines as they stand, Home and End jump to the ends, Enter or Space opens the focused tape. Opening a tape moves its spine to the first place and the others close up in numbered order. `src/scripts/shelf.ts` runs the move. Without scripts the four cards stack and the spines are hidden.

**Excerpt and arrow (004).** A sheet with real lines from the example synthesis, keeping its file's line numbers, and an orange arrow to the terminal panel of the source it cites.

**The long cassette (005).** One cassette lying on its side: a dark shell, a black label with the section inside it, and the tape window below. It is the only cassette drawn whole.

**Example rows (006).** Three rows on tile, each with a black bar at its left edge, offset from each other like tapes on a shelf. The bar is the tape's edge; don't reuse it as a general accent stripe.

### Motion

Only the shelf moves.

- A shut spine lifts 12px on hover or keyboard focus (150ms).
- Opening a tape slides the spines to their new places and settles the card (280ms each, `cubic-bezier(0.2, 0, 0, 1)`).
- Under `prefers-reduced-motion: reduce` nothing travels: the card crossfades in 200ms.

Nothing animates on scroll or on load.

### Copy

- Every command, file name, key hint and number on the page is checked against the code and the example liner (`docs/examples/designing-for-ai-uncertainty/`) before it ships. Don't write them from memory.
- Text inside a terminal panel, the excerpt and the source's curator note is quoted from the product or from the example's files. Don't edit it for style.
- No em dashes and no "not this, but this" framing. See `MARKETING_COPY_BEST_PRACTICES.md`.

## 2. The docs and the changelog

These pages keep the earlier look, "The Curator's Terminal": a dark workspace, hairline grids, Inter for text, JetBrains Mono for labels and artifacts, and orange for action.

### Colour

- **Void Black** (`#0a0a0a`), **Workspace Black** (`#0f0f0f`) and **Terminal Black** (`#050505`) are the grounds, from outer shell to embedded code.
- **Primary White** (`#ffffff`) for headlines, `#d4d4d8` for body text, `#a1a1aa` for secondary text, `#8a8a93` and `#7a7a83` for metadata.
- **Install Orange** (`#ff4500`) for action, active state and the install path. **Compile Gold** (`#ffb800`) for the copied state.
- Hairlines are white at 5%, 10% and 20%.

### Type

- Inter for headings and body: display 300 weight, `clamp(2.5rem, 6vw, 4.75rem)`; body 1rem at 1.7 line height.
- JetBrains Mono for labels (10px capitals, 0.1em tracking), commands, file trees and terminal text.

### Components

- `SiteHeader.astro` is the shared header for the docs, the changelog and the 404 page. Starlight's header is overridden with it.
- `CommandSnippet.astro` for copyable commands and `FileTree.astro` for folder examples.
- Square panels with 1px hairline borders. No resting shadows.

### Docs shell

- Starlight, styled so it doesn't look like default Starlight: the shared header, mono side navigation, orange active states, compact headings.
- Keep `h2` sizes close to mobile scale, the vertical rhythm compact, and the sidebar, content and table-of-contents borders as hairlines.
- Search sits in the top navigation. Prev/next links are small and secondary. No edit-page links.

### Changelog

A reading surface with a narrower measure. Version numbers may be large; status labels such as "current" are small mono metadata. Command snippets stay near body scale.

## 3. Rules for both

**Do**

- Show real artifacts: commands, files, the navigator's output, source notes.
- Keep orange for commands, action and the install path.
- Keep copy buttons a fixed width, before and after "Copied".
- Give every control a visible focus ring and a target of at least 40px.
- Respect `prefers-reduced-motion: reduce` for every animation.
- Check each page at 320px, 390px, 768px, 1180px, 1440px and 1920px for sideways scroll.

**Don't**

- Don't put marker type or the paper ground on the docs or the changelog, or Inter and the dark workspace on the home page, without Arturo's decision to move that page across.
- Don't add gradients, glass panels, glows, decorative orbs or AI sparkle graphics.
- Don't use the spine colours, or any colour beyond orange, as an accent.
- Don't add rounded cards, nested cards or drop shadows.
- Don't call Liner a framework. It is an open-source toolkit.
- Don't use em dashes or "not this, but this" framing in marketing copy.
- Don't document navigator keys, CLI commands or the tape format from memory. Check the source first.
