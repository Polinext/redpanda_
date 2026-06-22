const {
  useState,
  useEffect
} = React;
const translations = {
  "Главная": "Home",
  "Страховка": "Insurance",
  "Баллы": "Points",
  "Услуги": "Services",
  "Ещё": "More",
  "Добро пожаловать в Red Panda Club": "Welcome to Red Panda Club",
  "Привет, Анна": "Hi, Anna",
  "Активна": "Active",
  "Моя страховка": "My insurance",
  "Осталось": "Remaining",
  "91 день": "91 days",
  "Продлить страховку": "Renew insurance",
  "Быстрые действия": "Quick actions",
  "Записаться к врачу": "Book a doctor",
  "Заказать перевод": "Order a translation",
  "Справка из банка": "Bank certificate",
  "Консультация по визе": "Visa consultation",
  "Ваши документы": "Your documents",
  "1 актуальный": "1 valid document",
  "Тип визы": "Visa type",
  "Студенческая виза": "Student visa",
  "Актуально до 30.09.2026": "Valid until 30.09.2026",
  "Подходит для обучения в Чехии. Для продления важно подтвердить обучение, проживание, финансы и медицинскую страховку.": "Suitable for studying in the Czech Republic. To renew it, you need proof of studies, accommodation, finances and medical insurance.",
  "Список документов для продления": "Renewal document checklist",
  "Для продления понадобятся:": "Documents required for renewal:",
  "Заполненная зелёная анкета": "Completed green application form",
  "Подтверждение об обучении": "Proof of studies",
  "Подтверждение о проживании": "Proof of accommodation",
  "Справка из банка: минимум 100 000 Kč": "Bank certificate: minimum 100,000 Kč",
  "Оплата налогового сбора: 2 500 Kč": "Administrative fee: 2,500 Kč",
  "Баланс Red Panda Club": "Red Panda Club balance",
  "баллов": "points",
  "Ещё 200 до Silver": "200 more to Silver",
  "Скидки у партнёров": "Partner discounts",
  "Кафе, фитнес, красота и другое": "Cafés, fitness, beauty and more",
  "до": "up to",
  "Моя страховка": "My insurance",
  "Договор № 3467902": "Policy No. 3467902",
  "Комплексная медицинская страховка": "Comprehensive medical insurance",
  "Действует ещё": "Valid for another",
  "Информация о полисе": "Policy information",
  "Компания": "Company",
  "Тип страховки": "Insurance plan",
  "Номер договора": "Policy number",
  "Дата начала": "Start date",
  "Дата окончания": "End date",
  "Ещё есть время для продления!": "There is still time to renew!",
  "Оформите заранее, чтобы сохранить непрерывное покрытие.": "Renew in advance to keep continuous coverage.",
  "Что входит в мой тариф": "What my plan includes",
  "Бесплатное лечение в Dobro Clinic": "Free treatment at Dobro Clinic",
  "Помощь с записью к врачу": "Help booking a doctor",
  "Визовая консультация": "Visa consultation",
  "Продлить": "Renew",
  "Связаться с менеджером": "Contact a manager",
  "Баллы и привилегии": "Points and benefits",
  "Ваш баланс": "Your balance",
  "Статус:": "Status:",
  "200 до Silver": "200 to Silver",
  "Как работают баллы": "How points work",
  "Повышают ваш уровень": "Increase your level",
  "Чем выше уровень, тем больше скидка у партнёров": "The higher your level, the bigger your partner discount",
  "Экономят на следующей страховке": "Save on your next insurance",
  "Накопленные баллы можно списать при продлении": "Use accumulated points when renewing",
  "ГЛАВНАЯ ПРИВИЛЕГИЯ": "MAIN BENEFIT",
  "Оплатите баллами": "Pay with points",
  "до 50%": "up to 50%",
  "стоимости следующей страховки": "of your next insurance",
  "Продлевайте страховку выгоднее с накопленными баллами Red Panda Club.": "Save on renewal with your Red Panda Club points.",
  "Уровни и скидки у партнёров": "Levels and partner discounts",
  "от 5 000": "from 5,000",
  "от 10 000": "from 10,000",
  "от 20 000": "from 20,000",
  "у партнёров": "at partners",
  "Ваш уровень": "Your level",
  "Как получить баллы": "How to earn points",
  "Покупка страховки на год": "Annual insurance purchase",
  "Обращение в клинику через Red Panda": "Clinic visit through Red Panda",
  "Перевод документов": "Document translation",
  "Приведи друга": "Refer a friend",
  "Получить реферальную ссылку": "Get referral link",
  "Ссылка скопирована": "Link copied",
  "Партнёры клуба": "Club partners",
  "Привилегии рядом с вами": "Benefits near you",
  "Больше страховки.": "More than insurance.",
  "Больше жизни.": "More life.",
  "Кафе": "Café",
  "Кофе и завтраки в любимом месте": "Coffee and breakfast at your favorite place",
  "Фитнес-центр": "Fitness center",
  "Тренировки и wellness": "Fitness and wellness",
  "Салон красоты": "Beauty salon",
  "Уход за собой в Праге": "Self-care in Prague",
  "Школа вокала": "Vocal school",
  "Раскройте свой голос": "Discover your voice",
  "Кальянная": "Hookah lounge",
  "Вечерний отдых с друзьями": "Evening with friends",
  "Доступно только при активной страховке": "Available only with active insurance",
  "Помогаем решать важные дела": "We help with important matters",
  "Всё сложное": "All the hard things",
  "берём на себя": "are on us",
  "Отстоять очередь в MVČR": "Queue at MVČR",
  "Сохраним ваше время и займём очередь заранее": "We save your time and queue in advance",
  "от 1 500 Kč": "from 1,500 Kč",
  "Поможем получить нужную справку для визы": "We help obtain the bank certificate for your visa",
  "от 700 Kč": "from 700 Kč",
  "Официальный перевод на чешский язык": "Official translation into Czech",
  "от 450 Kč": "from 450 Kč",
  "Разберём вашу ситуацию с экспертом": "Review your case with an expert",
  "Запись к врачу": "Doctor appointment",
  "Подберём клинику и удобное время": "We find a clinic and convenient time",
  "Бесплатно": "Free",
  "Проверка документов": "Document check",
  "Проверим пакет перед подачей": "We check your documents before submission",
  "от 1 200 Kč": "from 1,200 Kč",
  "Заказать": "Order",
  "Новая заявка": "New request",
  "Комментарий": "Comment",
  "Расскажите подробнее, чем помочь...": "Tell us how we can help...",
  "Отправить заявку": "Send request",
  "Обычно отвечаем в течение 10 минут": "We usually reply within 10 minutes",
  "Заявка отправлена": "Request sent",
  "Менеджер Red Panda скоро свяжется с вами в Telegram.": "A Red Panda manager will contact you in Telegram soon.",
  "Готово": "Done",
  "Помощь": "Help",
  "Ответы на частые вопросы": "Answers to common questions",
  "Не нашли ответ?": "Could not find an answer?",
  "Мы рядом и готовы помочь": "We are here to help",
  "Написать": "Message us",
  "Частые вопросы": "Frequently asked questions",
  "Как продлить страховку?": "How do I renew my insurance?",
  "Откройте экран «Страховка» и нажмите «Продлить». Менеджер уточнит данные и предложит подходящие варианты.": "Open the Insurance screen and tap Renew. A manager will confirm your details and suggest suitable options.",
  "Какие документы нужны для продления визы?": "What documents are needed for visa renewal?",
  "Список зависит от типа визы. Для студенческой визы обычно нужны анкета, подтверждения обучения и проживания, справка из банка и страховка.": "The list depends on your visa type. A student visa usually requires an application, proof of studies and accommodation, a bank certificate and insurance.",
  "Как использовать баллы?": "How can I use points?",
  "Баллами можно оплатить до 50% стоимости страховки или получить скидку на услуги Red Panda.": "Points can cover up to 50% of your insurance or provide discounts on Red Panda services.",
  "Как получить скидку у партнёра?": "How do I get a partner discount?",
  "Покажите активную страховку и ваш уровень Red Panda Club в приложении.": "Show your active insurance and Red Panda Club level in the app.",
  "Что делать, если страховка закончилась?": "What if my insurance has expired?",
  "Напишите менеджеру как можно скорее. Мы поможем оформить новый полис и проверим риски для визы.": "Contact a manager as soon as possible. We will help arrange a new policy and assess visa risks.",
  "Партнёры Red Panda Club": "Red Panda Club partners",
  "Смотреть скидки и привилегии": "View discounts and benefits"
};
const reverseTranslations = Object.fromEntries(Object.entries(translations).map(([ru, en]) => [en, ru]));
const czechTranslations = {
  "Главная": "Domů",
  "Страховка": "Pojištění",
  "Баллы": "Body",
  "Услуги": "Služby",
  "Ещё": "Více",
  "Добро пожаловать в Red Panda Club": "Vítejte v Red Panda Club",
  "Привет, Анна": "Ahoj, Anno",
  "Активна": "Aktivní",
  "Моя страховка": "Moje pojištění",
  "Осталось": "Zbývá",
  "91 день": "91 dní",
  "Продлить страховку": "Prodloužit pojištění",
  "Быстрые действия": "Rychlé akce",
  "Записаться к врачу": "Objednat se k lékaři",
  "Заказать перевод": "Objednat překlad",
  "Справка из банка": "Potvrzení z banky",
  "Консультация по визе": "Vízová konzultace",
  "Ваши документы": "Vaše dokumenty",
  "1 актуальный": "1 platný dokument",
  "Тип визы": "Typ víza",
  "Студенческая виза": "Studentské vízum",
  "Актуально до 30.09.2026": "Platné do 30.09.2026",
  "Подходит для обучения в Чехии. Для продления важно подтвердить обучение, проживание, финансы и медицинскую страховку.": "Vhodné pro studium v Česku. Pro prodloužení je nutné doložit studium, ubytování, finance a zdravotní pojištění.",
  "Список документов для продления": "Seznam dokumentů k prodloužení",
  "Для продления понадобятся:": "K prodloužení budete potřebovat:",
  "Заполненная зелёная анкета": "Vyplněný zelený formulář",
  "Подтверждение об обучении": "Potvrzení o studiu",
  "Подтверждение о проживании": "Doklad o ubytování",
  "Справка из банка: минимум 100 000 Kč": "Potvrzení z banky: minimálně 100 000 Kč",
  "Оплата налогового сбора: 2 500 Kč": "Správní poplatek: 2 500 Kč",
  "Баланс Red Panda Club": "Zůstatek Red Panda Club",
  "баллов": "bodů",
  "Ещё 200 до Silver": "Ještě 200 do Silver",
  "Скидки у партнёров": "Slevy u partnerů",
  "Кафе, фитнес, красота и другое": "Kavárny, fitness, krása a další",
  "до": "až",
  "Договор № 3467902": "Smlouva č. 3467902",
  "Комплексная медицинская страховка": "Komplexní zdravotní pojištění",
  "Действует ещё": "Platí ještě",
  "Информация о полисе": "Informace o pojistce",
  "Компания": "Společnost",
  "Тип страховки": "Typ pojištění",
  "Номер договора": "Číslo smlouvy",
  "Дата начала": "Datum začátku",
  "Дата окончания": "Datum konce",
  "Ещё есть время для продления!": "Stále je čas na prodloužení!",
  "Оформите заранее, чтобы сохранить непрерывное покрытие.": "Prodloužení vyřiďte předem, aby pojištění plynule pokračovalo.",
  "Что входит в мой тариф": "Co obsahuje můj tarif",
  "Бесплатное лечение в Dobro Clinic": "Bezplatná léčba v Dobro Clinic",
  "Помощь с записью к врачу": "Pomoc s objednáním k lékaři",
  "Визовая консультация": "Vízová konzultace",
  "Продлить": "Prodloužit",
  "Связаться с менеджером": "Kontaktovat manažera",
  "Баллы и привилегии": "Body a výhody",
  "Ваш баланс": "Váš zůstatek",
  "Статус:": "Status:",
  "200 до Silver": "200 do Silver",
  "Как работают баллы": "Jak body fungují",
  "Повышают ваш уровень": "Zvyšují vaši úroveň",
  "Чем выше уровень, тем больше скидка у партнёров": "Čím vyšší úroveň, tím větší sleva u partnerů",
  "Экономят на следующей страховке": "Ušetří na příštím pojištění",
  "Накопленные баллы можно списать при продлении": "Nasbírané body lze použít při prodloužení",
  "ГЛАВНАЯ ПРИВИЛЕГИЯ": "HLAVNÍ VÝHODA",
  "Оплатите баллами": "Zaplaťte body",
  "до 50%": "až 50 %",
  "стоимости следующей страховки": "ceny příštího pojištění",
  "Продлевайте страховку выгоднее с накопленными баллами Red Panda Club.": "Prodlužte pojištění výhodněji s body Red Panda Club.",
  "Уровни и скидки у партнёров": "Úrovně a slevy u partnerů",
  "от 5 000": "od 5 000",
  "от 10 000": "od 10 000",
  "от 20 000": "od 20 000",
  "у партнёров": "u partnerů",
  "Ваш уровень": "Vaše úroveň",
  "Как получить баллы": "Jak získat body",
  "Покупка страховки на год": "Nákup ročního pojištění",
  "Обращение в клинику через Red Panda": "Návštěva kliniky přes Red Panda",
  "Перевод документов": "Překlad dokumentů",
  "Приведи друга": "Doporučte kamaráda",
  "Получить реферальную ссылку": "Získat doporučovací odkaz",
  "Ссылка скопирована": "Odkaz zkopírován",
  "Партнёры клуба": "Partneři klubu",
  "Привилегии рядом с вами": "Výhody ve vašem okolí",
  "Больше страховки.": "Více než pojištění.",
  "Больше жизни.": "Více života.",
  "Кафе": "Kavárna",
  "Кофе и завтраки в любимом месте": "Káva a snídaně na oblíbeném místě",
  "Фитнес-центр": "Fitness centrum",
  "Тренировки и wellness": "Trénink a wellness",
  "Салон красоты": "Kosmetický salon",
  "Уход за собой в Праге": "Péče o sebe v Praze",
  "Школа вокала": "Pěvecká škola",
  "Раскройте свой голос": "Objevte svůj hlas",
  "Кальянная": "Vodní dýmka",
  "Вечерний отдых с друзьями": "Večerní odpočinek s přáteli",
  "Доступно только при активной страховке": "Dostupné pouze s aktivním pojištěním",
  "Помогаем решать важные дела": "Pomáháme řešit důležité věci",
  "Всё сложное": "Vše složité",
  "берём на себя": "vyřešíme za vás",
  "Отстоять очередь в MVČR": "Vystát frontu na MVČR",
  "Сохраним ваше время и займём очередь заранее": "Ušetříme váš čas a vystojíme frontu",
  "от 1 500 Kč": "od 1 500 Kč",
  "Поможем получить нужную справку для визы": "Pomůžeme získat potvrzení pro vízum",
  "от 700 Kč": "od 700 Kč",
  "Официальный перевод на чешский язык": "Úřední překlad do češtiny",
  "от 450 Kč": "od 450 Kč",
  "Разберём вашу ситуацию с экспертом": "Probereme váš případ s odborníkem",
  "Запись к врачу": "Objednání k lékaři",
  "Подберём клинику и удобное время": "Najdeme kliniku a vhodný termín",
  "Бесплатно": "Zdarma",
  "Проверка документов": "Kontrola dokumentů",
  "Проверим пакет перед подачей": "Zkontrolujeme dokumenty před podáním",
  "от 1 200 Kč": "od 1 200 Kč",
  "Заказать": "Objednat",
  "Новая заявка": "Nová žádost",
  "Комментарий": "Komentář",
  "Расскажите подробнее, чем помочь...": "Napište podrobněji, jak vám můžeme pomoci...",
  "Отправить заявку": "Odeslat žádost",
  "Обычно отвечаем в течение 10 минут": "Obvykle odpovídáme do 10 minut",
  "Заявка отправлена": "Žádost odeslána",
  "Менеджер Red Panda скоро свяжется с вами в Telegram.": "Manažer Red Panda vás brzy kontaktuje na Telegramu.",
  "Готово": "Hotovo",
  "Помощь": "Pomoc",
  "Ответы на частые вопросы": "Odpovědi na časté otázky",
  "Не нашли ответ?": "Nenašli jste odpověď?",
  "Мы рядом и готовы помочь": "Jsme tu a rádi pomůžeme",
  "Написать": "Napsat",
  "Частые вопросы": "Časté otázky",
  "Как продлить страховку?": "Jak prodloužit pojištění?",
  "Откройте экран «Страховка» и нажмите «Продлить». Менеджер уточнит данные и предложит подходящие варианты.": "Otevřete obrazovku Pojištění a klikněte na Prodloužit. Manažer ověří údaje a nabídne vhodné možnosti.",
  "Какие документы нужны для продления визы?": "Jaké dokumenty jsou potřeba k prodloužení víza?",
  "Список зависит от типа визы. Для студенческой визы обычно нужны анкета, подтверждения обучения и проживания, справка из банка и страховка.": "Seznam závisí na typu víza. Pro studentské vízum je obvykle potřeba formulář, potvrzení o studiu a ubytování, potvrzení z banky a pojištění.",
  "Как использовать баллы?": "Jak použít body?",
  "Баллами можно оплатить до 50% стоимости страховки или получить скидку на услуги Red Panda.": "Body lze zaplatit až 50 % ceny pojištění nebo získat slevu na služby Red Panda.",
  "Как получить скидку у партнёра?": "Jak získat slevu u partnera?",
  "Покажите активную страховку и ваш уровень Red Panda Club в приложении.": "Ukažte v aplikaci aktivní pojištění a svou úroveň Red Panda Club.",
  "Что делать, если страховка закончилась?": "Co dělat, když pojištění skončilo?",
  "Напишите менеджеру как можно скорее. Мы поможем оформить новый полис и проверим риски для визы.": "Co nejdříve napište manažerovi. Pomůžeme zařídit novou pojistku a ověřit rizika pro vízum.",
  "Партнёры Red Panda Club": "Partneři Red Panda Club",
  "Смотреть скидки и привилегии": "Zobrazit slevy a výhody"
};
const reverseCzechTranslations = Object.fromEntries(Object.entries(czechTranslations).map(([ru, cz]) => [cz, ru]));
function translateTree(root, lang) {
  const target = lang === "EN" ? translations : lang === "CZ" ? czechTranslations : {};
  const toRussian = {
    ...reverseTranslations,
    ...reverseCzechTranslations
  };
  const translateValue = value => {
    const russian = translations[value] || czechTranslations[value] ? value : toRussian[value] || value;
    return lang === "RU" ? russian : target[russian] || value;
  };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while (node = walker.nextNode()) {
    const raw = node.nodeValue || "";
    const trimmed = raw.trim();
    const translated = translateValue(trimmed);
    if (translated !== trimmed) node.nodeValue = raw.replace(trimmed, translated);
  }
  if (root instanceof HTMLElement) {
    root.querySelectorAll("[placeholder]").forEach(element => {
      const value = element.getAttribute("placeholder") || "";
      const translated = translateValue(value);
      if (translated !== value) element.setAttribute("placeholder", translated);
    });
  }
}
const Icon = ({
  name,
  size = 20
}) => {
  const icons = {
    home: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 11.5 12 4l9 7.5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5.5 10v10h13V10"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M9.5 20v-6h5v6"
    })),
    shield: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 3 5 6v5c0 4.7 2.8 8 7 10 4.2-2 7-5.3 7-10V6l-7-3Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m9 12 2 2 4-4"
    })),
    gift: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "9",
      width: "16",
      height: "11",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 9v11M3 9h18v4H3zM12 9H8.5A2.5 2.5 0 1 1 11 6.5L12 9Zm0 0h3.5A2.5 2.5 0 1 0 13 6.5L12 9Z"
    })),
    grid: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "4",
      width: "6",
      height: "6",
      rx: "1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "4",
      width: "6",
      height: "6",
      rx: "1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "4",
      y: "14",
      width: "6",
      height: "6",
      rx: "1"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "14",
      y: "14",
      width: "6",
      height: "6",
      rx: "1"
    })),
    menu: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M5 7h14M5 12h14M5 17h14"
    })),
    chevron: /*#__PURE__*/React.createElement("path", {
      d: "m9 6 6 6-6 6"
    }),
    check: /*#__PURE__*/React.createElement("path", {
      d: "m5 12 4 4L19 6"
    }),
    clock: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 8v4l3 2"
    })),
    user: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "8",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 20c.7-4 3-6 7-6s6.3 2 7 6"
    })),
    doctor: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14M5 12h14"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    })),
    doc: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M7 3h7l4 4v14H7z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 3v5h5M10 13h5M10 17h5"
    })),
    chat: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M5 18 3 21l4-1a9 9 0 1 0-2-2Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 12h.01M12 12h.01M16 12h.01"
    })),
    star: /*#__PURE__*/React.createElement("path", {
      d: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"
    }),
    close: /*#__PURE__*/React.createElement("path", {
      d: "M6 6l12 12M18 6 6 18"
    }),
    send: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "m4 4 17 8-17 8 3-8-3-8Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M7 12h14"
    })),
    back: /*#__PURE__*/React.createElement("path", {
      d: "m15 18-6-6 6-6"
    }),
    info: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 11v5M12 8h.01"
    })),
    cafe: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 11h2a2 2 0 0 1 0 4h-2M8 5c0 1 1 1 1 2M12 4c0 1 1 1 1 2"
    })),
    fitness: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"
    })),
    beauty: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m18 16 .7 2.3L21 19l-2.3.7L18 22l-.7-2.3L15 19l2.3-.7L18 16Z"
    })),
    music: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M9 18V6l10-2v12"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "6.5",
      cy: "18",
      r: "2.5"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "16.5",
      cy: "16",
      r: "2.5"
    })),
    lounge: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M6 17c-2-1-3-3-3-5 0-3 2-5 5-5 1-3 4-4 6-3 2 1 3 2 3 4 3 0 5 2 5 5 0 2-1 3-3 4H6Z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M8 20h8"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, icons[name]);
};
const PandaLogo = () => /*#__PURE__*/React.createElement("img", {
  className: "company-logo",
  src: "./assets/red-panda-logo.svg",
  alt: "Red Panda"
});
const Progress = ({
  value = 96
}) => /*#__PURE__*/React.createElement("div", {
  className: "progress-track"
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: `${value}%`
  }
}));
const PageHeader = ({
  title,
  onBack,
  subtitle
}) => /*#__PURE__*/React.createElement("header", {
  className: "page-header"
}, /*#__PURE__*/React.createElement("button", {
  className: "icon-button",
  onClick: onBack
}, /*#__PURE__*/React.createElement(Icon, {
  name: "back"
})), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, title), subtitle && /*#__PURE__*/React.createElement("p", null, subtitle)), /*#__PURE__*/React.createElement("button", {
  className: "avatar"
}, "\u0410"));
const Button = ({
  children,
  variant = "primary",
  onClick
}) => /*#__PURE__*/React.createElement("button", {
  className: `action-button ${variant}`,
  onClick: onClick
}, children, /*#__PURE__*/React.createElement(Icon, {
  name: "chevron",
  size: 17
}));
const BottomNav = ({
  screen,
  setScreen
}) => {
  const items = [["home", "home", "Главная"], ["insurance", "shield", "Страховка"], ["points", "gift", "Баллы"], ["services", "grid", "Услуги"], ["faq", "menu", "Ещё"]];
  return /*#__PURE__*/React.createElement("nav", {
    className: "bottom-nav"
  }, items.map(([id, icon, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: screen === id ? "active" : "",
    onClick: () => setScreen(id)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon
  }), /*#__PURE__*/React.createElement("span", null, label))));
};
function Home({
  setScreen
}) {
  const [visaOpen, setVisaOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "page home-page"
  }, /*#__PURE__*/React.createElement("header", {
    className: "top-header"
  }, /*#__PURE__*/React.createElement(PandaLogo, null), /*#__PURE__*/React.createElement("div", {
    className: "header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "avatar"
  }, "\u0410"))), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "welcome"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", null, "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 Red Panda Club"), /*#__PURE__*/React.createElement("h1", null, "\u041F\u0440\u0438\u0432\u0435\u0442, \u0410\u043D\u043D\u0430 ", /*#__PURE__*/React.createElement("span", null, "\uD83D\uDC4B"))), /*#__PURE__*/React.createElement("button", {
    className: "notify-dot"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chat"
  }))), /*#__PURE__*/React.createElement("section", {
    className: "hero-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-card-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "status-pill"
  }, /*#__PURE__*/React.createElement("i", null), " \u0410\u043A\u0442\u0438\u0432\u043D\u0430"), /*#__PURE__*/React.createElement("div", {
    className: "hero-brand"
  }, "MAXIMA ", /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hero-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 31
  })), /*#__PURE__*/React.createElement("p", null, "\u041C\u043E\u044F \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430"), /*#__PURE__*/React.createElement("h2", null, "Maxima Comprehensive"), /*#__PURE__*/React.createElement("div", {
    className: "date-row"
  }, /*#__PURE__*/React.createElement("span", null, "12.09.2025"), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("span", null, "11.09.2026")), /*#__PURE__*/React.createElement("div", {
    className: "remaining"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ", /*#__PURE__*/React.createElement("b", null, "91 \u0434\u0435\u043D\u044C"))), /*#__PURE__*/React.createElement("strong", null, "75%")), /*#__PURE__*/React.createElement("div", {
    className: "hero-progress"
  }, /*#__PURE__*/React.createElement("span", null)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen("insurance")
  }, "\u041F\u0440\u043E\u0434\u043B\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0443 ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevron",
    size: 17
  }))), /*#__PURE__*/React.createElement("button", {
    className: "quick-trigger",
    onClick: () => setQuickOpen(!quickOpen)
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "grid"
  })), /*#__PURE__*/React.createElement("b", null, "\u0411\u044B\u0441\u0442\u0440\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron"
  })), quickOpen && /*#__PURE__*/React.createElement("div", {
    className: "quick-grid reveal"
  }, [["doctor", "Записаться к врачу"], ["doc", "Заказать перевод"], ["gift", "Справка из банка"], ["chat", "Консультация по визе"]].map(([i, t]) => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setScreen("services")
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: i
  })), /*#__PURE__*/React.createElement("span", null, t)))), /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h2", null, "\u0412\u0430\u0448\u0438 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B"), /*#__PURE__*/React.createElement("span", null, "1 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439")), /*#__PURE__*/React.createElement("section", {
    className: "white-card visa-card"
  }, /*#__PURE__*/React.createElement("button", {
    className: "card-main",
    onClick: () => setVisaOpen(!visaOpen)
  }, /*#__PURE__*/React.createElement("i", {
    className: "soft-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "doc"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "\u0422\u0438\u043F \u0432\u0438\u0437\u044B"), /*#__PURE__*/React.createElement("strong", null, "\u0421\u0442\u0443\u0434\u0435\u043D\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0438\u0437\u0430"), /*#__PURE__*/React.createElement("em", null, "\u0410\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u043E \u0434\u043E 30.09.2026")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron"
  })), visaOpen && /*#__PURE__*/React.createElement("div", {
    className: "details reveal"
  }, /*#__PURE__*/React.createElement("p", null, "\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u044F \u0432 \u0427\u0435\u0445\u0438\u0438. \u0414\u043B\u044F \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F \u0432\u0430\u0436\u043D\u043E \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435, \u043F\u0440\u043E\u0436\u0438\u0432\u0430\u043D\u0438\u0435, \u0444\u0438\u043D\u0430\u043D\u0441\u044B \u0438 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u0443\u044E \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0443."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => setDocsOpen(!docsOpen)
  }, "\u0421\u043F\u0438\u0441\u043E\u043A \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F")), docsOpen && /*#__PURE__*/React.createElement("div", {
    className: "document-list reveal"
  }, /*#__PURE__*/React.createElement("h3", null, "\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u044F\u0442\u0441\u044F:"), ["Заполненная зелёная анкета", "Подтверждение об обучении", "Подтверждение о проживании", "Справка из банка: минимум 100 000 Kč", "Оплата налогового сбора: 2 500 Kč"].map((x, i) => /*#__PURE__*/React.createElement("div", {
    key: x
  }, /*#__PURE__*/React.createElement("b", null, i + 1), /*#__PURE__*/React.createElement("span", null, x))))), /*#__PURE__*/React.createElement("section", {
    className: "points-preview",
    onClick: () => setScreen("points")
  }, /*#__PURE__*/React.createElement("div", {
    className: "points-top"
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "star"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "\u0411\u0430\u043B\u0430\u043D\u0441 Red Panda Club"), /*#__PURE__*/React.createElement("strong", null, "4 800 ", /*#__PURE__*/React.createElement("em", null, "\u0431\u0430\u043B\u043B\u043E\u0432"))), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron"
  })), /*#__PURE__*/React.createElement(Progress, null), /*#__PURE__*/React.createElement("div", {
    className: "progress-label"
  }, /*#__PURE__*/React.createElement("span", null, "Bronze"), /*#__PURE__*/React.createElement("b", null, "\u0415\u0449\u0451 200 \u0434\u043E Silver"), /*#__PURE__*/React.createElement("span", null, "Silver"))), /*#__PURE__*/React.createElement("button", {
    className: "partner-banner",
    onClick: () => setScreen("partners")
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "RED PANDA CLUB"), /*#__PURE__*/React.createElement("strong", null, "\u0421\u043A\u0438\u0434\u043A\u0438 \u0443 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432"), /*#__PURE__*/React.createElement("em", null, "\u041A\u0430\u0444\u0435, \u0444\u0438\u0442\u043D\u0435\u0441, \u043A\u0440\u0430\u0441\u043E\u0442\u0430 \u0438 \u0434\u0440\u0443\u0433\u043E\u0435")), /*#__PURE__*/React.createElement("div", null, "\u0434\u043E ", /*#__PURE__*/React.createElement("b", null, "20%")))));
}
function Insurance({
  goHome
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "\u041C\u043E\u044F \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430",
    subtitle: "\u0414\u043E\u0433\u043E\u0432\u043E\u0440 \u2116 3467902",
    onBack: goHome
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "policy-visual"
  }, /*#__PURE__*/React.createElement("div", {
    className: "policy-red"
  }, /*#__PURE__*/React.createElement(PandaLogo, null), /*#__PURE__*/React.createElement("span", {
    className: "status-pill"
  }, /*#__PURE__*/React.createElement("i", null), " \u0410\u043A\u0442\u0438\u0432\u043D\u0430"), /*#__PURE__*/React.createElement("div", {
    className: "policy-shield"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 43
  })), /*#__PURE__*/React.createElement("small", null, "MAXIMA INSURANCE"), /*#__PURE__*/React.createElement("h2", null, "Comprehensive"), /*#__PURE__*/React.createElement("p", null, "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u043D\u0430\u044F \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0430")), /*#__PURE__*/React.createElement("div", {
    className: "policy-foot"
  }, /*#__PURE__*/React.createElement("span", null, "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0435\u0449\u0451"), /*#__PURE__*/React.createElement("strong", null, "91 \u0434\u0435\u043D\u044C"))), /*#__PURE__*/React.createElement("section", {
    className: "white-card info-list"
  }, /*#__PURE__*/React.createElement("h3", null, "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u043F\u043E\u043B\u0438\u0441\u0435"), [["Компания", "Maxima"], ["Тип страховки", "Maxima Comprehensive"], ["Номер договора", "3467902"], ["Дата начала", "12.09.2025"], ["Дата окончания", "11.09.2026"]].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: a
  }, /*#__PURE__*/React.createElement("span", null, a), /*#__PURE__*/React.createElement("b", null, b)))), /*#__PURE__*/React.createElement("div", {
    className: "notice"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check"
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "\u0415\u0449\u0451 \u0435\u0441\u0442\u044C \u0432\u0440\u0435\u043C\u044F \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F!"), /*#__PURE__*/React.createElement("small", null, "\u041E\u0444\u043E\u0440\u043C\u0438\u0442\u0435 \u0437\u0430\u0440\u0430\u043D\u0435\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435."))), /*#__PURE__*/React.createElement("section", {
    className: "white-card included"
  }, /*#__PURE__*/React.createElement("h3", null, "\u0427\u0442\u043E \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043C\u043E\u0439 \u0442\u0430\u0440\u0438\u0444"), ["Бесплатное лечение в Dobro Clinic", "Помощь с записью к врачу", "Визовая консультация"].map(x => /*#__PURE__*/React.createElement("div", {
    key: x
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check"
  })), /*#__PURE__*/React.createElement("span", null, x)))), /*#__PURE__*/React.createElement("div", {
    className: "button-stack"
  }, /*#__PURE__*/React.createElement(Button, null, "\u041F\u0440\u043E\u0434\u043B\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0443"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "\u0421\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440\u043E\u043C"))));
}
const levels = [["Bronze", "0–4 999", "5%", "#bd744b"], ["Silver", "от 5 000", "10%", "#969da7"], ["Gold", "от 10 000", "15%", "#d4a625"], ["Platinum", "от 20 000", "20%", "#252934"]];
function Points({
  goHome
}) {
  const [refCopied, setRefCopied] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "\u0411\u0430\u043B\u043B\u044B \u0438 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0438",
    onBack: goHome
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "balance-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "balance-orbit"
  }, "\u2726"), /*#__PURE__*/React.createElement("small", null, "\u0412\u0430\u0448 \u0431\u0430\u043B\u0430\u043D\u0441"), /*#__PURE__*/React.createElement("h2", null, "4 800"), /*#__PURE__*/React.createElement("p", null, "\u0431\u0430\u043B\u043B\u043E\u0432"), /*#__PURE__*/React.createElement(Progress, null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "\u0421\u0442\u0430\u0442\u0443\u0441: ", /*#__PURE__*/React.createElement("b", null, "Bronze")), /*#__PURE__*/React.createElement("strong", null, "200 \u0434\u043E Silver"))), /*#__PURE__*/React.createElement("section", {
    className: "points-purpose"
  }, /*#__PURE__*/React.createElement("h3", null, "\u041A\u0430\u043A \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u0431\u0430\u043B\u043B\u044B"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "star"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "\u041F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0432\u0430\u0448 \u0443\u0440\u043E\u0432\u0435\u043D\u044C"), /*#__PURE__*/React.createElement("small", null, "\u0427\u0435\u043C \u0432\u044B\u0448\u0435 \u0443\u0440\u043E\u0432\u0435\u043D\u044C, \u0442\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u043A\u0438\u0434\u043A\u0430 \u0443 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "shield"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "\u042D\u043A\u043E\u043D\u043E\u043C\u044F\u0442 \u043D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0435"), /*#__PURE__*/React.createElement("small", null, "\u041D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u0435 \u0431\u0430\u043B\u043B\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u043F\u0438\u0441\u0430\u0442\u044C \u043F\u0440\u0438 \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u0438")))), /*#__PURE__*/React.createElement("section", {
    className: "spend-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "spend-badge"
  }, "\u0413\u041B\u0410\u0412\u041D\u0410\u042F \u041F\u0420\u0418\u0412\u0418\u041B\u0415\u0413\u0418\u042F"), /*#__PURE__*/React.createElement("div", {
    className: "spend-main"
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 29
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "\u041E\u043F\u043B\u0430\u0442\u0438\u0442\u0435 \u0431\u0430\u043B\u043B\u0430\u043C\u0438"), /*#__PURE__*/React.createElement("strong", null, "\u0434\u043E 50%"), /*#__PURE__*/React.createElement("b", null, "\u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0438"))), /*#__PURE__*/React.createElement("p", null, "\u041F\u0440\u043E\u0434\u043B\u0435\u0432\u0430\u0439\u0442\u0435 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0443 \u0432\u044B\u0433\u043E\u0434\u043D\u0435\u0435 \u0441 \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u043C\u0438 \u0431\u0430\u043B\u043B\u0430\u043C\u0438 Red Panda Club.")), /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h2", null, "\u0423\u0440\u043E\u0432\u043D\u0438 \u0438 \u0441\u043A\u0438\u0434\u043A\u0438 \u0443 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432")), /*#__PURE__*/React.createElement("div", {
    className: "level-list"
  }, levels.map(([n, p, d, c]) => /*#__PURE__*/React.createElement("section", {
    className: `level-card ${n === "Bronze" ? "current" : ""}`,
    key: n
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      background: c
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, n), /*#__PURE__*/React.createElement("small", null, p, " \u0431\u0430\u043B\u043B\u043E\u0432")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, d), /*#__PURE__*/React.createElement("small", null, "\u0443 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432")), n === "Bronze" && /*#__PURE__*/React.createElement("em", null, "\u0412\u0430\u0448 \u0443\u0440\u043E\u0432\u0435\u043D\u044C")))), /*#__PURE__*/React.createElement("section", {
    className: "white-card earn-list"
  }, /*#__PURE__*/React.createElement("h3", null, "\u041A\u0430\u043A \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0431\u0430\u043B\u043B\u044B"), [["Покупка страховки на год", "+2 000"], ["Обращение в клинику через Red Panda", "+500"], ["Перевод документов", "+300"], ["Консультация по визе", "+700"], ["Приведи друга", "+1 000"]].map(([a, b]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: a
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("i", null, "+"), /*#__PURE__*/React.createElement("span", null, a), /*#__PURE__*/React.createElement("b", null, b)), a === "Приведи друга" && /*#__PURE__*/React.createElement("button", {
    className: `referral-button ${refCopied ? "copied" : ""}`,
    onClick: () => setRefCopied(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: refCopied ? "check" : "send",
    size: 16
  }), refCopied ? "Ссылка скопирована" : "Получить реферальную ссылку"))))));
}
const partners = [["Café Letka", "Кафе", "Кофе и завтраки в любимом месте", "cafe", "CL"], ["Form Factory", "Фитнес-центр", "Тренировки и wellness", "fitness", "FF"], ["Beauty Room", "Салон красоты", "Уход за собой в Праге", "beauty", "BR"], ["Voice Lab", "Школа вокала", "Раскройте свой голос", "music", "VL"], ["Cloud Lounge", "Кальянная", "Вечерний отдых с друзьями", "lounge", "CL"]];
function Partners({
  goHome
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "\u041F\u0430\u0440\u0442\u043D\u0451\u0440\u044B \u043A\u043B\u0443\u0431\u0430",
    subtitle: "\u041F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0438 \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u0430\u043C\u0438",
    onBack: goHome
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("div", {
    className: "club-banner"
  }, /*#__PURE__*/React.createElement(PandaLogo, null), /*#__PURE__*/React.createElement("span", null, "\u0411\u043E\u043B\u044C\u0448\u0435 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0438.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("b", null, "\u0411\u043E\u043B\u044C\u0448\u0435 \u0436\u0438\u0437\u043D\u0438."))), /*#__PURE__*/React.createElement("div", {
    className: "partner-list"
  }, partners.map(([n, c, d, e, initials], i) => /*#__PURE__*/React.createElement("section", {
    className: "partner-card",
    key: n
  }, /*#__PURE__*/React.createElement("div", {
    className: `partner-image p${i}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "partner-mark"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: e,
    size: 31
  }), /*#__PURE__*/React.createElement("strong", null, initials)), /*#__PURE__*/React.createElement("span", null, c)), /*#__PURE__*/React.createElement("div", {
    className: "partner-copy"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("small", null, c), /*#__PURE__*/React.createElement("h3", null, n), /*#__PURE__*/React.createElement("p", null, d)), /*#__PURE__*/React.createElement("div", {
    className: "discount-row"
  }, /*#__PURE__*/React.createElement("span", null, "Silver ", /*#__PURE__*/React.createElement("b", null, "10%")), /*#__PURE__*/React.createElement("span", null, "Gold ", /*#__PURE__*/React.createElement("b", null, "15%")), /*#__PURE__*/React.createElement("span", null, "Platinum ", /*#__PURE__*/React.createElement("b", null, "20%"))), /*#__PURE__*/React.createElement("em", null, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 14
  }), " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0435")))))));
}
const services = [["clock", "Отстоять очередь в MVČR", "Сохраним ваше время и займём очередь заранее", "от 1 500 Kč"], ["gift", "Справка из банка", "Поможем получить нужную справку для визы", "от 700 Kč"], ["doc", "Перевод документов", "Официальный перевод на чешский язык", "от 450 Kč"], ["chat", "Консультация по визе", "Разберём вашу ситуацию с экспертом", "900 Kč"], ["doctor", "Запись к врачу", "Подберём клинику и удобное время", "Бесплатно"], ["check", "Проверка документов", "Проверим пакет перед подачей", "от 1 200 Kč"]];
function Services({
  goHome
}) {
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);
  const close = () => {
    setSelected(null);
    setSent(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "\u0423\u0441\u043B\u0443\u0433\u0438",
    subtitle: "\u041F\u043E\u043C\u043E\u0433\u0430\u0435\u043C \u0440\u0435\u0448\u0430\u0442\u044C \u0432\u0430\u0436\u043D\u044B\u0435 \u0434\u0435\u043B\u0430",
    onBack: goHome
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "service-hero"
  }, /*#__PURE__*/React.createElement("span", null, "\u0412\u0441\u0451 \u0441\u043B\u043E\u0436\u043D\u043E\u0435", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("b", null, "\u0431\u0435\u0440\u0451\u043C \u043D\u0430 \u0441\u0435\u0431\u044F")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 36
  }))), /*#__PURE__*/React.createElement("div", {
    className: "service-list"
  }, services.map(([i, n, d, p]) => /*#__PURE__*/React.createElement("section", {
    className: "service-card",
    key: n
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: i
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, n), /*#__PURE__*/React.createElement("p", null, d), /*#__PURE__*/React.createElement("strong", null, p)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSelected(n)
  }, "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"))))), selected && /*#__PURE__*/React.createElement("div", {
    className: "modal-layer",
    onClick: close
  }, /*#__PURE__*/React.createElement("section", {
    className: "order-modal",
    onClick: e => e.stopPropagation()
  }, sent ? /*#__PURE__*/React.createElement("div", {
    className: "sent-state"
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 34
  })), /*#__PURE__*/React.createElement("h2", null, "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430"), /*#__PURE__*/React.createElement("p", null, "\u041C\u0435\u043D\u0435\u0434\u0436\u0435\u0440 Red Panda \u0441\u043A\u043E\u0440\u043E \u0441\u0432\u044F\u0436\u0435\u0442\u0441\u044F \u0441 \u0432\u0430\u043C\u0438 \u0432 Telegram."), /*#__PURE__*/React.createElement("button", {
    onClick: close
  }, "\u0413\u043E\u0442\u043E\u0432\u043E")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "modal-head"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430"), /*#__PURE__*/React.createElement("h2", null, selected)), /*#__PURE__*/React.createElement("button", {
    onClick: close
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close"
  }))), /*#__PURE__*/React.createElement("label", null, "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439", /*#__PURE__*/React.createElement("textarea", {
    placeholder: "\u0420\u0430\u0441\u0441\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435, \u0447\u0435\u043C \u043F\u043E\u043C\u043E\u0447\u044C..."
  })), /*#__PURE__*/React.createElement("button", {
    className: "submit-order",
    onClick: () => setSent(true)
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443 ", /*#__PURE__*/React.createElement(Icon, {
    name: "send"
  })), /*#__PURE__*/React.createElement("p", {
    className: "modal-note"
  }, "\u041E\u0431\u044B\u0447\u043D\u043E \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u043C \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 10 \u043C\u0438\u043D\u0443\u0442")))));
}
const faqs = [["Как продлить страховку?", "Откройте экран «Страховка» и нажмите «Продлить». Менеджер уточнит данные и предложит подходящие варианты."], ["Какие документы нужны для продления визы?", "Список зависит от типа визы. Для студенческой визы обычно нужны анкета, подтверждения обучения и проживания, справка из банка и страховка."], ["Как использовать баллы?", "Баллами можно оплатить до 50% стоимости страховки или получить скидку на услуги Red Panda."], ["Как получить скидку у партнёра?", "Покажите активную страховку и ваш уровень Red Panda Club в приложении."], ["Что делать, если страховка закончилась?", "Напишите менеджеру как можно скорее. Мы поможем оформить новый полис и проверим риски для визы."]];
function FAQ({
  goHome,
  setScreen
}) {
  const [open, setOpen] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    className: "page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    title: "\u041F\u043E\u043C\u043E\u0449\u044C",
    subtitle: "\u041E\u0442\u0432\u0435\u0442\u044B \u043D\u0430 \u0447\u0430\u0441\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B",
    onBack: goHome
  }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "help-card"
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "chat",
    size: 31
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("small", null, "\u041D\u0435 \u043D\u0430\u0448\u043B\u0438 \u043E\u0442\u0432\u0435\u0442?"), /*#__PURE__*/React.createElement("h2", null, "\u041C\u044B \u0440\u044F\u0434\u043E\u043C \u0438 \u0433\u043E\u0442\u043E\u0432\u044B \u043F\u043E\u043C\u043E\u0447\u044C")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setScreen("services")
  }, "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C")), /*#__PURE__*/React.createElement("div", {
    className: "section-title"
  }, /*#__PURE__*/React.createElement("h2", null, "\u0427\u0430\u0441\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B")), /*#__PURE__*/React.createElement("div", {
    className: "faq-list"
  }, faqs.map(([q, a], i) => /*#__PURE__*/React.createElement("section", {
    className: open === i ? "open" : "",
    key: q
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? -1 : i)
  }, /*#__PURE__*/React.createElement("span", null, q), /*#__PURE__*/React.createElement("b", null, "+")), open === i && /*#__PURE__*/React.createElement("p", {
    className: "reveal"
  }, a)))), /*#__PURE__*/React.createElement("button", {
    className: "partners-link",
    onClick: () => setScreen("partners")
  }, /*#__PURE__*/React.createElement("i", null, /*#__PURE__*/React.createElement(Icon, {
    name: "star"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, "\u041F\u0430\u0440\u0442\u043D\u0451\u0440\u044B Red Panda Club"), /*#__PURE__*/React.createElement("small", null, "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043A\u0438\u0434\u043A\u0438 \u0438 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0438")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron"
  }))));
}
function App() {
  const [screen, setScreen] = useState("home");
  const [language, setLanguage] = useState("RU");
  const [languageOpen, setLanguageOpen] = useState(false);
  const goHome = () => setScreen("home");
  const chooseLanguage = nextLanguage => {
    setLanguage(nextLanguage);
    setLanguageOpen(false);
  };
  useEffect(() => {
    document.querySelector(".app-shell")?.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, [screen]);
  useEffect(() => {
    translateTree(document.getElementById("root"), language);
    document.documentElement.lang = language.toLowerCase();
    const observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => translateTree(node, language))));
    observer.observe(document.getElementById("root"), {
      childList: true,
      subtree: true
    });
    return () => observer.disconnect();
  }, [language, screen]);
  const pages = {
    home: /*#__PURE__*/React.createElement(Home, {
      setScreen: setScreen
    }),
    insurance: /*#__PURE__*/React.createElement(Insurance, {
      goHome: goHome
    }),
    points: /*#__PURE__*/React.createElement(Points, {
      goHome: goHome
    }),
    partners: /*#__PURE__*/React.createElement(Partners, {
      goHome: goHome
    }),
    services: /*#__PURE__*/React.createElement(Services, {
      goHome: goHome
    }),
    faq: /*#__PURE__*/React.createElement(FAQ, {
      goHome: goHome,
      setScreen: setScreen
    })
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "app-shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "telegram-bar"
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("b", null, "Red Panda"), /*#__PURE__*/React.createElement("div", {
    className: "language-picker"
  }, /*#__PURE__*/React.createElement("button", {
    className: "telegram-lang",
    onClick: () => setLanguageOpen(!languageOpen)
  }, language, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron",
    size: 11
  })), languageOpen && /*#__PURE__*/React.createElement("div", {
    className: "language-menu"
  }, ["RU", "EN", "CZ"].map(item => /*#__PURE__*/React.createElement("button", {
    key: item,
    className: language === item ? "active" : "",
    onClick: () => chooseLanguage(item)
  }, item, /*#__PURE__*/React.createElement("span", null, item === "RU" ? "Русский" : item === "EN" ? "English" : "Čeština"), language === item && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  })))))), pages[screen], /*#__PURE__*/React.createElement(BottomNav, {
    screen: screen,
    setScreen: setScreen
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));