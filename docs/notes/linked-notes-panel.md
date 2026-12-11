# Linked notes panel

The linked notes in the right sidebar are Obsidian's own Backlinks and Outgoing links panels. Obsidian already has the data, so the theme only decides how they look. Whether they open and stay pinned is furniture, and belongs to the Klartext plugin. A plugin that adds its own list there (Schreibstube's Recommended, say) gets this look if it uses the same tree classes.

## The look

- Group labels ("Linked mentions", "Links", "Unlinked mentions") are small and faint, at 500 weight; their counts are faint tabular figures.
- A note's name is 400 weight at the small interface size, on a 28px row, like a file explorer row.
- Outgoing rows lose their link icon. A row is a link by being in the panel.
- An unresolved link is faint. Obsidian marks one only by its icon (`lucide-file-plus`), so the rule keys on that icon. If Obsidian changes the icon, the row stops being faint and nothing else breaks.
- An excerpt is not a card. It is set in the interface face, muted, starting under the note's name (24px, the title's own start padding). The link it quotes is in the text colour, with no yellow ground.
- The folds are typed − and +, as in the file explorer.

`tools/check-linked-notes.mjs` guards this.

## Measured

Obsidian 1.15.1, desktop, light and dark, monospace and sans body: the excerpt's first letter sits under the name's first letter, and the rows of both panels share that edge. Not measured on a phone, where the right sidebar is a drawer.
