const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const skip = new Set(["node_modules", "images", "css", "js", "fonts", "php", "mockup-demo", "uk-src"]);

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    if (skip.has(name)) continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else if (name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

function pair(enHref, ukHref, active) {
  const enCur = active === "en" ? ' aria-current="page"' : "";
  const ukCur = active === "uk" ? ' aria-current="page"' : "";
  return `<li class="lang-switch"><a href="${enHref}" hreflang="en" lang="en"${enCur}>EN</a><span aria-hidden="true">/</span><a href="${ukHref}" hreflang="uk" lang="uk"${ukCur}>UA</a></li>`;
}

let n = 0;
for (const file of walk(root)) {
  let html = fs.readFileSync(file, "utf8");
  const before = html;
  html = html.replace(
    /<li><a class="lang-switch" href="([^"]+)" hreflang="uk" lang="uk">UK<\/a><\/li>/g,
    (_, ukHref) => {
      const enHref = ukHref === "/uk/" || ukHref === "/uk" ? "/" : ukHref.replace(/^\/uk/, "") || "/";
      return pair(enHref, ukHref, "en");
    }
  );
  html = html.replace(
    /<li><a class="lang-switch" href="([^"]+)" hreflang="en" lang="en">EN<\/a><\/li>/g,
    (_, enHref) => {
      let ukHref = "/uk/";
      if (enHref === "/404.html") ukHref = "/uk/404.html";
      else if (enHref !== "/" && enHref !== "") ukHref = "/uk" + enHref;
      return pair(enHref, ukHref, "uk");
    }
  );
  html = html.replaceAll("style.css?v=site12", "style.css?v=site12");
  if (html !== before) {
    fs.writeFileSync(file, html);
    n++;
  }
}
console.log("updated", n);
