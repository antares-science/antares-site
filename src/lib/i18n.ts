export const locales = ["hy", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export const localeNames: Record<Locale, string> = { hy: "ՀԱՅ", ru: "РУС", en: "ENG" };

// Contact data shared by every language.
export const contact = {
  phone: "+374 10 58 09 59",
  phoneHref: "tel:+37410580959",
  // TODO: sales WhatsApp number (not yet provided)
  whatsapp: "https://wa.me/374000000",
  email: "antares@antares.am",
};

type Dict = {
  nav: { print: string; pack: string; gifts: string; publish: string; daran: string; science: string };
  hero: { kicker: string; title: string; text: string; calc: string; whatsapp: string };
  tiles: { title: string; text: string; cta: string }[];
  stats: { value: string; label: string }[];
  calc: {
    kicker: string; title: string; spec: string; pages: string; run: string; binding: string;
    bindings: string[]; bindNote: string; perCopy: string; total: string; order: string;
    full: string; pageTitle: string; pageText: string; upload: string; uploadHint: string;
    contacts: string; name: string; phone: string; email: string; send: string; disclaimer: string;
    term: string; summary: string; book: string; copies: string;
  };
  audiences: { title: string; items: { title: string; text: string }[] };
  people: { kicker: string; title: string; all: string; list: { name: string; role: string }[] };
  daran: { title: string; text: string; shop: string; news: string; pageTitle: string; pageText: string; soon: string };
  science: { kicker: string; title: string; text: string; cta: string };
  group: { kicker: string; title: string; text: string };
  footer: { company: string; address: string; contact: string; sections: string; order: string };
  meta: { title: string; description: string; calcTitle: string; daranTitle: string };
};

export const dict: Record<Locale, Dict> = {
  ru: {
    nav: { print: "Полиграфия", pack: "Упаковка", gifts: "Сувенирная продукция", publish: "Издательство", daran: "Даран", science: "Antares Science" },
    hero: {
      kicker: "Типография полного цикла · Ереван · с 1992 года",
      title: "Печатаем всё — от визитки до книжного тиража",
      text: "Полиграфия, упаковка и сувенирная продукция на собственном производстве. Цена — сразу на сайте, расчёт сложного заказа — за один рабочий день.",
      calc: "Рассчитать заказ", whatsapp: "Написать в WhatsApp",
    },
    tiles: [
      { title: "Полиграфия", text: "Книги, журналы, каталоги, календари, бланки, наклейки и этикетки. Офсет и цифра.", cta: "Каталог продукции" },
      { title: "Упаковка", text: "Коробки, пакеты и подарочная упаковка: размер, материал, нанесение.", cta: "Заказать упаковку" },
      { title: "Сувенирная продукция", text: "Ручки, ежедневники, баннеры и корпоративные подарки с вашим логотипом.", cta: "Печать онлайн" },
      { title: "Издательство", text: "Крупнейшее издательство Армении. Редактура, перевод, вёрстка, ISBN и печать вашей книги.", cta: "Издать книгу" },
    ],
    stats: [
      { value: "1992", label: "работаем с этого года" },
      { value: "5 000+", label: "изданных книг" },
      { value: "608", label: "заказов в типографии за 2025 год" },
      { value: "165", label: "заказчиков за 2025 год" },
    ],
    calc: {
      kicker: "Цена за 10 секунд", title: "Сколько стоит напечатать книгу?",
      spec: "Формат A5 (145×215 мм), офсет 80 г, ч/б блок, цветная ламинированная обложка 130 г.",
      pages: "Страниц", run: "Тираж, экз.", binding: "Переплёт",
      bindings: ["Мягкий, клей", "Мягкий, шитьё", "Твёрдый, шитьё"],
      bindNote: "Цена посчитана для мягкого переплёта на клею. Шитый и твёрдый переплёт — по запросу.",
      perCopy: "За экземпляр", total: "Весь тираж", order: "Оформить заявку",
      full: "Полный калькулятор с загрузкой макета",
      pageTitle: "Печать книги: цена онлайн",
      pageText: "Выберите параметры — цена пересчитается сразу. Загрузите макет, и менеджер подтвердит заказ в течение рабочего дня.",
      upload: "Перетащите PDF блока и обложки", uploadHint: "Проверим вылеты, разрешение, шрифты и цвета",
      contacts: "Контакты", name: "Имя", phone: "Телефон или WhatsApp", email: "Email",
      send: "Отправить заявку", disclaimer: "Цена ориентировочная. Окончательную подтверждает менеджер.",
      term: "Срок уточнит менеджер после утверждения макета.", summary: "Ваш заказ", book: "Книга A5", copies: "экз.",
    },
    audiences: {
      title: "Для кого мы работаем",
      items: [
        { title: "Госзаказчики", text: "Тендеры, журналы, бланки, отчёты. Документы для закупки — на одной странице." },
        { title: "Типографии и агентства", text: "Печать по субподряду: твёрдый переплёт, большие тиражи, сложная отделка." },
        { title: "Фонды и НКО", text: "Отчётные издания, буклеты и учебные материалы для проектов." },
        { title: "Бизнес", text: "Банки, фарма, FMCG: упаковка, корпоративная полиграфия, подарки." },
        { title: "Авторы", text: "Своя книга под ключ: редактура, вёрстка, ISBN, печать и продажа в «Даране»." },
      ],
    },
    people: {
      kicker: "Издательство «Антарес»", title: "Крупнейшее издательство Армении. Книги делают люди.",
      all: "Все книги — в «Даране»",
      list: [
        { name: "Аркменик Никогосян", role: "Главный редактор. Литературовед, доктор филологических наук." },
        { name: "Нуне Торосян", role: "Главный редактор детской литературы. Педагог, детский автор и переводчик." },
        { name: "Завен Бояджян", role: "Главный редактор иностранной литературы. Киновед и переводчик." },
      ],
    },
    daran: {
      title: "«Даран» — единственный партнёр «Антареса», который продаёт все наши книги",
      text: "Только в «Даране» есть все книги издательства «Антарес». Оплата ArCa, Idram, Telcell. Самовывоз: ул. Исаакяна, 16а, Ереван.",
      shop: "Перейти в магазин", news: "Новинки",
      pageTitle: "«Даран» — книги «Антареса»",
      pageText: "Каталог, корзина и онлайн-оплата появятся здесь после подключения эквайринга банка.",
      soon: "Магазин в разработке",
    },
    science: { kicker: "Antares Science", title: "Научные книги и журналы", text: "Монографии и журналы с DOI. Член Crossref.", cta: "Публикации" },
    group: { kicker: "Группа компаний", title: "«Доктор Лазер»", text: "Клиника лазерной медицины. Ереван, пр. Комитаса, 14." },
    footer: { company: "Медиахолдинг «Антарес»", address: "Ереван, пр. Маштоца, 50а/1", contact: "Связь", sections: "Разделы", order: "Заказ" },
    meta: {
      title: "Антарес — типография, упаковка и издательство в Ереване",
      description: "Печать книг, журналов, календарей и упаковки в Ереване. Цена онлайн, собственное производство с 1992 года. Книги — в магазине «Даран».",
      calcTitle: "Печать книги в Ереване — цена онлайн | Антарес",
      daranTitle: "Книжный магазин «Даран» — книги издательства Антарес",
    },
  },
  hy: {
    nav: { print: "Տպագրություն", pack: "Փաթեթավորում", gifts: "Հուշանվերներ", publish: "Հրատարակչություն", daran: "Դարան", science: "Antares Science" },
    hero: {
      kicker: "Ամբողջական ցիկլի տպարան · Երևան · 1992 թվականից",
      title: "Տպում ենք ամեն ինչ՝ այցեքարտից մինչև գրքի տպաքանակ",
      text: "Տպագրություն, փաթեթավորում և հուշանվերներ մեր սեփական արտադրությունում։ Գինը՝ անմիջապես կայքում, բարդ պատվերի հաշվարկը՝ մեկ աշխատանքային օրում։",
      calc: "Հաշվարկել պատվերը", whatsapp: "Գրել WhatsApp-ով",
    },
    tiles: [
      { title: "Տպագրություն", text: "Գրքեր, ամսագրեր, կատալոգներ, օրացույցներ, ձևաթղթեր, սթիքերներ և պիտակներ։ Օֆսեթ և թվային։", cta: "Արտադրանքի կատալոգ" },
      { title: "Փաթեթավորում", text: "Տուփեր, տոպրակներ և նվերների փաթեթավորում՝ չափս, նյութ, տպագրություն։", cta: "Պատվիրել փաթեթավորում" },
      { title: "Հուշանվերներ", text: "Գրիչներ, օրագրեր, բաններներ և կորպորատիվ նվերներ՝ ձեր լոգոյով։", cta: "Տպագրություն առցանց" },
      { title: "Հրատարակչություն", text: "Հայաստանի ամենամեծ հրատարակչությունը։ Խմբագրում, թարգմանություն, էջադրում, ISBN և տպագրություն։", cta: "Հրատարակել գիրք" },
    ],
    stats: [
      { value: "1992", label: "աշխատում ենք այս տարվանից" },
      { value: "5 000+", label: "հրատարակված գիրք" },
      { value: "608", label: "պատվեր տպարանում 2025 թվականին" },
      { value: "165", label: "պատվիրատու 2025 թվականին" },
    ],
    calc: {
      kicker: "Գինը՝ 10 վայրկյանում", title: "Որքա՞ն արժե գրքի տպագրությունը",
      spec: "A5 ձևաչափ (145×215 մմ), օֆսեթ 80 գ, սև-սպիտակ միջուկ, գունավոր լամինացված կազմ 130 գ։",
      pages: "Էջեր", run: "Տպաքանակ, օրինակ", binding: "Կազմ",
      bindings: ["Փափուկ, սոսնձված", "Փափուկ, թելակար", "Կոշտ, թելակար"],
      bindNote: "Գինը հաշվարկված է փափուկ սոսնձված կազմի համար։ Թելակար և կոշտ կազմ՝ ըստ հարցման։",
      perCopy: "Մեկ օրինակը", total: "Ամբողջ տպաքանակը", order: "Ձևակերպել հայտը",
      full: "Ամբողջական հաշվիչ՝ մակետի վերբեռնմամբ",
      pageTitle: "Գրքի տպագրություն՝ գինը առցանց",
      pageText: "Ընտրեք պարամետրերը, և գինը կվերահաշվարկվի անմիջապես։ Վերբեռնեք մակետը, և մենեջերը կհաստատի պատվերը մեկ աշխատանքային օրվա ընթացքում։",
      upload: "Քաշեք միջուկի և կազմի PDF-ները այստեղ", uploadHint: "Կստուգենք եզրերը, թույլտվությունը, տառատեսակները և գույները",
      contacts: "Կոնտակտներ", name: "Անուն", phone: "Հեռախոս կամ WhatsApp", email: "Էլ. փոստ",
      send: "Ուղարկել հայտը", disclaimer: "Գինը մոտավոր է։ Վերջնականը հաստատում է մենեջերը։",
      term: "Ժամկետը կնշի մենեջերը մակետի հաստատումից հետո։", summary: "Ձեր պատվերը", book: "Գիրք A5", copies: "օրինակ",
    },
    audiences: {
      title: "Ում համար ենք աշխատում",
      items: [
        { title: "Պետական պատվիրատուներ", text: "Մրցույթներ, ամսագրեր, ձևաթղթեր, հաշվետվություններ։ Գնման փաստաթղթերը՝ մեկ էջում։" },
        { title: "Տպարաններ և գործակալություններ", text: "Ենթապայմանագրային տպագրություն՝ կոշտ կազմ, մեծ տպաքանակներ, բարդ մշակում։" },
        { title: "Հիմնադրամներ և ՀԿ-ներ", text: "Հաշվետվություններ, բուկլետներ և ուսումնական նյութեր ծրագրերի համար։" },
        { title: "Բիզնես", text: "Բանկեր, դեղագործություն, FMCG՝ փաթեթավորում, կորպորատիվ տպագրություն, նվերներ։" },
        { title: "Հեղինակներ", text: "Ձեր գիրքը՝ բանալին ձեռքին․ խմբագրում, էջադրում, ISBN, տպագրություն և վաճառք «Դարան»-ում։" },
      ],
    },
    people: {
      kicker: "«Անտարես» հրատարակչություն", title: "Հայաստանի ամենամեծ հրատարակչությունը։ Գրքերը ստեղծում են մարդիկ։",
      all: "Բոլոր գրքերը՝ «Դարան»-ում",
      list: [
        { name: "Արքմենիկ Նիկողոսյան", role: "Գլխավոր խմբագիր։ Գրականագետ, բանասիրական գիտությունների դոկտոր։" },
        { name: "Նունե Թորոսյան", role: "Մանկական գրականության գլխավոր խմբագիր։ Մանկավարժ, մանկագիր և թարգմանիչ։" },
        { name: "Զավեն Բոյաջյան", role: "Արտասահմանյան գրականության գլխավոր խմբագիր։ Կինոգետ և թարգմանիչ։" },
      ],
    },
    daran: {
      title: "«Դարան»՝ «Անտարես»-ի միակ գործընկերը, որը վաճառում է մեր բոլոր գրքերը",
      text: "Միայն «Դարան»-ում կգտնեք «Անտարես» հրատարակչության բոլոր գրքերը։ Վճարում՝ ArCa, Idram, Telcell։ Ինքնատարում՝ Իսահակյան 16ա, Երևան։",
      shop: "Անցնել խանութ", news: "Նորույթներ",
      pageTitle: "«Դարան»՝ «Անտարես»-ի գրքերը",
      pageText: "Կատալոգը, զամբյուղը և առցանց վճարումը կհայտնվեն այստեղ բանկային էքվայրինգի միացումից հետո։",
      soon: "Խանութը մշակման փուլում է",
    },
    science: { kicker: "Antares Science", title: "Գիտական գրքեր և ամսագրեր", text: "Մենագրություններ և ամսագրեր DOI-ով։ Crossref-ի անդամ։", cta: "Հրապարակումներ" },
    group: { kicker: "Ընկերությունների խումբ", title: "«Դոկտոր Լազեր»", text: "Լազերային բժշկության կլինիկա։ Երևան, Կոմիտասի պող. 14։" },
    footer: { company: "«Անտարես» մեդիահոլդինգ", address: "Երևան, Մաշտոցի պող. 50ա/1", contact: "Կապ", sections: "Բաժիններ", order: "Պատվեր" },
    meta: {
      title: "Անտարես — տպարան, փաթեթավորում և հրատարակչություն Երևանում",
      description: "Գրքերի, ամսագրերի, օրացույցների և փաթեթավորման տպագրություն Երևանում։ Գինը՝ առցանց, սեփական արտադրություն 1992 թվականից։ Գրքերը՝ «Դարան» խանութում։",
      calcTitle: "Գրքի տպագրություն Երևանում — գինը առցանց | Անտարես",
      daranTitle: "«Դարան» գրախանութ — «Անտարես» հրատարակչության գրքերը",
    },
  },
  en: {
    nav: { print: "Printing", pack: "Packaging", gifts: "Promo products", publish: "Publishing", daran: "Daran", science: "Antares Science" },
    hero: {
      kicker: "Full-cycle printing house · Yerevan · since 1992",
      title: "We print everything — from business cards to book runs",
      text: "Printing, packaging and promotional products made in our own plant. Prices right on the site; a quote for complex jobs within one working day.",
      calc: "Get a price", whatsapp: "Message on WhatsApp",
    },
    tiles: [
      { title: "Printing", text: "Books, magazines, catalogues, calendars, forms, stickers and labels. Offset and digital.", cta: "Product catalogue" },
      { title: "Packaging", text: "Boxes, bags and gift packaging: size, material and finish.", cta: "Order packaging" },
      { title: "Promo products", text: "Pens, diaries, banners and corporate gifts with your logo.", cta: "Print online" },
      { title: "Publishing", text: "Armenia's largest publisher. Editing, translation, layout, ISBN and printing for your book.", cta: "Publish a book" },
    ],
    stats: [
      { value: "1992", label: "in business since" },
      { value: "5,000+", label: "books published" },
      { value: "608", label: "print jobs in 2025" },
      { value: "165", label: "clients in 2025" },
    ],
    calc: {
      kicker: "A price in 10 seconds", title: "How much does it cost to print a book?",
      spec: "A5 (145×215 mm), 80 g offset, black-and-white text, 130 g full-colour laminated cover.",
      pages: "Pages", run: "Print run, copies", binding: "Binding",
      bindings: ["Softcover, glued", "Softcover, sewn", "Hardcover, sewn"],
      bindNote: "Prices are for glued softcover. Sewn and hardcover bindings on request.",
      perCopy: "Per copy", total: "Whole run", order: "Request this job",
      full: "Full calculator with file upload",
      pageTitle: "Book printing: online price",
      pageText: "Choose the options and the price updates instantly. Upload your files and a manager will confirm within one working day.",
      upload: "Drop the text block and cover PDFs here", uploadHint: "We check bleed, resolution, fonts and colours",
      contacts: "Contact details", name: "Name", phone: "Phone or WhatsApp", email: "Email",
      send: "Send request", disclaimer: "Indicative price. A manager confirms the final quote.",
      term: "The manager will confirm the turnaround once the files are approved.", summary: "Your job", book: "A5 book", copies: "copies",
    },
    audiences: {
      title: "Who we work for",
      items: [
        { title: "Public sector", text: "Tenders, magazines, forms and reports, with procurement documents on one page." },
        { title: "Printers and agencies", text: "Trade printing: hardcover, long runs, complex finishing." },
        { title: "Foundations and NGOs", text: "Reports, brochures and learning materials for projects." },
        { title: "Business", text: "Banks, pharma, FMCG: packaging, corporate print and gifts." },
        { title: "Authors", text: "Your book end to end: editing, layout, ISBN, printing and sales at Daran." },
      ],
    },
    people: {
      kicker: "Antares Publishing", title: "Armenia's largest publisher. Books are made by people.",
      all: "All our books — at Daran",
      list: [
        { name: "Arkmenik Nikoghosyan", role: "Editor-in-chief. Literary scholar, Doctor of Philology." },
        { name: "Nune Torosyan", role: "Chief editor, children's books. Educator, children's author and translator." },
        { name: "Zaven Boyadjian", role: "Chief editor, foreign literature. Film scholar and translator." },
      ],
    },
    daran: {
      title: "Daran — the only Antares partner that sells every Antares book",
      text: "Only at Daran will you find every book published by Antares. Pay with ArCa, Idram or Telcell. Pick-up: 16a Isahakyan St, Yerevan.",
      shop: "Go to the shop", news: "New titles",
      pageTitle: "Daran — books by Antares",
      pageText: "The catalogue, cart and online payment will appear here once card acquiring is connected.",
      soon: "Shop under construction",
    },
    science: { kicker: "Antares Science", title: "Scholarly books and journals", text: "Monographs and journals with DOIs. Crossref member.", cta: "Publications" },
    group: { kicker: "Group companies", title: "Doctor Laser", text: "Laser medicine clinic. 14 Komitas Ave, Yerevan." },
    footer: { company: "Antares Media Holding", address: "50a/1 Mashtots Ave, Yerevan", contact: "Contact", sections: "Sections", order: "Order" },
    meta: {
      title: "Antares — printing, packaging and publishing in Yerevan",
      description: "Book, magazine, calendar and packaging printing in Yerevan. Online prices, own production since 1992. Our books are sold at Daran bookshop.",
      calcTitle: "Book printing in Yerevan — online price | Antares",
      daranTitle: "Daran bookshop — books by Antares",
    },
  },
};
