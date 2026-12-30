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
  "supabase/migrations/20261231_site_content.sql",
];

const missing = required.filter((file) => !existsSync(resolve(root, file)));
if (missing.length) {
  console.error("Missing files:\n" + missing.join("\n"));
  process.exit(1);
}

const html = readFileSync(resolve(root, "deploy/index.html"), "utf8");
const nursery = readFileSync(resolve(root, "deploy/nursery/index.html"), "utf8");
const js = readFileSync(resolve(root, "deploy/assets/site.js"), "utf8");
const sql = readFileSync(resolve(root, "supabase/migrations/20261231_site_content.sql"), "utf8");
const checks = [
  [html, "0450 734 059"],
  [html, "tel:+61450734059"],
  [html, "hello@bluebarn.com.au"],
  [html, "62 Midland Highway, Campbells Creek VIC 3451"],
  [html, "10am–4pm"],
  [html, '"opens": "10:00"'],
  [html, "Fresh eggs"],
  [html, "Freshly grown tomatoes"],
  [html, "Freshly grown potatoes"],
  [html, "every weekend"],
  [html, "Free-range eggs"],
  [html, "Hanging plants"],
  [html, "Vintage goods"],
  [html, "og:image"],
  [html, "application/ld+json"],
  [html, 'data-content="hero_lede"'],
  [html, 'data-content="footer_line"'],
  [html, "data-phone-link"],
  [html, "data-email-link"],
  [nursery, "tel:+61450734059"],
  [nursery, "10am–4pm"],
  [nursery, 'data-content="nursery_heading"'],
  [nursery, 'data-content="nursery_hours_note"'],
  [nursery, "/assets/site.js"],
  [js, "sb_publishable_"],
  [js, "SOCIAL = { facebook: \"\" }"],
  [js, "site_content?id=eq.1"],
  [js, "rpc/update_site_content"],
  [js, "textContent"],
  [js, "#/dashboard/content"],
  [js, "10am–4pm"],
  [sql, "create table if not exists public.site_content"],
  [sql, "public.check_moderator(p_secret)"],
  [sql, "enable row level security"],
  [sql, "10am–4pm"],
  [sql, "0450 734 059"],
  [sql, "hello@bluebarn.com.au"],
];

const failed = checks.filter(([text, needle]) => !text.includes(needle));
if (failed.length) {
  console.error("Content checks failed:");
  for (const [, needle] of failed) console.error(" - missing", needle);
  process.exit(1);
}

if (html.includes("9am–4pm") || nursery.includes("9am–4pm") || js.includes("9am–4pm") || sql.includes("9am–4pm")) {
  console.error("Opening hours still mention 9am");
  process.exit(1);
}

if (html.includes('"opens": "09:00"')) {
  console.error("JSON-LD still opens at 09:00");
  process.exit(1);
}

if (js.includes("innerHTML") && /applySiteContent[\s\S]*innerHTML/.test(js) && /\[data-content\][\s\S]{0,200}innerHTML/.test(js)) {
  console.error("Site content should be applied with textContent");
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
