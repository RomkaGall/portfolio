const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const origin = "https://romangalaniuk.com";
const skip = new Set(["uk", "uk-src", "node_modules", "images", "css", "js", "fonts", "php", "mockup-demo"]);

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else if (name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

function urlPath(file) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel === "404.html") return "/404.html";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"index.html".length);
  return "/" + rel;
}

function ukPath(en) {
  if (en === "/") return "/uk/";
  if (en === "/404.html") return "/uk/404.html";
  return "/uk" + en;
}

const pages = [];
for (const file of walk(root)) {
  let html = fs.readFileSync(file, "utf8");
  const en = urlPath(file);
  const uk = ukPath(en);
  if (!html.includes('hreflang="uk"')) {
    const block =
      `  <link rel="alternate" hreflang="en" href="${origin}${en}">\n` +
      `  <link rel="alternate" hreflang="uk" href="${origin}${uk}">\n` +
      `  <link rel="alternate" hreflang="x-default" href="${origin}${en}">\n` +
      `  <meta property="og:locale:alternate" content="uk_UA">\n`;
    if (html.includes('rel="canonical"')) {
      html = html.replace(/(<link rel="canonical" href="[^"]+">\r?\n)/, `$1${block}`);
    } else {
      html = html.replace(/(<meta name="robots" content="[^"]+">\r?\n)/, `$1${block}`);
    }
    html = html.replace(
      /<li><a href="([^"]*)" class="nav-cta">/,
      `<li class="lang-switch"><a href="${en}" hreflang="en" lang="en" aria-current="page">EN</a><span aria-hidden="true">/</span><a href="${uk}" hreflang="uk" lang="uk">UA</a></li>\n        <li><a href="$1" class="nav-cta">`
    );
  }
  html = html.replaceAll("style.css?v=site12", "style.css?v=site12").replaceAll("style.css?v=site12", "style.css?v=site12").replaceAll("site.js?v=site4", "site.js?v=site4");
  fs.writeFileSync(file, html);
  if (en !== "/404.html") pages.push(en);
  console.log("patched", en);
}

const ukPages = [];
function walkUk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walkUk(full);
    else if (name.endsWith(".html") && name !== "404.html") {
      const rel = "/" + path.relative(root, full).replace(/\\/g, "/");
      ukPages.push(rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel);
    }
  }
}
walkUk(path.join(root, "uk"));

function links(en, uk) {
  return (
    `    <xhtml:link rel="alternate" hreflang="en" href="${origin}${en}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="uk" href="${origin}${uk}"/>\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${en}"/>`
  );
}

const urls = [];
for (const en of pages.sort()) {
  const uk = ukPath(en);
  urls.push(`  <url>\n    <loc>${origin}${en}</loc>\n${links(en, uk)}\n    <lastmod>2026-12-22</lastmod>\n  </url>`);
  urls.push(`  <url>\n    <loc>${origin}${uk}</loc>\n${links(en, uk)}\n    <lastmod>2026-12-22</lastmod>\n  </url>`);
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  urls.join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), xml);
console.log("sitemap", pages.length, "pairs");
const missing = pages.filter((en) => !ukPages.includes(ukPath(en)));
if (missing.length) console.log("missing uk", missing);
