# Sans body

Style Settings → Body Font → Sans points `--font-text-theme` at `--klartext-heading-font` (Fira Sans). The marks don't follow it: they read `--klartext-cell-font`, which is always JetBrains Mono.

## Why the marks keep their own face

Every mark is laid out on one character cell of JetBrains Mono, `--klartext-cell` = 0.6em, its advance (600 of 1000 units). Fira Sans has no fixed cell: its space is 265 units, `1` is 433 and `0` is 558. With the marks in the body face these would move:

- **The Live Preview marker token.** `- `, `1. ` and `> ` keep their source characters. Klartext Marks blanks some of them and gives them advances of 0 or 600 (`fonts/make-marks.py`). Every other character in the token falls through the stack to the next face. That next face is now `--klartext-cell-font`, not the body.
- **The quote's space after `>`.** `padding-inline-start: calc(var(--klartext-col) - 0.6em)` subtracts a monospace space.
- **Hidden heading hashes.** `letter-spacing: -1ch` zeroes each `#` only where `1ch` is the glyph advance.
- **Spaces in a list indent.** `word-spacing` on `.cm-hmd-list-indent` sizes a space from `--klartext-cell`.
- **The heading badge `#ₙ`, the dash, Reading view's numbers and the `<details>` mark.** They are drawn by the theme and sized against the column.

## Two metrics follow the body

Two things stay in the body face, so the theme restates their metrics when the body changes (`--klartext-space-advance`, `--klartext-cap-height`, set in FONTS):

- **The space before a task's text.** Live Preview turns `[ ]` into a checkbox widget. The space after it opens the text span (`<span class="cm-list-1"> Ask at…</span>`), so its width is the body face's: 0.6em in JetBrains Mono, 0.265em in Fira Sans. The checkbox label is the column less that space, and its end padding adds back what a narrow space leaves of a cell. That keeps the box one cell short of the text, like every other mark. Without the width, a sans body put task text 6px left of list text at a 16px body. Without the padding, the box moved 5.4px toward the text.
- **The cap height a task box centres on.** 0.73em in JetBrains Mono, 0.689em in Fira Sans.

Obsidian measures the hanging indent of a list line from the caret position after the marker token. A token in the cell face therefore puts the indent on the same edge in both bodies.

## What follows the body

The editor and Reading view (`.cm-content`, `.markdown-preview-view`), the note title when Note Title Font is "Body face", callout content and search-match excerpts.

## Size

Neither face is scaled. At the same size, Fira Sans has an x-height of 527 against JetBrains Mono's 550 (4% lower), so the sans body reads very slightly smaller. Appearance → Font size covers the difference.

## Italic

Fira Sans Italic 400 and 700, latin and latin-ext, are embedded from `@fontsource/fira-sans` 5.3.1. Their version (4.203), metrics and glyph coverage match the upright files already in `fonts/`. CSS font matching handles the weights without a face of their own: a 500 italic resolves to 400, and a 600 italic (Obsidian's bold) resolves to 700.

## Measured

Obsidian 1.15.1 (Linux), 16px body, Live Preview and Reading view, mono and sans: the x where text starts was identical in all four for paragraphs (587.6px), list items, numbered items, tasks open and done, and quotes (606.8px), and nested items (626px). A task box spans 584.4–597.2px in all four.

## Not yet measured

- Phone and tablet classes, and dark mode measured rather than looked at.
- Tables. `--table-column-min-width: 11ch` reads the body's `ch`, which is narrower in Fira Sans, so the minimum column narrows too.
