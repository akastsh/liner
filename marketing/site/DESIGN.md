---
name: Liner Public Website
description: A black home page with white marker headings, paper sheets and an orange cassette, and a dark terminal manual for the docs and the changelog.
surfaces:
  home: "src/pages/index.astro, src/styles/home.css (black ground, paper sheets)"
  docs-and-changelog: "src/styles/global.css, src/styles/starlight.css (dark ground)"
colors:
  home:
    ground: "#000000"
    ink: "#d9d8d2"
    ink-heading: "#ffffff"
    ink-soft: "#b8b6ae"
    ink-muted: "#8f8d86"
    ink-faint: "#6b6a65"
    rule: "#ffffff24"
    rule-firm: "#5a5954"
    signal: "#ff4500"
    paper-card: "#fbfaf6"
    sheet-ink: "#0a0a0a"
    sheet-heading: "#2a2925"
    sheet-soft: "#3d3c38"
    sheet-muted: "#5b5a55"
    sheet-command: "#c23400"
    term: "#0f0f0e"
    term-edge: "#2e2d2a"
    term-ink: "#f7f7f2"
    term-soft: "#c3c5cc"
    term-muted: "#8b8c89"
    term-selected: "#30323d"
    term-bar: "#ff5a1f"
    term-live: "#7acb7a"
    shell: "#f44200"
    shell-light: "#ff5512"
    shell-dark: "#dc3800"
    case: "#1b1b1a"
    case-empty: "#0d0d0c"
    ledge: "#1e1d1b"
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

The site has two looks. The home page is a black page: headings written in white marker, text in mono in light greys, sheets of paper that hold the open tape and the cassette's label, one orange cassette, and terminal panels that show the product. The docs and the changelog are still the dark terminal manual they were before December 2026. Each look is described below. Don't mix them on one page.

