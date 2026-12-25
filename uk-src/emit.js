const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const origin = "https://romangalaniuk.com";

function enPath(ukPath) {
  if (ukPath === "/uk/" || ukPath === "/uk") return "/";
  const stripped = ukPath.replace(/^\/uk/, "");
  return stripped || "/";
}

function langs(enHref, ukHref, active) {
  const enCur = active === "en" ? ' aria-current="page"' : "";
  const ukCur = active === "uk" ? ' aria-current="page"' : "";
  return `<li class="lang-switch"><a href="${enHref}" hreflang="en" lang="en"${enCur}>EN</a><span aria-hidden="true">/</span><a href="${ukHref}" hreflang="uk" lang="uk"${ukCur}>UA</a></li>`;
}

function nav(current, ctaLabel, ctaHref, english, ukHref) {
  const item = (href, label, key) => {
    const currentAttr = current === key ? ' aria-current="page"' : "";
    return `<li><a href="${href}"${currentAttr}>${label}</a></li>`;
  };
  return `<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/uk/">Роман Галанюк</a>
    <button class="nav-toggle" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="site-nav"><span></span><span></span></button>
    <nav class="site-nav" id="site-nav" aria-label="Головне">
      <ul>
        ${item("/uk/#services", "Послуги", "services")}
        ${item("/uk/work/", "Роботи", "work")}
        ${item("/uk/studios/", "Студіям", "studios")}
        ${item("/uk/notes/", "Нотатки", "notes")}
        ${langs(english || "/", ukHref || "/uk/", "uk")}
        <li><a href="${ctaHref}" class="nav-cta">${ctaLabel}</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function emit(page) {
  const ukPath = page.path;
  const english = page.enPath || enPath(ukPath.endsWith("/") ? ukPath : ukPath.replace(/[^/]+$/, ""));
  const canonical = origin + ukPath;
  const enUrl = origin + (english === "" ? "/" : english);
  const ctaLabel = page.ctaLabel || "Надіслати магазин";
  const ctaHref = page.ctaHref || "#contact";
  const dockHref = page.dockHref || ctaHref;
  const dockLabel = page.dockLabel || ctaLabel;
  const robots = page.robots || "index, follow, max-image-preview:large";
  const ogType = page.ogType || "website";
  const enHref = english === "" ? "/" : english;
  const headerFixed = nav(page.nav || "", ctaLabel, ctaHref, enHref, ukPath);
  const jsonld = page.jsonld
    ? `  <script type="application/ld+json">\n  ${page.jsonld.trim()}\n  </script>\n`
    : "";
  const canonicalTag = page.noindex
    ? ""
    : `  <link rel="canonical" href="${canonical}">\n`;
  const html = `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${page.title}</title>
  <meta name="description" content="${page.description}">
  <meta name="robots" content="${robots}">
${canonicalTag}  <link rel="alternate" hreflang="uk" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${enUrl}">
  <link rel="icon" href="/images/favicon.ico?v=r3" sizes="any">
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png?v=r3">
  <meta property="og:type" content="${ogType}">
  <meta property="og:locale" content="uk_UA">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:site_name" content="Роман Галанюк">
  <meta property="og:title" content="${page.title}">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://romangalaniuk.com/images/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Роман Галанюк, Shopify-розробник">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css?v=site12">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-R40ZEQTCLN"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-R40ZEQTCLN');
  </script>
${jsonld}</head>
<body>${headerFixed}${page.main}
<footer class="site-footer">
  <div class="wrap footer-inner">
    <span>Роман Галанюк</span>
    <span>Shopify-розробник в Україні</span>
    <a href="/uk/about/">Про мене</a>
    <a href="/uk/notes/">Нотатки</a>
    <a href="mailto:romangalanuk@gmail.com">romangalanuk@gmail.com</a>
    <button class="email-copy" type="button">Скопіювати пошту</button>
  </div>
</footer>
<div class="dock"><a class="btn" href="${dockHref}">${dockLabel}</a></div>
<script src="/js/site.js?v=site4"></script>
</body>
</html>
`;
  const rel = page.file || (ukPath === "/uk/" ? "uk/index.html" : "uk" + ukPath.slice(3) + "index.html");
  const dest = path.join(root, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log(rel);
}

function form(opts = {}) {
  const optional = opts.optional ? " data-optional-store" : "";
  const storeLabel = opts.storeLabel || "Посилання на магазин";
  const storeRequired = opts.optional ? "" : " required";
  const storePlaceholder = opts.storePlaceholder || "https://yourstore.com";
  const emailPlaceholder = opts.emailPlaceholder || "you@store.com";
  const changeLabel = opts.changeLabel || "Що треба змінити";
  const changePlaceholder = opts.changePlaceholder || "Повільні сторінки, бракує функції або треба змінити тему";
  const offer = opts.offer || "Відповім протягом 24 годин: безкоштовний розбір сайту й оцінка.";
  const heading = opts.heading || "Надішліть посилання на магазин";
  return `<section class="cta-box" id="contact">
  <h2>${heading}</h2>
  <p class="offer">${offer}</p>
  <p class="contact-email">Пошта: <a href="mailto:romangalanuk@gmail.com">romangalanuk@gmail.com</a> · <button class="email-copy" type="button">Скопіювати пошту</button></p>
  <form class="contact-form" action="https://formspree.io/f/mdezwnko" method="POST"${optional}>
    <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label>${storeLabel}
      <input name="store" type="text" inputmode="url" autocomplete="url"${storeRequired} placeholder="${storePlaceholder}">
    </label>
    <label>Ваша пошта
      <input name="email" type="email" autocomplete="email" required placeholder="${emailPlaceholder}">
    </label>
    <label>${changeLabel}
      <textarea name="change" rows="4" required placeholder="${changePlaceholder}"></textarea>
    </label>
    <button class="btn" type="submit">Надіслати</button>
    <p class="form-status" role="status" hidden></p>
  </form>
</section>`;
}

function doc(crumb, h1, inner) {
  return `<main class="doc"><div class="wrap">
  <p class="crumb"><a href="/uk/">Роман Галанюк</a> · ${crumb}</p>
  <h1>${h1}</h1>
  <div class="prose">
${inner}
  </div>
</div></main>`;
}

function service(page) {
  return Object.assign({ nav: "services" }, page);
}

module.exports = { emit, form, doc, service };
