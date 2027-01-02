const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = __dirname;
const site = JSON.parse(fs.readFileSync(path.join(src, "site.json"), "utf8"));
const langs = site.langs;
const i18n = Object.fromEntries(langs.map((lang) => [lang, JSON.parse(fs.readFileSync(path.join(src, "i18n", lang + ".json"), "utf8"))]));
const relatedCases = JSON.parse(fs.readFileSync(path.join(src, "related-cases.json"), "utf8"));

function read(file) {
  return fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text.replace(/\r\n/g, "\n"));
}

function tpl(name) {
  return read(path.join(src, "templates", name)).replace(/\n$/, "");
}

function fill(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => (data[key] == null ? "" : String(data[key])));
}

function langPath(lang, pagePath) {
  if (pagePath === "/") return lang === "en" ? "/" : `/${lang}/`;
  if (pagePath === "/404.html") return lang === "en" ? "/404.html" : `/${lang}/404.html`;
  return (lang === "en" ? "" : `/${lang}`) + pagePath;
}

function outFile(lang, pagePath) {
  const url = langPath(lang, pagePath);
  if (url === "/") return "index.html";
  if (url.endsWith("/")) return url.slice(1) + "index.html";
  return url.slice(1);
}

function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderAuthorCard(lang, page) {
  if (!page.id.startsWith("notes-")) return "";
  const t = i18n[lang];
  const card = t.authorCard;
  if (!card) throw new Error("Missing authorCard copy for " + lang);
  if (!site.linkedin || !site.freelancehunt) throw new Error("Missing profile URLs for the author card");
  return fill(tpl("author-card.html"), {
    kicker: card.kicker,
    name: t.name,
    job: card.job,
    bio: card.bio,
    aboutHref: langPath(lang, "/about/"),
    aboutLabel: card.about,
    linkedin: site.linkedin,
    freelancehunt: site.freelancehunt
  }) + "\n";
}

function renderRelatedCases(lang, page) {
  if (!page.id.startsWith("work-")) return "";
  const slug = page.id.slice(5);
  const related = relatedCases.mapping[slug];
  if (!related || !related.length) return "";
  const heading = relatedCases.heading[lang];
  const openCase = relatedCases.openCase[lang];
  const cards = related.map((relatedSlug) => {
    if (relatedSlug === slug) throw new Error(`Related mapping for ${slug} includes itself`);
    const card = relatedCases.cards[relatedSlug];
    if (!card) throw new Error(`Missing related card data for ${relatedSlug}`);
    const href = langPath(lang, card.path);
    const name = card.name[lang];
    const aria = openCase.replace("{name}", name);
    return `    <article class="case">
      <p class="case-tag">${escapeHtml(card.tag[lang])}</p>
      <h3><a href="${href}">${escapeHtml(name)}</a></h3>
      <p>${escapeHtml(card.text[lang])}</p>
      <a href="${href}" aria-label="${escapeAttr(aria)}"><img loading="lazy" decoding="async" src="${card.image}" width="960" height="600" alt="${escapeAttr(card.alt[lang])}"></a>
    </article>`;
  }).join("\n");
  return `<section class="related-cases" aria-labelledby="related-cases-heading">
  <h2 id="related-cases-heading">${escapeHtml(heading)}</h2>
  <div class="cases">
${cards}
  </div>
</section>
`;
}

function pageLangs(page) {
  if (!page.langs) return langs;
  const available = langs.filter((lang) => page.langs[lang]);
  return available.length ? available : langs;
}

function localeAlternates(lang, page) {
  return pageLangs(page)
    .filter((item) => item !== lang)
    .map((item) => `  <meta property="og:locale:alternate" content="${i18n[item].locale}">\n`)
    .join("");
}

function hreflangLinks(page) {
  const available = pageLangs(page);
  const defaultLang = available.includes("en") ? "en" : available[0];
  const links = available.map(
    (item) => `  <link rel="alternate" hreflang="${i18n[item].hreflang}" href="${site.origin}${langPath(item, page.path)}">`
  );
  links.push(`  <link rel="alternate" hreflang="x-default" href="${site.origin}${langPath(defaultLang, page.path)}">`);
  return links.join("\n") + "\n";
}

function langSwitch(lang, page) {
  const available = pageLangs(page);
  return langs
    .map((item, index) => {
      const href = available.includes(item) ? langPath(item, page.path) : langPath(available.includes("en") ? "en" : available[0], page.path);
      const current = item === lang ? ' aria-current="page"' : "";
      const link = `<a href="${href}" hreflang="${i18n[item].hreflang}" lang="${i18n[item].htmlLang}"${current}>${i18n[item].langLabel}</a>`;
      return index === 0 ? link : `<span aria-hidden="true">/</span>${link}`;
    })
    .join("");
}

function currentAttr(nav, key) {
  return nav === key ? ' aria-current="page"' : "";
}

