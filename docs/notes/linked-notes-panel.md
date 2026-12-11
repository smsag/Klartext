# Linked notes panel

The linked notes in the right sidebar are Obsidian's own Backlinks and Outgoing links panels. Obsidian already has the data, so the theme only decides how they look. Whether they open and stay pinned is furniture, and belongs to the Klartext plugin. A plugin that adds its own list there (Schreibstube's Recommended, say) gets this look if it uses the same tree classes.

## The look

- Group labels ("Linked mentions", "Links", "Unlinked mentions") are small and faint, at 500 weight; their counts are faint tabular figures.
- A note's name is 400 weight at the small interface size, on a 28px row, like a file explorer row.
- Outgoing rows lose their link icon. A row is a link by being in the panel.
- An unresolved link is faint. Obsidian marks one only by its icon (`lucide-file-plus`), so the rule keys on that icon. If Obsidian changes the icon, the row stops being faint and nothing else breaks.
- An excerpt is not a card. It is set in the interface face, muted, starting under the note's name (24px, the title's own start padding). The link it quotes is in the text colour, with no yellow ground.
- The folds are typed − and +, as in the file explorer.

- A row's second line (a folder) is muted rather than faint: it is information, and faint is near 3:1.

## Schreibstube's Recommended

When Schreibstube shows Recommended in the sidebar, the theme gives it the same look:

- The interface face rather than the note's.
- Its heading (the note's name) becomes a faint label with no rule under it.
- Names are plain, not underlined links. A row takes a hover ground.
- The file glyphs stay. Unlike a link in Outgoing links, a recommendation can be a PDF, a picture or a conversation, and the glyph tells which at a glance.
- The relevance bars lose the accent: the count of lit bars still gives the level, and so does their label.
- Edges: the label 8px in, the names on the rows' edge (`--schreibstube-related-rank: 25px`), the bars under the counts.

`body` raises each rule above Schreibstube's own, whatever order the stylesheets load in. Under the note (`.schreibstube-recommended-footer`) nothing changes: there it continues the note, and that design is Schreibstube's.

`tools/check-linked-notes.mjs` guards this.

## Measured

Obsidian 1.15.1, desktop, light and dark, monospace and sans body: the excerpt's first letter sits under the name's first letter, and the rows of both panels share that edge. Schreibstube's Recommended: its label, names and bars land within 1px of the panels' (measured against Schreibstube's main branch of 2026-12-08). Not measured on a phone, where the right sidebar is a drawer.
