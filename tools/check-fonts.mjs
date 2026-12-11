// A font the user picks in Obsidian wins over Klartext's, except in the body.
//
// Obsidian builds --font-interface and --font-monospace from three layers: the
// user's choice under Appearance (Interface font, Monospace font), then the
// theme's --font-*-theme, then its own default. Through 2.0 every rule here read
// the -theme layer directly, so Fira Sans and JetBrains Mono painted whatever
// the user had picked; the setting did nothing and said nothing.
//
// The body text is the one deliberate exception. Every list mark, heading
// gutter and quote bar is laid out on one character cell of JetBrains Mono
// (--klartext-cell, 0.6em), so the marks read --klartext-cell-font and the body
// reads --font-text-theme: JetBrains Mono, or Fira Sans under Body Font → Sans.
// Neither follows Appearance → Text font. The README says so.
//
// The headings, the callout and embed titles, and the note title when set to
// the sans face, are the note's type too: Fira Sans, paired with that body, through --klartext-heading-font.
// A font picked under Appearance → Interface font is picked for the sidebars
// and dialogs; it does not restyle every note.
//
// This guard fails if a rule reads --font-interface-theme or
// --font-monospace-theme, if a heading or a title reads anything but
// --klartext-heading-font, if the body stops reading --font-text-theme, or if a
// mark stops reading --klartext-cell-font.
//
// Static, so it runs without Obsidian:
//     node tools/check-fonts.mjs
// tools/guards.mjs runs it with every other guard.
import { lineAt, readStylesheet, report, rules } from "./lib/stylesheet.mjs";

const bare = readStylesheet();
const all = rules(bare);

const failures = [];

for (const m of bare.matchAll(/var\(\s*--font-(interface|monospace)-theme\s*\)/g)) {
  const combined = `--font-${m[1]}`;
  failures.push(`line ${lineAt(bare, m.index)}: reads ${combined}-theme, which skips the user's own ${m[1]} font — read var(${combined})`);
}

// The body face: the editor and reading view both read it, the marks' stack ends in it.
const reads = (selector, value) => all.some(({ arms, body }) => arms.includes(selector) && body.includes(value));
for (const sel of [".cm-content", ".markdown-preview-view"]) {
  if (!reads(sel, "var(--font-text-theme)")) {
    failures.push(`${sel} no longer reads --font-text-theme: the marks are laid out on that face's cell`);
  }
}
// The headings and the sans title: the note's type, paired with the body. An
// interface font chosen for the sidebars must not restyle every note.
for (let n = 1; n <= 6; n++) {
  if (!new RegExp(`--h${n}-font:\\s*var\\(--klartext-heading-font\\)`).test(bare)) {
    failures.push(`--h${n}-font does not read --klartext-heading-font: the interface font would restyle the note's headings`);
  }
}
for (const sel of [".callout-title", ".embed-title"]) {
  if (!reads(sel, "font-family: var(--klartext-heading-font)")) {
    failures.push(`${sel} does not read --klartext-heading-font: a title in the note would follow the interface font`);
  }
}
if (!reads("body.klartext-title-sans", "--inline-title-font: var(--klartext-heading-font)")) {
  failures.push("the sans note title does not read --klartext-heading-font: it would follow the interface font, not the headings below it");
}
for (const { arms, body, line } of all) {
  if (arms.some((a) => /\.cm-header\b|\bh[1-6]\b|inline-title/.test(a)) && /var\(--font-interface\)/.test(body)) {
    failures.push(`line ${line}: ${arms[0]}…: a heading reads --font-interface`);
  }
}
// The cell face: the marks are laid out on its 0.6em advance, whatever face the
// body takes (Style Settings → Body Font). See docs/notes/sans-body.md.
if (!/--klartext-cell-font:\s*'JetBrains Mono'/.test(bare)) {
  failures.push("--klartext-cell-font does not start with JetBrains Mono: --klartext-cell is that face's 0.6em advance");
}
for (const name of ["--klartext-mark-font", "--klartext-mark-font-quote"]) {
  if (!new RegExp(`${name}:\\s*'Klartext Marks( Quote)?',\\s*var\\(--klartext-cell-font\\)`).test(bare)) {
    failures.push(`${name} does not fall back to --klartext-cell-font: a sans body would size the marker token's other characters`);
  }
}
const cellRules = [
  ".markdown-source-view.mod-cm6.is-live-preview .cm-formatting-header",
  ".markdown-source-view.mod-cm6.is-live-preview .cm-line.HyperMD-header::before",
  ".markdown-source-view.mod-cm6.is-live-preview .cm-formatting-list-ul::before",
  ".markdown-source-view.mod-cm6 .cm-hmd-list-indent",
  ".markdown-rendered ol > li::before",
  ".markdown-rendered .list-bullet::before",
];
for (const sel of cellRules) {
  if (!reads(sel, "font-family: var(--klartext-cell-font)")) {
    failures.push(`${sel} does not read --klartext-cell-font: under a sans body the mark would leave the column`);
  }
}
// The space before a task's text stays in the body face: the label takes the
// body's space off the column, so the text keeps its edge in either body, and
// the box is placed from the label's start, so the space cannot move it.
for (const metric of ["--klartext-space-advance", "--klartext-cap-height"]) {
  if (!all.some(({ arms, body }) => arms.includes("body.klartext-body-sans") && body.includes(`${metric}:`))) {
    failures.push(`Body Font → Sans does not restate ${metric}: the task box and its text would sit on the monospace body's metrics`);
  }
}
const label = ".markdown-source-view.mod-cm6.is-live-preview .HyperMD-task-line .task-list-label";
const bodyOf = (sel) => all.filter(({ arms }) => arms.includes(sel)).map(({ body }) => body).join(";");
if (!reads(label, "var(--klartext-space-advance)") || !/justify-content:\s*flex-start/.test(bodyOf(label))) {
  failures.push("the Live Preview task label does not size itself from --klartext-space-advance with the box at its start: under a sans body the box or the text leaves its place");
}
if (!/margin-inline-start:\s*calc\(var\(--klartext-col\)[^;]*--klartext-marker-axis/.test(bodyOf(`${label} .task-list-item-checkbox`))) {
  failures.push("the Live Preview task box is not placed from the label's start onto the marker axis: its place would follow the body's space");
}
if (!reads("body.klartext-body-sans", "--font-text-theme: var(--klartext-heading-font)")) {
  failures.push("Body Font → Sans does not point --font-text-theme at --klartext-heading-font");
}

report("fonts", failures, "fonts: the interface and code fonts follow Obsidian's setting; the body keeps its face.");
