const { form } = require("../emit");

module.exports = {
  title: "Статті про розробку Shopify | Роман Галанюк",
  description: "Нотатки з Shopify-проєктів: SEO сторінки товару, міграція з WooCommerce, конфігуратори, B2B і домени Markets.",
  path: "/uk/notes/",
  nav: "notes",
  jsonld: `{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Роман Галанюк", "item": "https://romangalaniuk.com/uk/" },
      { "@type": "ListItem", "position": 2, "name": "Нотатки", "item": "https://romangalaniuk.com/uk/notes/" }
    ]
  }`,
  main: `<main class="doc"><div class="wrap">
  <p class="crumb"><a href="/uk/">Роман Галанюк</a> · Нотатки</p>
  <h1>Що перевірити, перш ніж змінювати магазин Shopify</h1>
  <div class="prose">
     <section class="note-card"><p class="note-kicker">Технічне SEO</p><h2><a href="/uk/notes/shopify-technical-seo/">Чеклист SEO для сторінки товару в Shopify</a></h2><p>Відкрийте один товар у Shopify і перевірте дублі URL колекцій, canonical фільтрів і варіантів, JSON-LD Product і Offer, hreflang, alt-текст і старі адреси.</p><p class="article-meta">Роман Галанюк · оновлено 21 грудня 2026</p></section>
     <section class="note-card"><p class="note-kicker">Міграції</p><h2><a href="/uk/notes/woocommerce-to-shopify/">Що переїжджає з WooCommerce на Shopify?</a></h2><p>Перевірте товари, варіанти, зображення, клієнтів і замовлення. Заплануйте вхід покупця, зіставте URL <code>/product/</code> з <code>/products/</code> і після переїзду загляньте в Search Console.</p><p class="article-meta">Роман Галанюк · оновлено 21 грудня 2026</p></section>
     <section class="note-card"><p class="note-kicker">Конфігуратори</p><h2><a href="/uk/notes/shopify-product-configurator-app/">Чи потрібен застосунок для конфігуратора товару в Shopify?</a></h2><p>Evamats потребував конфігуратор у темі. Bright&amp;Shiny обійшовся застосунком. Порівняйте правила опцій, прев’ю і те, що має потрапити в замовлення.</p><p class="article-meta">Роман Галанюк · 21 грудня 2026</p></section>
     <section class="note-card"><p class="note-kicker">B2B</p><h2><a href="/uk/notes/shopify-b2b-bss/">Shopify B2B чи застосунок BSS: що змінилося на UDC Parts</a></h2><p>UDC Parts перейшов із застосунку BSS на Shopify B2B. Чеклист допоможе виписати, що бізнес-покупці й команда мають робити й далі.</p><p class="article-meta">Роман Галанюк · 21 грудня 2026</p></section>
     <section class="note-card"><p class="note-kicker">Markets</p><h2><a href="/uk/notes/shopify-markets-domains/">Shopify Markets з кількома доменами: Carvion Auto в шести країнах ЄС</a></h2><p>Один магазин, шість доменів країн. Перевірте, що покупець може шукати за моделлю авто, зібрати килимок і побачити свій вибір до кошика.</p><p class="article-meta">Роман Галанюк · 21 грудня 2026</p></section>${form({ offer: "Протягом 24 годин відповім безкоштовним розбором сайту й оцінкою." })}
  </div>
</div></main>`
};
