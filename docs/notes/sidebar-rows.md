# Sidebar rows

The file explorer's rows give the sidebar a balanced look in four ways:

- **One label edge.** Folders and files start their names at the same x.
- **One weight.** Every label is 400.
- **A neutral selection.** The active row's ground changes; its text colour and weight don't.
- **A steady rhythm.** Every row is at least 28px tall.

## Geometry left to Obsidian

The rows set only `padding-block`. The inline padding is Obsidian's: `--nav-item-padding`, and for nested rows the inline `margin-inline-start` / `padding-inline-start` that Obsidian writes on each `.tree-item-self`. Obsidian hangs the fold icon into that start padding, so a folder's name and a file's name share one edge at every depth.

The earlier `padding: 5px 6px` replaced the start padding of top-level rows only, because nested rows carry Obsidian's inline values. That put top-level names and nested names on different edges.

## The fold mark

The chevron SVG is hidden. A typed `−` (open) or `+` (shut) takes its place in the cell face, as on a `<details>` block in a note. Two selectors cover the shut state: `.collapse-icon.is-collapsed` and `.nav-folder.is-collapsed > .nav-folder-title`. Only one of them needs to match in a given Obsidian version.

## Not yet measured in Obsidian

The rows are written against Obsidian's tree tokens, not measured. Check these, desktop and phone, light and dark:

- the x of a top-level file name against a top-level folder name, and the same at depth 2
- the row height
- the vertical centre of the fold mark against the label
