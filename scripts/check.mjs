import { readFile, access, readdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { business, treatments, reviews } from "../src/data.mjs";
assert.equal(new URL(business.booksy).hostname, "boldbeauty95.booksy.com");
assert.equal(treatments.length, 4);
assert.equal(reviews.length, 3);
const root = new URL("../dist/", import.meta.url);
let checked = 0;
async function walk(url) {
  for (const e of await readdir(url, { withFileTypes: true })) {
    const u = new URL(e.name + (e.isDirectory() ? "/" : ""), url);
    if (e.isDirectory()) await walk(u);
    else if (e.name.endsWith(".html")) {
      const h = await readFile(u, "utf8");
      assert.equal(
        (h.match(/<h1[ >]/g) || []).length,
        1,
        "One H1 per content page",
      );
      const blocked = ["preview", "development"].includes(process.env.VERCEL_ENV) || e.name === "404.html";
      assert(h.includes('content="' + (blocked ? "noindex,nofollow" : "index,follow") + '"'));
      assert(h.includes('<link rel="canonical" href="https://www.boldbeauty.uk/'));
      assert(h.includes('id="main"'));
      JSON.parse(
        h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
      );
      for (const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)(?:#[^"]*)?"/g)) {
        let p = m[1];
        if (p.endsWith("/")) p += "index.html";
        await access(new URL("." + p, root));
      }
      for (const m of h.matchAll(/href="\/treatments\/#([^"]+)"/g)) {
        const dest = await readFile(
          new URL("treatments/index.html", root),
          "utf8",
        );
        assert(dest.includes('id="' + m[1] + '"'));
      }
      checked++;
    }
  }
}
await walk(root);
console.log(
  "PASS: " +
    checked +
    " pages; internal links, assets, category anchors, JSON-LD, environment-specific indexing and Booksy destination.",
);

const preview = ["preview", "development"].includes(process.env.VERCEL_ENV);
const robots = await readFile(new URL("robots.txt", root), "utf8");
assert.equal(robots.includes("Disallow: /"), preview);
if (!preview) assert(robots.includes("Sitemap: https://www.boldbeauty.uk/sitemap.xml"));
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
assert.equal((sitemap.match(/<loc>/g) || []).length, 4);
assert(!sitemap.includes("404"));
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
assert(!config.headers.some(rule => rule.headers.some(h => h.key.toLowerCase() === "x-robots-tag" && /noindex/.test(h.value))));
