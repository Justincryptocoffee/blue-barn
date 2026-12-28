import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const required = [
  "deploy/index.html",
  "deploy/nursery/index.html",
  "deploy/assets/site.css",
  "deploy/assets/site.js",
  "deploy/robots.txt",
  "deploy/sitemap.xml",
  "deploy/assets/og-blue-barn.jpg",
  "deploy/assets/hero-driveway-800.webp",
  "deploy/favicon.png",
];

const missing = required.filter((file) => !existsSync(resolve(root, file)));
if (missing.length) {
  console.error("Missing files:\n" + missing.join("\n"));
  process.exit(1);
}

const html = readFileSync(resolve(root, "deploy/index.html"), "utf8");
const nursery = readFileSync(resolve(root, "deploy/nursery/index.html"), "utf8");
const js = readFileSync(resolve(root, "deploy/assets/site.js"), "utf8");
const checks = [
  [html, "0450 734 059"],
  [html, "tel:+61450734059"],
  [html, "hello@bluebarn.com.au"],
  [html, "62 Midland Highway, Campbells Creek VIC 3451"],
  [html, "9am–4pm"],
  [html, "Fresh eggs"],
  [html, "Freshly grown tomatoes"],
  [html, "Freshly grown potatoes"],
  [html, "every weekend"],
  [html, "Free-range eggs"],
  [html, "Hanging plants"],
  [html, "Vintage goods"],
  [html, "og:image"],
  [html, "application/ld+json"],
  [nursery, "tel:+61450734059"],
  [js, "sb_publishable_"],
  [js, "SOCIAL = { facebook: \"\" }"],
];

const failed = checks.filter(([text, needle]) => !text.includes(needle));
if (failed.length) {
  console.error("Content checks failed:");
  for (const [, needle] of failed) console.error(" - missing", needle);
  process.exit(1);
}

if (html.includes("maximum-scale=1")) {
  console.error("Viewport still blocks zoom");
  process.exit(1);
}

if (/facebook\.com\/[^"']+/.test(html + nursery + js)) {
  console.error("Unexpected Facebook URL found");
  process.exit(1);
}

console.log("Blue Barn site check passed.");
