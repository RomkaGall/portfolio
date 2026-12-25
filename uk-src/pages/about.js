const { form } = require("../emit");

module.exports = {
  title: "Про Романа Галанюка, Shopify-розробника",
  description: "Роман Галанюк — фриланс Shopify-розробник в Україні. У вебі з 2018, на Shopify з 2020. Теми, конфігуратори, пошук за сумісністю, міграції і технічне SEO.",
  path: "/uk/about/",
  ogType: "profile",
  jsonld: `{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://romangalaniuk.com/uk/about/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Роман Галанюк", "item": "https://romangalaniuk.com/uk/" },
          { "@type": "ListItem", "position": 2, "name": "Про мене", "item": "https://romangalaniuk.com/uk/about/" }
        ]
      },
      {
        "@type": "ProfilePage",
        "@id": "https://romangalaniuk.com/uk/about/#profile",
        "url": "https://romangalaniuk.com/uk/about/",
        "name": "Про Романа Галанюка, Shopify-розробника",
        "inLanguage": "uk",
        "dateModified": "2026-12-22T00:00:00+02:00",
        "mainEntity": { "@id": "https://romangalaniuk.com/#roman" }
      },
      {
        "@type": "Person",
        "@id": "https://romangalaniuk.com/#roman",
        "name": "Roman Galaniuk",
        "alternateName": "Роман Галанюк",
        "jobTitle": "Shopify-розробник",
        "description": "Роман Галанюк — фриланс Shopify-розробник з України. Збирає теми з Figma, конфігуратори, пошук за сумісністю і технічне SEO, а також упорядковує дані каталогу.",
        "url": "https://romangalaniuk.com/uk/about/",
        "image": "https://romangalaniuk.com/images/1.jpg",
        "email": "mailto:romangalanuk@gmail.com",
        "address": { "@type": "PostalAddress", "addressCountry": "UA" },
        "knowsLanguage": ["uk", "en", "ru"],
        "sameAs": [
          "https://github.com/RomkaGall",
          "https://freelancehunt.com/freelancer/RomanGalaniuk.html"
        ]
      }
    ]
  }`,
  main: `<main class="doc"><div class="wrap">
  <p class="crumb"><a href="/uk/">Роман Галанюк</a> · Про мене</p>
  <h1>Роман Галанюк, Shopify-розробник</h1>
  <div class="prose">
    <section>
      <p>Я Роман, фриланс Shopify-розробник з України. Працюю з живими магазинами Shopify і новими збірками для брендів у ЄС і США.</p>
    </section>
    <section>
      <h2>Досвід</h2>
      <ul>
        <li>8 років у вебі, з 2018</li>
        <li>6 років на Shopify, з 2020</li>
        <li>150+ проєктів, разом із дрібними правками</li>
        <li>19 проєктів у цьому портфоліо</li>
      </ul>
      <p><a class="inline-link" href="https://freelancehunt.com/freelancer/RomanGalaniuk.html#reviews">Freelancehunt: 5.0 з 30 відгуків</a></p>
    </section>
    <section>
      <h2>З чим працюю</h2>
      <ul>
        <li><a class="inline-link" href="/uk/services/figma-to-shopify/">Теми Shopify з макета Figma</a></li>
        <li><a class="inline-link" href="/uk/services/shopify-product-configurator/">Конфігуратори товарів у Shopify</a></li>
        <li><a class="inline-link" href="/uk/services/shopify-fitment-search/">Пошук за сумісністю</a> — за моделлю авто або за брендом і моделлю деталі</li>
        <li><a class="inline-link" href="/uk/services/woocommerce-to-shopify/">Перенесення на Shopify</a> з іншої CMS. WooCommerce — один із прикладів</li>
        <li><a class="inline-link" href="/uk/services/shopify-speed-optimization/">Швидкість</a> і <a class="inline-link" href="/uk/services/shopify-technical-seo/">технічне SEO</a></li>
        <li><a class="inline-link" href="/uk/services/shopify-ai-integration/">Каталог з допомогою ШІ</a>, коли людина перевіряє факти до публікації</li>
        <li><a class="inline-link" href="/uk/services/shopify-theme-customization/">Доопрацювання теми</a> на живих магазинах</li>
        <li><a class="inline-link" href="/uk/studios/">Розробка для ecommerce-студій</a></li>
      </ul>
    </section>
    <section>
      <h2>Як збираю</h2>
      <p>Пишу на Liquid, JavaScript, HTML і CSS. Можу зібрати невеликий власний застосунок Shopify, коли жоден готовий не підходить. Працюю українською, англійською і російською. Коли магазин уже запущений, можу й далі його підтримувати: додавати функції і виправляти помилки.</p>
    </section>
    <section>
      <h2>Вибрані роботи</h2>
      <ul>
        <li><a class="inline-link" href="/uk/work/evamats/">Evamats</a> — своя тема і конфігуратор автокилимків у темі</li>
        <li><a class="inline-link" href="/uk/work/carvion-auto/">Carvion Auto</a> — тема з Figma, пошук за моделлю авто, шість доменів країн ЄС</li>
        <li><a class="inline-link" href="/uk/work/vector-ebike/">Vector Ebike</a> — структура каталогу, JSON-LD і метадані товарів, з цифрами Search Console для цього магазину</li>
        <li><a class="inline-link" href="/uk/work/udc-parts/">UDC Parts</a> — пошук за брендом і моделлю, технічне SEO і лабораторні оцінки PageSpeed для перевіреної сторінки</li>
        <li><a class="inline-link" href="/uk/work/alia-lingerie/">Alia Lingerie</a> — з WooCommerce на Shopify, конструктор товару зібраний наново в темі</li>
        <li><a class="inline-link" href="/uk/work/clixo/">Clixo</a> — секції вітрини з Figma у складі команди студії</li>
      </ul>
      <p>Нотатки з проєктів публікую під своїм ім’ям у розділі <a class="inline-link" href="/uk/notes/">Нотатки</a>.</p>
    </section>
    <section>
      <h2>Ще</h2>
      <p><a class="inline-link" href="https://github.com/RomkaGall">GitHub</a> · <a class="inline-link" href="https://freelancehunt.com/freelancer/RomanGalaniuk.html">Freelancehunt</a> · <a class="inline-link" href="mailto:romangalanuk@gmail.com">romangalanuk@gmail.com</a></p>
    </section>
    ${form()}
  </div>
</div></main>`
};
