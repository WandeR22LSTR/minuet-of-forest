// Lists every remaining TODO(Luca), every [placeholder] shown on the site, and every draft page.
// Finish or keep drafted before going live.
import { readFile } from "node:fs/promises";
import { walk, draftFiles, routeOf } from "./lib.mjs";

const files = (await walk("src")).filter((f) => /\.(md|mdx|astro|ya?ml|ts|mjs)$|\.layout\.json$/.test(f));
let count = 0;
for (const f of files) {
  (await readFile(f, "utf8")).split("\n").forEach((line, i) => {
    if (line.includes("TODO(Luca)") && !line.includes('"TODO(Luca)")')) {
      console.log(`${f}:${i + 1}: ${line.trim()}`);
      count++;
    }
  });
}
// Placeholders: "[lowercase words]" in site copy, content and Lens layouts (Markdown links excluded).
let placeholders = 0;
for (const f of files.filter((f) => /\.(ya?ml|md|mdx)$|\.layout\.json$/.test(f))) {
  (await readFile(f, "utf8")).split("\n").forEach((line, i) => {
    for (const m of line.matchAll(/\[[a-z0-9][^\]\n]*\](?!\()/g)) {
      console.log(`${f}:${i + 1}: ${m[0]}`);
      placeholders++;
    }
  });
}
console.log(`\n${placeholders} placeholder(s) shown on the site.`);
const drafts = await draftFiles();
console.log(`\n${count} TODO(Luca) item(s).\n\nDraft pages (excluded from the build):`);
for (const d of drafts) console.log(`  ${routeOf(d)}  (${d})`);

// Whole sections that are drafts (src/data/sections.yaml), read without the yaml package.
const sectionsYaml = await readFile("src/data/sections.yaml", "utf8").catch(() => "");
const draftSecs = [...sectionsYaml.matchAll(/^(\w[\w-]*):\s*\n\s+draft:\s*true\s*$/gm)].map((m) => m[1]);
console.log("\nDraft sections (left out of the build):");
for (const n of draftSecs) console.log(`  /${n}/  (src/data/sections.yaml)`);

// Work in progress: Markdown pages with `status: wip`, and Lens "in progress" blocks still on wip.
console.log("\nIn progress (live, showing the in-progress block):");
for (const f of files.filter((f) => /\.mdx?$/.test(f))) {
  const fm = (await readFile(f, "utf8")).match(/^---\n([\s\S]*?)\n---/);
  if (fm && /^status:\s*wip\s*$/m.test(fm[1])) console.log(`  ${routeOf(f)}  (${f})`);
}
for (const f of files.filter((f) => f.endsWith(".layout.json"))) {
  const walkBlocks = (bs) => bs.flatMap((b) => [b, ...walkBlocks(b.children ?? [])]);
  const layout = JSON.parse(await readFile(f, "utf8"));
  for (const b of layout.sections.flatMap((s) => walkBlocks(s.blocks))) {
    if (b.type === "wip" && b.props?.status !== "live") console.log(`  ${layout.page} page, block ${b.id}  (${f})`);
  }
}