Arturo approved the home page direction in December 2026, from the Paper file "Site review — Liner editorial direction" (round 8, round 9 for sections 003 and 004, round 10 for the black ground and the orange cassette, round 11 for the cassette's real parts, and round 12 for its colour, highlights and turning reels). Its values in `src/styles/home.css` were read from that file. Until round 10 the page was ivory paper with one black band.

## 1. The home page

### What it is

Five numbered sections and a footer. Each section shows one thing a visitor can check: the folder, the files, a real liner beside ideas for others, the commands that build and keep one, and how to install it.

| No. | Section | What it shows |
| --- | --- | --- |
| 001 | First screen | The headline, the example folder, three commands, the install command, and the navigator's view of the example liner |
| 002 | Inside a liner | The folder as a table: path, when an agent reads it, what it holds |
| 003 | A shelf of liners | Five cassette cases on a ledge, each one liner: the real example, three ideas and a blank. Beside them, when to keep a liner and when a chat is enough |
| 004 | Build a liner. Improve it with use. | The tall cassette: side A is the four steps of the first build, side B the four upkeep commands |
| 005 | Start here | The install command and the install panel |

The validator `scripts/validate-public-surfaces.py` checks these five `data-home-section` keys, in this order.

### Colour

- **The ground** is pitch black (`#000000`). Marker headings on it are pure white. Body text is `#d9d8d2` (14.7:1), the quieter list and its hint `#b8b6ae` (10.3:1), labels and metadata `#8f8d86` (6.3:1). Rules are a faint white hairline (`#ffffff24`); the firm rule over a table is `#5a5954`.
- **A sheet** (`#fbfaf6`) is paper lying on the black ground: the open tape's card and the label of the tall cassette. The coloured spines on the shelf take dark ink the same way. Ink on a sheet is dark: `#0a0a0a` text, `#2a2925` headings, `#3d3c38` notes, `#5b5a55` labels. In `home.css` the sheet resets the same token names (`--ink`, `--ink-heading`, `--rule`, `--command`), so one rule reads on either ground.
- **Orange** is the only accent. On black it is `#ff4500` (6.1:1). On a sheet it is the darker `#c23400` (5.3:1), because `#ff4500` on paper fails contrast for text. Orange text marks commands, the install path and the link to the example liner. The one orange object is the tall cassette's shell.
- **Terminal panels** and the install pill are one step up from the ground (`#0f0f0e`) with a hairline edge, since black on black would not show.
- The four spine colours (yellow, pink, blue, green) belong to the first four tapes on the shelf and appear nowhere else. They tell the tapes apart; they carry no other meaning. The fifth tape, the blank, is an empty dark case (`#0d0d0c`).

The faint grey `#6b6a65` is about 3.7:1 on black. It is only for the tree's branch lines, which are drawing and not text. Don't set text in it: use the muted `#8f8d86`.

### Type

- **Permanent Marker** for headings only: the display line (52px on a phone to 96px at 1440), section titles (40px to 64px), side titles and the "first / second / if needed" marks in the tree. One weight. Never for a paragraph, a label or a command.
- **JetBrains Mono** for everything else: 14px body, 13px notes, 12px terminal text, 11px labels. The font file carries weights 400 to 600.
- Labels are 11px mono capitals with 0.08em tracking. They are the only capitals on the page.
- No ligatures in mono text (`font-variant-ligatures: none`), so commands read as typed.

Sizes are tokens at the top of `home.css` (`--text-*`). Fluid sizes use `cqw`, the width of `.home`, so they follow the page and not the scrollbar.

### Layout

- A 1360px column with a gutter of 40px (20px under 700px). `--gutter` grows on wide screens so the column stays centred.
- Terminal panels run off the right edge of the page. Their text stops 12px short of the gutter.
- Sections are separated by a hairline, never by a card.
- The section number sits top right of each section.
- The structure changes at two widths: 900px (the shelf stands upright; lists sit side by side) and 1100px (side columns, the terminal panels beside the text, the tree as a real table). `.wide-only` and `.narrow-only` switch at 1100px.
- Corners are square. The exceptions are drawings of real objects: the install pill (6px), and the tall cassette's shell and label.

### Components

**Install pill.** A dark pill with a hairline edge, `$ npx linersh`, a hand-drawn underline, and a fixed-width Copy button. It appears in 001 and 005 and uses the shared copy script (`src/scripts/copy-command.ts`, hooks `data-copy-button`, `data-command`).

**Terminal panel.** A dark panel with a hairline edge that reproduces what the navigator prints: the breadcrumb, `* live` or the line count, the rows, the key hints. Every string in it must match `packages/go-tui/internal/navigator/view.go`. A panel is a picture of the product, so it never holds marketing copy.

**Tree table (002).** A real `<table>`. On a phone each row is a block with the description under the path, and the five less important rows fold behind "Show all" (`src/scripts/tree-fold.ts`). Without scripts every row shows.

**The shelf (003).** Five cassette cases stand on a ledge and choose between five cards, and each tape is one liner. A case is dark plastic with a lit rim around the coloured spine of the card inside. It is an ARIA tab list: arrow keys move focus along the spines as they stand, Home and End jump to the ends, Enter or Space opens the focused tape. Opening a tape moves its spine to the first place and the others close up in numbered order. `src/scripts/shelf.ts` runs the move. The cards share one place as tall as the tallest of them, so the shelf keeps its height. Without scripts the five cards stack and the spines are hidden.

The page must show which tape is real. Tape 01 is the example liner: a printed black label with its folder name, its dates, its real counts and a link to its folder. Tapes 02 to 04 are ideas nobody has built: a title written in marker on the coloured spine, the words "an idea, not built", a dashed rule under the title, no counts, and the command that would start it. Tape 05 is the visitor's: an empty dark case with a dashed box that reads "your job". Don't give an idea tape a count, a date or a link.

**The lists (003).** "Keep a liner when" and "A chat is enough when" stand beside the shelf from 1340px and under it below that. The second list is set in the quieter grey.

**The tall cassette (004).** One cassette standing upright: an orange shell, an off-white label that holds the whole section, a window between the two sides, and the raised block at the bottom edge. It is the only cassette drawn whole, and it is drawn to look real (round 11): one lamp, upper left, lights every part, so raised things are lit on the top and left and sunk things on the bottom and right. The shell is Liner's orange, `#ff4500`, moulded: it runs from `#ff5512` at the lit upper left to `#dc3800` at the lower right, one hue throughout, so beside the brand dot it reads as the same orange. It is satin plastic with a fine moulded grain (finish C of three; matte read as a print, gloss as a toy). Its highlights are kept low (round 12): the lit rims, the wash on the face, the bright lines on the seams and tabs and the glare on the window are a little light on orange plastic, never a pale peach. Its top edge shows the shell's thickness, the seam and two write-protect tabs. Four steel screws sit in sunk wells. The label lies in a recess with a border printed a little way in. The window is clear plastic over both reels and their packs of tape, the left pack fuller; no tape runs across it, as on a real cassette, and the tape shows in the three openings of the bottom block, with the felt pad on its spring in the middle one. The tape plays (see Motion): the hubs turn, and the packs with the faint arcs where they were wound a little unevenly, while the light on them stays where the lamp puts it. Only the shell's height is stretched: every part keeps the size it has on a real tape of the same width. Below 700px the blurred shadows and glints on the shell and its screws are left out, and the bottom block is a plainer drawing with no grain; the window keeps its soft shadows. The label has two sides. Side A is the four steps of the first build, each with its command, what it writes and what you set or approve. Side B is the four upkeep commands. From 1100px each side is four columns whose rows line up (CSS subgrid); below that the tracks stack, two abreast from 700px.

### Motion

Two things move: the shelf, and the reels of the tall cassette.

- A shut spine lifts 12px on hover or keyboard focus (150ms).
- Opening a tape slides the spines to their new places and settles the card (280ms each, `cubic-bezier(0.2, 0, 0, 1)`).
- Under `prefers-reduced-motion: reduce` nothing travels: the card crossfades in 200ms.
- The tall cassette's reels turn as a tape playing: both counter-clockwise, at one tape speed, so the full pack on the left takes 10.5s a turn and the thin pack on the right, 104/168 of its radius, 6.5s. The timing is linear and never stops between turns. Only what really turns moves (each hub with its teeth, and each pack with its marks); the sheen, the glare, the frame and the scale stay still. It is a CSS rotation on the SVG groups (`.cassette-turn`), centred on the hubs. The reels turn only while the window is on screen (`src/scripts/cassette-reels.ts`), stand still without scripts, and never turn under `prefers-reduced-motion: reduce`.

Nothing else animates on scroll or on load.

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

- Don't put marker type or the home page's sheets and cassette on the docs or the changelog, or Inter and the dark workspace on the home page, without Arturo's decision to move that page across.
- Don't add gradients, glass panels, glows, decorative orbs or AI sparkle graphics. The one exception is the light on a drawn object: the tall cassette (its shell, grain, screws, window and bottom block) and the cases on the shelf.
- Don't use the spine colours, or any colour beyond orange, as an accent.
- Don't add rounded cards, nested cards or drop shadows.
- Don't call Liner a framework. It is an open-source toolkit.
- Don't use em dashes or "not this, but this" framing in marketing copy.
- Don't document navigator keys, CLI commands or the tape format from memory. Check the source first.
