# Sans body

Style Settings → Body Font → Sans points `--font-text-theme` at `--klartext-heading-font` (Fira Sans). The marks don't follow it: they read `--klartext-cell-font`, which is always JetBrains Mono.

## Why the marks keep their own face

Every mark is laid out on one character cell of JetBrains Mono, `--klartext-cell` = 0.6em, its advance (600 of 1000 units). Fira Sans has no fixed cell: its space is 265 units, `1` is 433 and `0` is 558. With the marks in the body face these would move:

- **The Live Preview marker token.** `- `, `1. ` and `> ` keep their source characters. Klartext Marks blanks some of them and gives them advances of 0 or 600 (`fonts/make-marks.py`). Every other character in the token falls through the stack to the next face. That next face is now `--klartext-cell-font`, not the body.
- **The quote's space after `>`.** `padding-inline-start: calc(var(--klartext-col) - 0.6em)` subtracts a monospace space.
- **Hidden heading hashes.** `letter-spacing: -1ch` zeroes each `#` only where `1ch` is the glyph advance.
- **Spaces in a list indent.** `word-spacing` on `.cm-hmd-list-indent` sizes a space from `--klartext-cell`.
- **The heading badge `#ₙ`, the dash, Reading view's numbers and the `<details>` mark.** They are drawn by the theme and sized against the column.

Obsidian measures the hanging indent of a list line from the caret position after the marker token. A token in the cell face therefore puts the indent on the same edge in both bodies.

## What follows the body

The editor and Reading view (`.cm-content`, `.markdown-preview-view`), the note title when Note Title Font is "Body face", callout content and search-match excerpts.

## Size

Neither face is scaled. At the same size, Fira Sans has an x-height of 527 against JetBrains Mono's 550 (4% lower), so the sans body reads very slightly smaller. Appearance → Font size covers the difference.

## Italic

Fira Sans Italic 400 and 700, latin and latin-ext, are embedded from `@fontsource/fira-sans` 5.3.1. Their version (4.203), metrics and glyph coverage match the upright files already in `fonts/`. CSS font matching handles the weights without a face of their own: a 500 italic resolves to 400, and a 600 italic (Obsidian's bold) resolves to 700.

## Not yet measured in Obsidian

- Lists, tasks, quotes and callouts in both bodies: the text edge, the wrap edge and the caret.
- Tables. `--table-column-min-width: 11ch` reads the body's `ch`, which is narrower in Fira Sans, so the minimum column narrows too.
