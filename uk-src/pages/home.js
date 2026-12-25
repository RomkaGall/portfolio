const { form } = require("../emit");

module.exports = {
  title: "Фриланс Shopify-розробник | Роман Галанюк",
  description: "Роман Галанюк збирає теми Shopify і лагодить живі магазини. Надішліть посилання на магазин — протягом 24 годин буде безкоштовний розбір і оцінка.",
  path: "/uk/",
  jsonld: `{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://romangalaniuk.com/uk/#website",
        "url": "https://romangalaniuk.com/uk/",
        "name": "Роман Галанюк",
        "publisher": { "@id": "https://romangalaniuk.com/#roman" },
        "inLanguage": "uk"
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
        "knowsAbout": ["Shopify", "Shopify Liquid", "Розробка тем", "Технічне SEO", "Перенесення на Shopify", "Каталог з допомогою ШІ", "Дані каталогу Shopify", "Доопрацювання тем Shopify", "Конфігуратори товарів", "Пошук за сумісністю"],
        "sameAs": [
          "https://github.com/RomkaGall",
          "https://freelancehunt.com/freelancer/RomanGalaniuk.html"
        ]
      }
    ]
  }`,
  main: `<main>
  <section class="hero">
    <span class="glass-tile glass-tile-1" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-2" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-3" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-4" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-5" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-6" aria-hidden="true"></span>
    <div class="wrap hero-grid">
      <div>
        <p class="kicker">Працюю в Україні</p>
        <h1>Фриланс Shopify-розробник для живих магазинів і нових збірок</h1>
        <p class="lead">Я Роман Галанюк, Shopify-розробник з України. Збираю теми з Figma і лагоджу магазини, які вже продають: повільні сторінки, пошук товарів і шлях покупця — коли треба підібрати сумісну деталь або зібрати товар під замовлення.</p>
        <ul class="hero-stats">
          <li><b>8</b><span>років у вебі</span></li>
          <li><b>6</b><span>років на Shopify</span></li>
          <li><b>150+</b><span>проєктів, разом із дрібними правками</span></li>
          <li><b>19</b><span>проєктів у портфоліо</span></li>
          <li><a href="https://freelancehunt.com/freelancer/RomanGalaniuk.html#reviews"><b>5.0</b><span>з 30 відгуків</span></a></li>
        </ul>
        <p class="offer">Надішліть посилання на магазин. Протягом 24 годин відповім безкоштовним розбором сайту й оцінкою.</p>
        <div class="cta-row">
          <a class="btn" href="#contact">Надіслати магазин</a>
          <a class="proof-link" href="https://freelancehunt.com/freelancer/RomanGalaniuk.html#reviews">Freelancehunt: оцінка 5.0 · 30 відгуків</a>
        </div>
        <p class="contact-email">Або напишіть на <a href="mailto:romangalanuk@gmail.com">romangalanuk@gmail.com</a> · <button class="email-copy" type="button">Скопіювати пошту</button></p>
      </div>
      <div class="portrait-frame">
        <img class="portrait" src="/images/1.jpg" width="640" height="800" alt="Роман Галанюк, Shopify-розробник" fetchpriority="high">
      </div>
    </div>
  </section>

  <section class="section" id="services">
    <span class="glass-tile glass-tile-7" aria-hidden="true"></span>
    <span class="glass-tile glass-tile-8" aria-hidden="true"></span>
    <div class="wrap">
      <h2>Яка робота на Shopify потрібна вашому магазину?</h2>
      <ul class="problem">
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16M9 9v11"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/figma-to-shopify/">Тема Shopify з макета Figma</a></h3><p>Перетворю дизайн на нову тему або оновлю ту, якою ви вже користуєтесь. <a href="/uk/work/carvion-auto/">Carvion Auto</a> · <a href="/uk/work/clixo/">Clixo</a></p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4 8h16M4 16h16"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-product-configurator/">Конфігуратор товару в Shopify</a></h3><p>Покупець збирає товар і бачить свій вибір ще до кошика. <a href="/uk/work/evamats/">Evamats</a></p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4 15.2h16"/><path d="M5.2 15.2 6.8 10.6A2 2 0 0 1 8.7 9.3h6.6a2 2 0 0 1 1.9 1.3L18.8 15.2"/><circle cx="8.2" cy="15.8" r="1.45"/><circle cx="15.8" cy="15.8" r="1.45"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-fitment-search/">Пошук за сумісністю</a></h3><p>Допомагаю знайти деталь, яка підходить: за моделлю авто або за брендом і моделлю запчастини. <a href="/uk/work/udc-parts/">UDC Parts</a></p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M8 7H5.8A1.8 1.8 0 0 0 4 8.8v6.4A1.8 1.8 0 0 0 5.8 17H8"/><path d="M16 7h2.2A1.8 1.8 0 0 1 20 8.8v6.4A1.8 1.8 0 0 1 18.2 17H16"/><path d="M9 12h6"/><path d="M13.2 9.8 15.4 12l-2.2 2.2"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/woocommerce-to-shopify/">Перенесення на Shopify</a></h3><p>Переношу магазини на Shopify з іншої CMS. WooCommerce — приклад: <a href="/uk/work/alia-lingerie/">Alia Lingerie</a>. Надішліть посилання, і я скажу, що переїде, а що доведеться зібрати наново.</p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M13.2 3.6 7 13.4h4.4L10.6 20.4 17 10.6h-4.4z"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-speed-optimization/">Прискорення Shopify</a></h3><p>Покажіть сторінку, яка здається повільною. Домовимось, що міряти і як порівнювати результат. <a href="/uk/work/udc-parts/">UDC Parts</a></p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><circle cx="11" cy="11" r="5.2"/><path d="M15 15.2 19.2 19.4"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-technical-seo/">Технічне SEO для Shopify</a></h3><p>Структура каталогу, метадані товарів, структуровані дані або редіректи. <a href="/uk/work/vector-ebike/">Vector Ebike</a></p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M12 4.2 13.15 8.1 17 9.25 13.15 10.4 12 14.3 10.85 10.4 7 9.25 10.85 8.1z"/><path d="M17.6 14.2 18.15 16 20 16.55 18.15 17.1 17.6 18.9 17.05 17.1 15.2 16.55 17.05 16z"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-ai-integration/">Каталог Shopify з допомогою ШІ</a></h3><p>Упорядковую дані товарів і використовую ШІ для чернеток текстів каталогу. Людина перевіряє факти, перш ніж щось з’явиться на сайті.</p></div></li>
        <li><span class="problem-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 16.8 15.4 6.4a1.7 1.7 0 0 1 2.4 2.4L7.4 19.2H5z"/><path d="M13.8 8 16.2 10.4"/></svg></span><div class="problem-copy"><h3><a href="/uk/services/shopify-theme-customization/">Доопрацювання теми Shopify</a></h3><p>Секція, функція на сторінці товару або вже наявний код теми. Магазин не обов’язково збирати з нуля. <a href="/uk/work/gala/">Gala</a></p></div></li>
      </ul>
    </div>
  </section>

  <section class="section" id="work">
    <div class="wrap">
      <h2>Вибрані роботи на Shopify</h2>
      <div class="work-board is-collapsed" id="work-board">
      <div class="cases">
        <article class="case case-lead">
          <p class="case-tag">SEO · GEO</p>
          <h3><a href="/uk/work/vector-ebike/">Vector Ebike</a></h3>
          <p>Зібрав Shopify-магазин з нуля для німецького продавця електромотоциклів.</p>
          <div class="metrics"><p class="metric"><b>50 → 1 050</b><span>кліків / місяць</span></p><p class="metric"><b>1 000 → 35 000</b><span>показів / місяць</span></p><p class="metric"><b>69,7 тис.</b><span>кліків без запиту «Vector», 16 місяців</span></p><p class="metric"><b>1 023 → 2 348</b><span>покази GEO, 26 трав. і 13 груд.</span></p></div>
          <p class="case-note">Google Search Console, листопад 2025 — жовтень 2026: з 50 до 1 050 кліків на місяць; з 1 000 до 35 000 показів на місяць. В окремому зрізі за 16 місяців без запиту «Vector» лишилось 69,7 тис. кліків. Інші брендові запити там ще можуть бути. Generative AI features: денні покази з 1 023 26 травня до 2 348 13 грудня. Це окремий звіт Search Console, його не додають до сум Web.</p>
          <a href="/uk/work/vector-ebike/" aria-label="Відкрити кейс Vector Ebike"><img loading="lazy" decoding="async" src="/images/stores/vector.webp" width="960" height="600" alt="Головна вітрини Vector Ebike на Shopify"></a>
        </article>
        <article class="case case-lead">
          <p class="case-tag">Пошук</p>
          <h3><a href="/uk/work/udc-parts/">UDC Parts</a></h3>
          <p>Зібрав магазин з нуля за Figma. Пошук за брендом і моделлю деталі, швидкість і SEO.</p>
          <div class="metrics"><p class="metric"><b>40 → 90</b><span>PageSpeed, лабораторна оцінка, телефон</span></p><p class="metric"><b>65 → 99</b><span>PageSpeed, лабораторна оцінка, комп’ютер</span></p></div>
          <p class="case-note">Лабораторні оцінки PageSpeed Insights для перевіреної сторінки: телефон з 40 до 90, комп’ютер з 65 до 99. Це не польові Core Web Vitals.</p>
          <a href="/uk/work/udc-parts/" aria-label="Відкрити кейс UDC Parts"><img loading="lazy" decoding="async" src="/images/stores/udc.webp" width="960" height="600" alt="Головна вітрини UDC Parts на Shopify"></a>
        </article>
        <article class="case case-lead">
          <p class="case-tag">Конфігуратор</p>
          <h3><a href="/uk/work/evamats/">Evamats</a></h3>
          <p>Зробив тему і конфігуратор у ній. Покупець обирає модель авто, тип килимка, колір і окантовку — і бачить килимок до кошика.</p>
          <div class="metrics"><p class="metric"><b>Свій</b><span>конфігуратор без застосунку</span></p></div>
          <a href="/uk/work/evamats/" aria-label="Відкрити кейс Evamats"><img loading="lazy" decoding="async" src="/images/stores/evamats.webp" width="960" height="600" alt="Головна вітрини Evamats на Shopify"></a>
        </article>
        <article class="case case-lead">
          <p class="case-tag">Ринки</p>
          <h3><a href="/uk/work/carvion-auto/">Carvion Auto</a></h3>
          <p>Тема з Figma, конфігуратор і пошук за моделлю авто. Один магазин, шість доменів країн.</p>
          <div class="metrics"><p class="metric"><b>Працює</b><span>на шести ринках ЄС</span></p></div>
          <a href="/uk/work/carvion-auto/" aria-label="Відкрити кейс Carvion Auto"><img loading="lazy" decoding="async" src="/images/stores/carvion.webp" width="960" height="600" alt="Головна вітрини Carvion Auto на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Перенесення</p>
          <h3><a href="/uk/work/alia-lingerie/">Alia Lingerie</a></h3>
          <p>З WooCommerce на Shopify. Конструктор товару зібрав наново в темі.</p>
          <a href="/uk/work/alia-lingerie/" aria-label="Відкрити кейс Alia Lingerie"><img loading="lazy" decoding="async" src="/images/stores/alia.webp" width="960" height="600" alt="Головна вітрини Alia Lingerie на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Секції</p>
          <h3><a href="/uk/work/clixo/">Clixo</a></h3>
          <p>Секції вітрини з Figma, у складі команди.</p>
          <a href="/uk/work/clixo/" aria-label="Відкрити кейс Clixo"><img loading="lazy" decoding="async" src="/images/stores/clixo.webp" width="960" height="600" alt="Головна вітрини Clixo на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Редизайн</p>
          <h3><a href="/uk/work/gloves-in-a-bottle/">Gloves in a Bottle</a></h3>
          <p>Редизайн з Figma, наявний застосунок підписок лишився.</p>
          <a href="/uk/work/gloves-in-a-bottle/" aria-label="Відкрити кейс Gloves in a Bottle"><img loading="lazy" decoding="async" src="/images/stores/gloves.webp" width="960" height="600" alt="Головна вітрини Gloves in a Bottle на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Підписки</p>
          <h3><a href="/uk/work/the-lila-code/">The Lila Code</a></h3>
          <p>Вітрина художниці на безкоштовній темі, за референсами клієнта, з підписками.</p>
          <a href="/uk/work/the-lila-code/" aria-label="Відкрити кейс The Lila Code"><img loading="lazy" decoding="async" src="/images/stores/lila.webp" width="960" height="600" alt="Головна вітрини The Lila Code на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Правки теми</p>
          <h3><a href="/uk/work/gala/">Gala</a></h3>
          <p>Додав кілька секцій і поправив уже наявний кастомний код.</p>
          <a href="/uk/work/gala/" aria-label="Відкрити кейс Gala"><img loading="lazy" decoding="async" src="/images/stores/gala.webp" width="960" height="600" alt="Вітрина Gala на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Варіанти</p>
          <h3><a href="/uk/work/alaya-swim/">Alaya Swim</a></h3>
          <p>Підтримка понад 100 варіантів, потім оновлення теми під рідні опції Shopify.</p>
          <a href="/uk/work/alaya-swim/" aria-label="Відкрити кейс Alaya Swim"><img loading="lazy" decoding="async" src="/images/stores/alaya.webp" width="960" height="600" alt="Вітрина Alaya Swim на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Збірка</p>
          <h3><a href="/uk/work/jd-greta/">JD Greta</a></h3>
          <p>З нуля на платній темі. Завантажив товари, налаштував метаполя і фільтри.</p>
          <a href="/uk/work/jd-greta/" aria-label="Відкрити кейс JD Greta"><img loading="lazy" decoding="async" src="/images/stores/jdgreta.webp" width="960" height="600" alt="Вітрина JD Greta на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Сторінка товару</p>
          <h3><a href="/uk/work/elena-honch/">Elena Honch</a></h3>
          <p>Персоналізація на сторінці товару і допродажі.</p>
          <a href="/uk/work/elena-honch/" aria-label="Відкрити кейс Elena Honch"><img loading="lazy" decoding="async" src="/images/stores/elena.webp" width="960" height="600" alt="Вітрина Elena Honch на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Конфігуратор</p>
          <h3><a href="/uk/work/bright-and-shiny/">Bright&amp;Shiny</a></h3>
          <p>Конфігуратор через застосунок і друк замовлення для виробництва.</p>
          <a href="/uk/work/bright-and-shiny/" aria-label="Відкрити кейс Bright and Shiny"><img loading="lazy" decoding="async" src="/images/stores/bright.webp" width="960" height="600" alt="Вітрина Bright and Shiny на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Новий магазин</p>
          <h3><a href="/uk/work/beaconix/">Beaconix</a></h3>
          <p>З нуля за макетом Figma. Додав товари.</p>
          <a href="/uk/work/beaconix/" aria-label="Відкрити кейс Beaconix"><img loading="lazy" decoding="async" src="/images/stores/beaconix.webp" width="960" height="600" alt="Вітрина Beaconix на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">Кастомізація</p>
          <h3><a href="/uk/work/player-mods/">Player mods</a></h3>
          <p>З нуля за Figma, з кастомізацією на сторінці товару.</p>
          <a href="/uk/work/player-mods/" aria-label="Відкрити кейс Player mods"><img loading="lazy" decoding="async" src="/images/stores/mods.webp" width="960" height="600" alt="Вітрина Player mods на Shopify"></a>
        </article>
        <article class="case">
          <p class="case-tag">SEO</p>
          <h3><a href="/uk/work/sunset-fashion-la/">SunsetFashionLA</a></h3>
          <p>З нуля на платній темі, багато SEO-правок від SEO-спеціаліста.</p>
          <a href="/uk/work/sunset-fashion-la/" aria-label="Відкрити кейс SunsetFashionLA"><img loading="lazy" decoding="async" src="/images/stores/sunset.webp" width="960" height="600" alt="Вітрина SunsetFashionLA на Shopify"></a>
        </article>
      </div>
      <div class="work-early">
        <h2>Рання верстка вітрин</h2>
        <p>Ці три проєкти зібрані не на Shopify.</p>
      </div>
      <div class="cases">
        <article class="case">
          <p class="case-tag">Верстка</p>
          <h3><a href="/uk/work/bcaa/">BCAA</a></h3>
          <p>Один із перших великих самостійних проєктів. Зверстав вітрину за Figma.</p>
          <a href="/uk/work/bcaa/" aria-label="Відкрити кейс BCAA"><img loading="lazy" decoding="async" src="/images/stores/bcaa.webp" width="960" height="600" alt="Вітрина магазину спортивного харчування BCAA"></a>
        </article>
        <article class="case">
          <p class="case-tag">Верстка</p>
          <h3><a href="/uk/work/tvorcha/">Tvorcha</a></h3>
          <p>Один із перших великих самостійних проєктів. Зверстав вітрину за Figma.</p>
          <a href="/uk/work/tvorcha/" aria-label="Відкрити кейс Tvorcha"><img loading="lazy" decoding="async" src="/images/stores/tvorcha.webp" width="960" height="600" alt="Вітрина крамниці Tvorcha"></a>
        </article>
        <article class="case">
          <p class="case-tag">Верстка</p>
          <h3><a href="/uk/work/dolce-donna/">DolceDonna</a></h3>
          <p>Один із перших великих самостійних проєктів. Зверстав вітрину за Figma.</p>
          <a href="/uk/work/dolce-donna/" aria-label="Відкрити кейс DolceDonna"><img loading="lazy" decoding="async" src="/images/stores/dolce.webp" width="960" height="600" alt="Вітрина магазину одягу DolceDonna"></a>
        </article>
      </div>
      <div class="work-more">
        <button class="btn" type="button" id="work-more" aria-expanded="false" aria-controls="work-board">Показати ще роботи</button>
      </div>
      </div>
      <p class="cta-row"><a class="btn btn-ghost" href="/uk/work/">Усі роботи</a></p>
    </div>
  </section>

  <section class="section" id="reviews">
    <div class="wrap">
      <div class="reviews-head">
        <h2>Відгуки</h2>
        <p class="reviews-score"><span aria-hidden="true">★★★★★</span> 5.0 з 30 відгуків на Freelancehunt</p>
      </div>
      <div class="quotes">
        <blockquote class="quote">
          <p class="quote-mark" aria-hidden="true">“</p>
          <p class="quote-stars" aria-label="5 із 5">★★★★★</p>
          <p>Дуже дякую за швидку, якісну й відповідальну роботу. Рекомендую розробника — якщо будуть схожі проєкти, працюватиму з ним ще. Усе пояснив зрозуміло і відповів на всі питання, які мене турбували щодо цього проєкту.</p>
          <footer>Freelancehunt · доопрацювання Shopify</footer>
        </blockquote>
        <blockquote class="quote">
          <p class="quote-mark" aria-hidden="true">“</p>
          <p class="quote-stars" aria-label="5 із 5">★★★★★</p>
          <p>Роботу зроблено добре. Після етапу розробки Роман швидко вніс правки й уточнення. Дякую!</p>
          <footer>Freelancehunt · перенесення з WooCommerce на Shopify</footer>
        </blockquote>
        <blockquote class="quote">
          <p class="quote-mark" aria-hidden="true">“</p>
          <p class="quote-stars" aria-label="5 із 5">★★★★★</p>
          <p>Завдання виконано за брифом. Зв’язок був швидкий, результат працює. Підтримка лишилась і після закриття проєкту.</p>
          <footer>Freelancehunt · оновлення Shopify</footer>
        </blockquote>
      </div>
      <p class="cta-row"><a class="proof-link" href="https://freelancehunt.com/freelancer/RomanGalaniuk.html#reviews">Freelancehunt: оцінка 5.0 · 30 відгуків</a></p>
    </div>
  </section>

  <section class="section" id="process">
    <div class="wrap">
      <h2>Чи побачу зміни до того, як вони з’являться в магазині?</h2>
      <ol class="steps">
        <li><span class="step-index">01</span><p>Надішліть посилання на магазин, пошту і що треба змінити. Я дивлюсь швидкість, пошук і те, як покупець знаходить товар, а тоді надсилаю, що знайшов, і оцінку.</p></li>
        <li><span class="step-index">02</span><p>Якщо правки потрібні, домовляємось про обсяг. Рахую в годинах і веду роботу в Git.</p></li>
        <li><span class="step-index">03</span><p>Ви дивитесь роботу на неопублікованій темі, перш ніж вона піде в ефір.</p></li>
      </ol>
    </div>
  </section>

  <section class="section" id="price">
    <div class="wrap">
      <h2>Скільки це коштує?</h2>
      <div class="studio-band">
        <p>Перший розбір сайту й оцінка безкоштовні. Якщо захочете, щоб я вніс зміни, спочатку домовимось про платний обсяг. Зміни в темі можна подивитись на неопублікованому прев’ю, перш ніж вони з’являться в магазині.</p>
      </div>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="wrap">
      <h2>Питання, які ставлять власники магазинів</h2>
      <div class="faq">
        <details>
          <summary>Треба перезбирати весь магазин?</summary>
          <p>Ні. Починаємо з секції, функції або сторінок, яким потрібна робота. Я правлю тему, якою магазин уже користується, і збираю нову, коли цього вимагає дизайн.</p>
        </details>
        <details>
          <summary>Живий магазин зміниться до того, як я подивлюсь роботу?</summary>
          <p>Ні. Ви бачите зміни в темі, яку ще не опублікували.</p>
        </details>
        <details>
          <summary>Що надіслати?</summary>
          <p>Посилання на магазин, пошту і що треба змінити. Якщо дизайн уже є, стане в пригоді файл Figma.</p>
        </details>
        <details>
          <summary>Що безкоштовно, а що платно?</summary>
          <p>Початковий розбір сайту й оцінка безкоштовні. Якщо захочете, щоб я зробив зміни, обсяг погодимо до старту роботи.</p>
        </details>
        <details>
          <summary>Ви тільки збираєте нові магазини?</summary>
          <p>Ні. Я також лагоджу магазини, які вже працюють: повільні сторінки, функції, яких бракує, <a href="/uk/services/shopify-theme-customization/">доопрацювання теми</a>, пошук і технічне SEO.</p>
        </details>
        <details>
          <summary>Який доступ потрібен?</summary>
          <p>Доступ до адмінки Shopify або обліковий запис співробітника, щоб я міг правити тему. Роботу ви дивитесь на неопублікованій темі, перш ніж вона піде в ефір.</p>
        </details>
        <details>
          <summary>Що після запуску?</summary>
          <p>Коли магазин уже працює, можу й далі його підтримувати: додавати функції і виправляти помилки.</p>
        </details>
        <details>
          <summary>Ви працюєте з ШІ?</summary>
          <p>Так. Упорядковую дані товарів і використовую ШІ для чернеток і масової роботи з каталогом. Людина перевіряє факти, перш ніж щось з’явиться на сайті.</p>
        </details>
        <details>
          <summary>Як спілкуємось?</summary>
          <p>Поштою. Надішліть посилання на магазин, свою пошту і що треба змінити — я відповім на цей лист.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="section" id="about">
    <div class="wrap">
      <h2>Про мене</h2>
      <div class="studio-band about-band">
        <p>Я Роман, Shopify-розробник з України. Працюю з живими магазинами Shopify і новими збірками для брендів у ЄС і США: теми з Figma, конфігуратори, пошук за сумісністю, перенесення на Shopify з іншої CMS, швидкість і технічне SEO. Пишу на Liquid, JavaScript, HTML і CSS і можу зібрати невеликий власний застосунок Shopify, коли жоден готовий не підходить. Працюю українською, англійською і російською.</p>
        <p class="cta-row"><a class="btn btn-ghost" href="/uk/about/">Про Романа Галанюка</a></p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="studio-band">
        <h2>Для студій</h2>
        <p>Потрібен Shopify-розробник на частину збірки? На Clixo я робив секції вітрини разом із менеджером проєкту, дизайнером і ще одним розробником.</p>
        <p class="cta-row"><a class="btn btn-ghost" href="/uk/studios/">Як я працюю зі студіями</a></p>
      </div>
    </div>
  </section>

  <section class="section" id="contact">
    <span class="glass-tile glass-tile-9" aria-hidden="true"></span>
    <div class="wrap close">
      <h2>Надішліть посилання на магазин</h2>
      <p class="offer">Надішліть посилання, пошту і що хочете змінити. Протягом 24 годин відповім безкоштовним розбором сайту й оцінкою.</p>
      <p class="contact-email">Пошта: <a href="mailto:romangalanuk@gmail.com">romangalanuk@gmail.com</a> · <button class="email-copy" type="button">Скопіювати пошту</button></p>
      <form class="contact-form" action="https://formspree.io/f/mdezwnko" method="POST">
        <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label>Посилання на магазин
          <input name="store" type="text" inputmode="url" autocomplete="url" required placeholder="https://yourstore.com">
        </label>
        <label>Ваша пошта
          <input name="email" type="email" autocomplete="email" required placeholder="you@store.com">
        </label>
        <label>Що треба змінити
          <textarea name="change" rows="4" required placeholder="Повільні сторінки, бракує функції або треба змінити тему"></textarea>
        </label>
        <button class="btn" type="submit">Надіслати</button>
        <p class="form-status" role="status" hidden></p>
      </form>
    </div>
  </section>
</main>`
};
