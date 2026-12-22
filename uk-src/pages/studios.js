const { form } = require("../emit");

module.exports = {
  title: "Фриланс Shopify-розробник для ecommerce-студій",
  description: "Надішліть посилання на Figma або список задач у Shopify. Роман Галанюк збирає теми або бере призначені секції на перевірку в неопублікованій темі.",
  path: "/uk/studios/",
  nav: "studios",
  ctaLabel: "Надіслати бриф",
  dockLabel: "Надіслати бриф",
  jsonld: `{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": "https://romangalaniuk.com/uk/studios/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Роман Галанюк", "item": "https://romangalaniuk.com/uk/" },
          { "@type": "ListItem", "position": 2, "name": "Студіям", "item": "https://romangalaniuk.com/uk/studios/" }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://romangalaniuk.com/uk/studios/#service",
        "name": "Shopify-розробка для ecommerce-студій",
        "serviceType": "Shopify-розробка для ecommerce-студій",
        "description": "Shopify-розробка для ecommerce-студій. Надішліть посилання на Figma або список задач. Роботу можна подивитись на неопублікованій темі.",
        "url": "https://romangalaniuk.com/uk/studios/",
        "provider": { "@id": "https://romangalaniuk.com/#roman" },
        "areaServed": "ЄС і США"
      }
    ]
  }`,
  main: `<main class="doc"><div class="wrap">
  <p class="crumb"><a href="/uk/">Роман Галанюк</a> · Студіям</p>
  <h1>Shopify-розробка для ecommerce-студій</h1>
  <div class="prose">
    <section><h2>Де я в команді</h2><p>Можу зібрати тему з Figma або взяти набір секцій вітрини. Дивіться <a class="inline-link" href="/uk/services/figma-to-shopify/">розробку теми Shopify з Figma</a>. 150+ проєктів, разом із дрібними правками. Рейтинг на Freelancehunt: 5.0 з 30 відгуків.</p></section>
    <section><h2>Що надіслати до старту</h2><p>Дайте макет Figma, набір секцій або список змін до поточної теми. Якщо магазин уже живий — посилання на нього. Якщо ні — посилання на Figma або список задач. Напишіть, хто ставить роботу і хто приймає прев’ю.</p>
    <p>Беру задачі від вашого менеджера проєкту або напряму від клієнта, домовляюсь про обсяг і веду роботу в Git. Ваш рев’юер може перевірити результат на неопублікованій темі.</p></section>
    <section><h2>Як я працював з командою Clixo</h2><p>На Clixo студія лишила собі клієнта і дизайн. Я зібрав призначені секції вітрини разом із менеджером проєкту, дизайнером і ще одним розробником.</p>
    <p>Задачі надсилав менеджер. За Figma я зібрав ці секції в темі і не забирав роботу іншого розробника. Команда звіряла секції з фреймами Figma на неопублікованій темі. Правки QA по моїх секціях лишались на цьому прев’ю. Для схожої передачі надішліть секції, фрейми, сторінку, де кожна секція стоїть, і ім’я людини, яка приймає прев’ю.</p></section>
    <section><h2>Що можна віддати</h2>
      <ul>
        <li>Тему з Figma або чіткий набір секцій. Дивіться <a class="inline-link" href="/uk/services/figma-to-shopify/">розробку теми Shopify з Figma</a>.</li>
        <li>Зміни в живій темі: секція, функція на сторінці товару або вже наявний кастомний код. Дивіться <a class="inline-link" href="/uk/services/shopify-theme-customization/">доопрацювання теми</a>.</li>
        <li>Список задач від менеджера проєкту або напряму від клієнта, з тим, хто приймає прев’ю.</li>
      </ul>
      <p>Працюю в Git. Ваш рев’юер дивиться неопубліковану тему. Стосунки з клієнтом лишаються в студії.</p>
      <p><a class="inline-link" href="/uk/work/clixo/">Кейс Clixo</a> · <a class="inline-link" href="/uk/services/shopify-theme-customization/">Правки живої теми</a> · <a class="inline-link" href="/uk/work/carvion-auto/">Нова тема Carvion Auto</a> · <a class="inline-link" href="/uk/about/">Про Романа Галанюка</a></p>
    </section>
    <section>
      <h2>Питання від студій</h2>
      <h3>Можете взяти частину збірки?</h3>
      <p>Так. На Clixo моєю частиною були призначені секції вітрини. Студія лишила собі клієнта і дизайн, а інший розробник — свою частину теми.</p>
      <h3>Від кого берете задачі?</h3>
      <p>Від вашого менеджера проєкту або напряму від клієнта. Напишіть, хто ставить роботу і хто приймає прев’ю.</p>
      <h3>Як віддаєте роботу назад?</h3>
      <p>На неопублікованій темі, через Git. Рев’юер звіряє секцію з фреймом Figma або перевіряє зміну, названу в задачі, перш ніж її опублікують.</p>
    </section>${form({
      optional: true,
      heading: "Надішліть бриф",
      offer: "Протягом 24 годин відповім безкоштовним розбором брифа й оцінкою.",
      storeLabel: "Посилання на магазин, якщо він уже живий",
      emailPlaceholder: "you@studio.com",
      changeLabel: "Що зібрати",
      changePlaceholder: "Посилання на Figma, секції або зміни в темі"
    })}
  </div>
</div></main>`
};
