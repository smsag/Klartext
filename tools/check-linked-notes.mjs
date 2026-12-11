// The linked-notes panels (Backlinks, Outgoing links) read as one list of
// notes, like the file explorer.
//
// Obsidian sets the note names at 500, boxes every excerpt as a card, marks
// the quoted link with a yellow ground and puts a link icon on every row. Each
// of those pulls the eye into the sidebar; this holds the theme's answer:
// one weight, no card, no highlight ground, no link icons, typed fold marks,
// and a faint row for a link that leads nowhere yet. Schreibstube's
// Recommended, in the sidebar, takes the same look.
//
// Static, so it runs without Obsidian:
//     node tools/check-linked-notes.mjs
// tools/guards.mjs runs it with every other guard.
import { declarations as parse, readStylesheet, report, rules } from "./lib/stylesheet.mjs";

const all = rules(readStylesheet());
const declarations = (selector) =>
  all.filter(({ arms }) => arms.includes(selector)).flatMap(({ body }) => parse(body).map((d) => [d.prop, d.value]));
const has = (selector, prop, test) => declarations(selector).some(([p, v]) => p === prop && test(v));

const PANES = ":is(.backlink-pane, .outgoing-link-pane)";
const failures = [];

const row = `${PANES} :is(.search-result-file-title, .outgoing-link-item)`;
if (!has(row, "font-weight", (v) => v === "400")) failures.push("a note's name in the panel is not 400: it would outweigh the note");
if (!has(`${row} .tree-item-inner`, "font-weight", (v) => v === "400")) failures.push("the name's inner text keeps Obsidian's weight");
if (!has(".backlink-pane .search-result-file-matches", "box-shadow", (v) => v === "none")) failures.push("an excerpt is still drawn as a card");
if (!has(".backlink-pane .search-result-file-matched-text", "background", (v) => v === "none")) failures.push("the quoted link keeps a highlight ground");
if (!has(".outgoing-link-pane .outgoing-link-item > .tree-item-icon", "display", (v) => v === "none")) failures.push("the outgoing rows keep their link icons");
if (!has(".outgoing-link-pane .outgoing-link-item:has(.lucide-file-plus)", "color", (v) => v.includes("--text-faint"))) failures.push("an unresolved link is not faint");
if (!has(`${PANES} .collapse-icon::before`, "content", (v) => v === '"\\2212"')) failures.push("the panels do not fold with the typed − mark");
if (!has(`${PANES} .collapse-icon.is-collapsed::before`, "content", (v) => v === '"+"')) failures.push("the panels do not fold with the typed + mark");

// Schreibstube's Recommended joins the list in the sidebar only; under the
// note it is Schreibstube's own design, and the theme leaves it alone.
const SB = "body .schreibstube-related-notes";
if (!has(`${SB} .schreibstube-related-card-title`, "text-decoration", (v) => v === "none")) failures.push("Recommended's names are still drawn as underlined links");
if (all.some(({ arms, body }) => arms.some((a) => a.includes(".schreibstube-related-glyph")) && /(display|visibility)\s*:/.test(body))) failures.push("Recommended's file glyphs are hidden: they tell a PDF or a picture from a note at a glance");
if (all.some(({ arms }) => arms.some((a) => a.includes(".schreibstube-recommended-footer")))) failures.push("a rule reaches Recommended under the note, which is Schreibstube's own design");

report("the linked-notes panels lost their list look", failures, "linked notes: one weight, no cards, no highlight ground, typed fold marks; Recommended joins them in the sidebar only.");
