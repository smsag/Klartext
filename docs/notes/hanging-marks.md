# Hanging marks

Every top-level block starts its text on the paragraph edge. The marks hang in the margin to its left:

- **Dash and number:** a whole column out (`--klartext-col`). The mark ends one cell before the text, as before.
- **Quote bar and callout rule:** on the marker axis, a column out from where they sat.
- **Task box:** centred on the marker axis, the line the quote bar is drawn on. It is 0.8 body em wide, so it overflows the axis by half its width on each side.
- **Heading:** its first letter starts on the marker axis (`--klartext-heading-hang`), less 0.04 heading em for a capital's side bearing. The `#ₙ` badge (Live Preview only) stays where it was, one cell before the mark column. On a phone it sits in the file margin, a fifth of a body em clear of the mark column.

The note's title and its properties box start on the text edge too, in both modes, on desktop and phone. The box itself moves (as a code block's would), and Obsidian's 4px nudge to the left is taken back, so the box's edge is the text edge.

Only a note's own blocks hang. A list, quote, callout or heading inside a quote, a callout or a list item keeps its column, or it would land on its parent's bar.

## How

- **Live Preview:** list and quote lines take a negative start margin of one column; heading lines take the hang. Obsidian zeroes every line margin with `!important`, so these carry one too. A callout widget (`.cm-callout > .markdown-rendered > .callout`) takes the axis less a column.
- **Reading view:** the top level is `.markdown-preview-sizer > div > …`, so the hang matches only those blocks. Top-level list items lose their column margin; nested items keep it.
- **Task box in Live Preview:** the label starts two cells before the column, behind the hidden `- ` token. The box is placed from that start, so the width of the body face's space cannot move it.

## Measured

Obsidian 1.15.1, a 16px body (14px on the phone class), monospace and sans, both modes:

| | desktop | phone |
|---|---|---|
| Text: paragraph, item, number, task, quote, callout | 587.6 | 40.8 |
| Nested item | 606.8 | 57.6 |
| Quote bar, callout rule | 573.4 | 28.0 |
| Task box centre | 573.9 | 28.5 |
| Heading text box | 572.9 | 27.7 |
| Title, properties box | on the text edge | on the text edge |

A heading's ink is within about 1px of the axis: capitals differ in side bearing (H and D about 1px right, A about 1px left).

## Not yet measured

Hover preview, embeds, canvas, Schreibstube's PDF export, the four-character Marker Column on a phone. A callout nested in a callout sits 5px further in when read than in Live Preview; that difference predates the hang.
