// The file explorer's rows share one label edge, one weight and a neutral
// selection, and fold with a typed mark.
//
// The active row marks itself by its ground alone: an accent or a heavier
// weight pulls the eye into the sidebar and away from the note. Every label is
// 400, so a folder doesn't outweigh the files in it. The rows set no inline
// padding: Obsidian's own start padding hangs the fold mark in one slot at
// every depth, and a theme value there reached only the top-level rows (see
// docs/notes/sidebar-rows.md). The chevron is replaced by − and +, the marks a
// <details> block takes in the note.
//
// Static, so it runs without Obsidian:
//     node tools/check-sidebar-rows.mjs
// tools/guards.mjs runs it with every other guard.
import { declarations as parse, readStylesheet, report, rules } from "./lib/stylesheet.mjs";

const all = rules(readStylesheet());

/** Every declaration of the rules whose selector list contains `selector`. */
const declarations = (selector) =>
  all.filter(({ arms }) => arms.includes(selector)).flatMap(({ body }) => parse(body).map((d) => [d.prop, d.value]));

const failures = [];

for (const sel of [".nav-file-title", ".nav-folder-title", ".nav-folder-title-content", ".nav-file-title.is-active"]) {
  for (const [prop, value] of declarations(sel)) {
    if (prop === "font-weight" && value !== "400") failures.push(`${sel} sets font-weight ${value}: every label is 400`);
    if (prop === "color" && /accent/.test(value)) failures.push(`${sel} colours its text with ${value}: the selection is the ground alone`);
    if (/^padding(-inline|-left|-right|$)/.test(prop)) failures.push(`${sel} sets ${prop}: the inline padding is Obsidian's, so every depth keeps one label edge`);
  }
}

const active = declarations(".nav-file-title.is-active");
if (!active.some(([p, v]) => p === "background-color" && v.startsWith("var(--background-modifier-active-hover)"))) {
  failures.push("the active row has no ground of its own: with the text unchanged, nothing would mark it");
}

if (!declarations(".nav-folder-title .collapse-icon svg.svg-icon").some(([p, v]) => p === "display" && v === "none")) {
  failures.push("the fold chevron still shows beside the typed mark");
}
const mark = (sel) => declarations(sel).find(([p]) => p === "content")?.[1];
if (mark(".nav-folder-title .collapse-icon::before") !== '"\\2212"') failures.push("an open folder does not take the − mark");
if (mark(".nav-folder-title .collapse-icon.is-collapsed::before") !== '"+"') failures.push("a shut folder does not take the + mark");

report("the sidebar rows lost their edge, weight or marks", failures, "sidebar rows: one label edge, one weight, a neutral selection, typed fold marks.");