function renderForm(lang, kind) {
  const t = i18n[lang];
  if (kind === "home") {
    return fill(tpl("form-home.html"), {
      heading: t.form.heading,
      homeOffer: t.form.homeOffer,
      afterSend: t.form.afterSend,
      emailLabel: t.form.emailLabel,
      telegramLabel: t.form.telegramLabel,
      email: site.email,
      telegram: site.telegram,
      telegramHandle: "@" + site.telegram.replace(/^https:\/\/t\.me\//, ""),
      formAction: site.formAction,
      storeLabel: t.form.homeStore || t.form.store,
      storePlaceholder: t.form.homeStorePlaceholder || "https://yourstore.com",
      storeInputMode: t.form.homeStore ? "text" : "url",
      storeAutocomplete: t.form.homeStore ? "off" : "url",
      emailField: t.form.email,
      emailPlaceholder: t.form.emailPlaceholder,
      changeLabel: t.form.change,
      changePlaceholder: t.form.changePlaceholder,
      submit: t.form.submit,
      privacyNotice: t.form.privacyNotice,
      privacyHref: langPath(lang, "/privacy/"),
      privacyPolicy: t.form.privacyPolicy
    });
  }
  const studio = kind === "studio";
  const form = studio ? t.studioForm : t.form;
  return fill(tpl("form.html"), {
    heading: form.heading,
    offer: form.offer,
    afterSend: form.afterSend,
    emailLabel: t.form.emailLabel,
    telegramLabel: t.form.telegramLabel,
    email: site.email,
    telegram: site.telegram,
    telegramHandle: "@" + site.telegram.replace(/^https:\/\/t\.me\//, ""),
    formAction: site.formAction,
    optionalAttr: studio ? " data-optional-store" : "",
    storeLabel: form.store,
    storeRequired: studio ? "" : " required",
    emailField: t.form.email,
    emailPlaceholder: studio ? t.studioForm.emailPlaceholder : t.form.emailPlaceholder,
    changeLabel: form.change,
    changePlaceholder: form.changePlaceholder,
    submit: t.form.submit
  });
}

function renderHeader(lang, page) {
  const t = i18n[lang];
  const prefix = t.prefix;
  const home = langPath(lang, "/");
  const hasContact = page.form && page.form !== "none";
  const studio = page.form === "studio";
  return fill(tpl("header.html"), {
    home,
    name: t.name,
    openMenu: t.openMenu,
    navAria: t.navAria,
    services: langPath(lang, "/services/"),
    currentServices: currentAttr(page.nav, "services"),
    navServices: t.nav.services,
    work: langPath(lang, "/work/"),
    currentWork: currentAttr(page.nav, "work"),
    navWork: t.nav.work,
    studios: langPath(lang, "/studios/"),
    currentStudios: currentAttr(page.nav, "studios"),
    navStudios: t.nav.studios,
    notes: langPath(lang, "/notes/"),
    currentNotes: currentAttr(page.nav, "notes"),
    navNotes: t.nav.notes,
    langSwitch: langSwitch(lang, page),
    ctaHref: hasContact ? "#contact" : home + "#contact",
    ctaLabel: studio ? t.ctaStudio : (page.id === "home" && t.ctaHome ? t.ctaHome : t.cta)
  });
}

function renderFooter(lang, page) {
  const t = i18n[lang];
  const aboutLink = page.id === "404" ? "" : `<a href="${langPath(lang, "/about/")}">${t.footerAbout}</a>\n    `;
  return fill(tpl("footer.html"), {
    name: t.name,
    job: t.job,
    aboutLink,
    notes: langPath(lang, "/notes/"),
    footerNotes: t.footerNotes,
    privacy: langPath(lang, "/privacy/"),
    footerPrivacy: t.footerPrivacy,
    telegram: site.telegram,
    linkedin: site.linkedin,
    shopify: site.shopify,
    email: site.email
  });
}

function renderMain(lang, page) {
  const t = i18n[lang];
  let main = read(path.join(src, "content", lang, page.id + ".html"));
  main = main
    .replace("{{formHome}}", renderForm(lang, "home"))
    .replace("{{formStudio}}", renderForm(lang, "studio"))
    .replace("{{form}}", renderAuthorCard(lang, page) + renderRelatedCases(lang, page) + renderForm(lang, "store"))
    .replaceAll("{{sliderPrevAria}}", t.sliderPrevAria)
    .replaceAll("{{sliderPrev}}", t.sliderPrev)
    .replaceAll("{{sliderNextAria}}", t.sliderNextAria)
    .replaceAll("{{sliderNext}}", t.sliderNext);
  return main.trim();
}

function renderPage(lang, page) {
  const t = i18n[lang];
  const meta = page.langs[lang];
  const urlPath = langPath(lang, page.path);
  const noindex = page.noindex || page.id === "404";
  const jsonld = meta.jsonld
    ? `  <script type="application/ld+json">\n${meta.jsonld.split("\n").map((line) => "  " + line).join("\n")}\n  </script>\n`
    : "";
  const home = langPath(lang, "/");
  const hasContact = page.form && page.form !== "none";
  const studio = page.form === "studio";
  return "<!-- generated from src; edit src and run node src/build.js -->\n" + fill(tpl("layout.html"), {
    htmlLang: t.htmlLang,
    title: escapeAttr(meta.title),
    description: escapeAttr(meta.description),
    robots: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    canonical: noindex ? "" : `  <link rel="canonical" href="${site.origin}${urlPath}">\n`,
    origin: site.origin,
    hreflangLinks: hreflangLinks(page),
    localeAlternates: localeAlternates(lang, page),
    faviconVersion: site.faviconVersion,
    ogType: meta.ogType || "website",
    locale: t.locale,
    name: t.name,
    ogUrl: noindex ? "" : `  <meta property="og:url" content="${site.origin}${urlPath}">\n`,
    ogImage: meta.ogImage,
    ogAlt: escapeAttr(meta.ogAlt || t.ogAlt),
    cssVersion: site.cssVersion,
    jsonld,
    gtag: site.gtag,
    header: renderHeader(lang, page),
    main: renderMain(lang, page),
    footer: renderFooter(lang, page),
    dockHref: hasContact ? "#contact" : home + "#contact",
    dockLabel: studio ? t.ctaStudio : (page.id === "home" && t.ctaHome ? t.ctaHome : t.cta),
    jsVersion: site.jsVersion
  }) + "\n";
}

function renderRedirect(lang, page) {
  const t = i18n[lang];
  const workPath = langPath(lang, "/work/");
  return fill(tpl("redirect.html"), {
    htmlLang: t.htmlLang,
    redirectTitle: t.redirectTitle,
    origin: site.origin,
    workPath,
    redirectText: t.redirectText,
    redirectLink: t.redirectLink
  }) + "\n";
}

function pageRank(page) {
  if (page.id === "home") return "0";
  if (page.id === "about") return "1";
  if (page.id === "work") return "2";
  if (page.id === "studios") return "3";
  if (page.id === "services") return "3-services";
  if (page.id.startsWith("services-")) return "4-" + page.id;
  if (page.id === "notes") return "5";
  if (page.id.startsWith("notes-")) return "6-" + page.id;
  if (page.id.startsWith("work-")) return "7-" + page.id;
  return "8-" + page.id;
}

function sitemap(pages) {
  const items = [];
  const ordered = pages.slice().sort((a, b) => pageRank(a).localeCompare(pageRank(b)));
  for (const page of ordered) {
    if (!page.sitemap) continue;
    const available = pageLangs(page);
    const defaultLang = available.includes("en") ? "en" : available[0];
    for (const lang of available) {
      const loc = site.origin + langPath(lang, page.path);
      const lastmod = page.langs[lang].lastmod || "2026-12-24";
      const alternates = available
        .map((item) => `    <xhtml:link rel="alternate" hreflang="${i18n[item].hreflang}" href="${site.origin}${langPath(item, page.path)}"/>`)
        .join("\n");
      items.push(`  <url>
    <loc>${loc}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${site.origin}${langPath(defaultLang, page.path)}"/>
    <lastmod>${lastmod}</lastmod>
  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${items.join("\n")}
</urlset>
`;
}

function patchSiteJs() {
  const file = path.join(root, "js", "site.js");
  let js = read(file);
  const copy = {};
  const menu = {};
  for (const lang of langs) {
    copy[lang] = { ...i18n[lang].js, openMenu: i18n[lang].openMenu, closeMenu: i18n[lang].closeMenu };
    menu[lang] = i18n[lang].workMenu;
  }
  const indent = (value) => JSON.stringify(value, null, 4).replace(/\n/g, "\n    ");
  const copyBlock = "    var copyByLang = " + indent(copy) + ";";
  const menuBlock = "    var workMenuCopy = " + indent(menu) + ";";
  if (!js.includes("var copyByLang = ")) throw new Error("site.js is missing copyByLang");
  js = js.replace(/    var copyByLang = \{[\s\S]*?\n    \};/, copyBlock);
  js = js.replace(/    var workMenuCopy = \{[\s\S]*?\n    \};/, menuBlock);
  write(file, js);
}

const pages = fs
  .readdirSync(path.join(src, "pages"))
  .filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(read(path.join(src, "pages", name))));

let built = 0;
for (const page of pages) {
  const available = page.kind === "redirect" ? langs : pageLangs(page);
  for (const lang of available) {
    const html = page.kind === "redirect" ? renderRedirect(lang, page) : renderPage(lang, page);
    const file = page.kind === "redirect"
      ? outFile(lang, page.slug.startsWith("/") ? page.slug : "/" + page.slug)
      : outFile(lang, page.path);
    write(path.join(root, file), html);
    built++;
  }
}

write(path.join(root, "sitemap.xml"), sitemap(pages.filter((page) => page.kind !== "redirect")));
write(path.join(root, "llms.txt"), read(path.join(src, "llms", "en.txt")));
write(path.join(root, "uk", "llms.txt"), read(path.join(src, "llms", "uk.txt")));
write(path.join(root, "de", "llms.txt"), read(path.join(src, "llms", "de.txt")));
patchSiteJs();
console.log("built", built, "pages");
