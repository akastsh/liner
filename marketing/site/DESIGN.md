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

Arturo approved the home page direction in December 2026, from the Paper file "Site review — Liner editorial direction" (round 8, and round 9 for sections 003 and 004). Its values in `src/styles/home.css` were read from that file.

## 1. The home page

### What it is

Five numbered sections and a footer. Each section shows one thing a visitor can check: the folder, the files, a real liner beside ideas for others, the commands that build and keep one, and how to install it.

| No. | Section | What it shows |
| --- | --- | --- |
| 001 | First screen | The headline, the example folder, three commands, the install command, and the navigator's view of the example liner |
| 002 | Inside a liner | The folder as a table: path, when an agent reads it, what it holds |
| 003 | A shelf of liners | Five cassette spines on a black band, each one liner: the real example, three ideas and a blank. Beside them, when to keep a liner and when a chat is enough |
| 004 | Build a liner. Improve it with use. | The tall cassette: side A is the four steps of the first build, side B the four upkeep commands |
| 005 | Start here | The install command and the install panel |

The validator `scripts/validate-public-surfaces.py` checks these five `data-home-section` keys, in this order.

### Colour

- **Paper** (`#f4f3ed`) is the page. **Card** (`#fbfaf6`) is a sheet lying on it: the open tape's card, the stickers on the idea tapes, and the label of the tall cassette.
- **Ink** (`#0a0a0a`) is text and the firm rules. Headings use the slightly softer `#2a2925`, body notes `#3d3c38`, labels and metadata `#5b5a55`.
- **Orange** is the only accent. On dark surfaces it is `#ff4500`. On paper it is the darker `#c23400`, because `#ff4500` on paper fails contrast for text. Orange marks commands, the install path and the link to the example liner. Nothing else.
- **Black band** (`#000000`) appears once, behind the shelf. **Terminal black** (`#050505`) is the two panels and the install pill. The tall cassette's shell is ink (`#0a0a0a`) and its label is card white.
- The four spine colours (yellow, pink, blue, green) belong to the first four tapes on the shelf and appear nowhere else. They tell the tapes apart; they carry no other meaning. The fifth tape, the blank, is the dark shell `#2f2e2b`.

The faint grey `#8a8880` is about 3.2:1 on paper. It is only for the tree's branch lines, which are drawing and not text. Don't set text in it: use the muted `#5b5a55`.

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
- The structure changes at two widths: 900px (the shelf stands upright; lists sit side by side) and 1100px (side columns, the terminal panels beside the text, the tree as a real table). `.wide-only` and `.narrow-only` switch at 1100px.
- Corners are square. The exceptions are drawings of real objects: the install pill (6px), and the tall cassette's shell and label.

### Components

**Install pill.** A black pill with `$ npx linersh`, a hand-drawn underline, and a fixed-width Copy button. It appears in 001 and 005 and uses the shared copy script (`src/scripts/copy-command.ts`, hooks `data-copy-button`, `data-command`).

**Terminal panel.** A black panel that reproduces what the navigator prints: the breadcrumb, `* live` or the line count, the rows, the key hints. Every string in it must match `packages/go-tui/internal/navigator/view.go`. A panel is a picture of the product, so it never holds marketing copy.

**Tree table (002).** A real `<table>`. On a phone each row is a block with the description under the path, and the five less important rows fold behind "Show all" (`src/scripts/tree-fold.ts`). Without scripts every row shows.

**The shelf (003).** Five cassette spines choose between five cards, and each tape is one liner. It is an ARIA tab list: arrow keys move focus along the spines as they stand, Home and End jump to the ends, Enter or Space opens the focused tape. Opening a tape moves its spine to the first place and the others close up in numbered order. `src/scripts/shelf.ts` runs the move. The cards share one place as tall as the tallest of them, so the shelf keeps its height. Without scripts the five cards stack and the spines are hidden.

The page must show which tape is real. Tape 01 is the example liner: a printed black label with its folder name, its dates, its real counts and a link to its folder. Tapes 02 to 04 are ideas nobody has built: a white sticker written in marker, the words "an idea, not built", a dashed rule under the title, no counts, and the command that would start it. Tape 05 is the visitor's: a dark shell with an empty dashed sticker. Don't give an idea tape a count, a date or a link.

**The lists (003).** "Keep a liner when" and "A chat is enough when" stand beside the shelf from 1340px and under it below that. The second list is set in the band's muted grey.

**The tall cassette (004).** One cassette standing upright: an ink shell, a card-white label that holds the whole section, and the tape window below. It is the only cassette drawn whole. The label has two sides. Side A is the four steps of the first build, each with its command, what it writes and what you set or approve. Side B is the four upkeep commands. From 1100px each side is four columns whose rows line up (CSS subgrid); below that the tracks stack, two abreast from 700px.

### Motion

Only the shelf moves.

- A shut spine lifts 12px on hover or keyboard focus (150ms).
- Opening a tape slides the spines to their new places and settles the card (280ms each, `cubic-bezier(0.2, 0, 0, 1)`).
- Under `prefers-reduced-motion: reduce` nothing travels: the card crossfades in 200ms.

Nothing animates on scroll or on load.

### Copy

- Every command, file name, key hint and number on the page is checked against the code and the example liner (`docs/examples/designing-for-ai-uncertainty/`) before it ships. Don't write them from memory.
- Text inside a terminal panel, and the job on the real tape's card, is quoted from the product or from the example's files. Don't edit it for style.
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
