import type { Locale } from "./i18n";

// Texts for the prices page and the order form (kept apart from i18n.ts to keep that file readable).
type Extra = {
  navPrices: string;
  byType: { title: string; note: string; items: { value: string; label: string }[] };
  prices: {
    metaTitle: string; title: string; lead: string; bookTitle: string; bookNote: string;
    pagesCol: string; copies: string; othersTitle: string; othersLead: string;
    colProduct: string; colIncludes: string; colPrice: string; onRequest: string;
    products: { name: string; includes: string }[];
    factorsTitle: string; factors: string[]; disclaimer: string; cta: string;
  };
  form: {
    title: string; lead: string; product: string; products: string[]; qty: string; deadline: string;
    details: string; detailsHint: string; file: string; fileHint: string; name: string; company: string;
    phone: string; email: string; contactVia: string; send: string; note: string;
  };
};

export const extra: Record<Locale, Extra> = {
  ru: {
    navPrices: "Цены",
    byType: { title: "Типография в 2025 году", note: "По журналу заказов типографии за 2025 год.", items: [
      { value: "320+", label: "тиражей книг и учебников" },
      { value: "40+", label: "выпусков журналов" },
      { value: "55", label: "заказов упаковки и этикеток" },
      { value: "75+", label: "календарей, блокнотов, буклетов и бланков" },
    ] },
    prices: {
      metaTitle: "Цены на печать книг, журналов и упаковки в Ереване | Антарес",
      title: "Цены на печать",
      lead: "Книги считаем сразу по таблице. Остальное — по заявке: ответим с ценой и сроком в течение рабочего дня.",
      bookTitle: "Печать книги: цена за экземпляр, ֏",
      bookNote: "A5, офсет 80 г, ч/б блок, цветная ламинированная обложка 130 г, мягкий переплёт на клею.",
      pagesCol: "Страниц", copies: "экз.",
      othersTitle: "Другая продукция",
      othersLead: "Цена зависит от тиража, бумаги и отделки, поэтому считаем её под ваш заказ.",
      colProduct: "Продукция", colIncludes: "Что делаем", colPrice: "Цена",
      onRequest: "по заявке",
      products: [
        { name: "Журналы", includes: "Скрепка или клей, от 8 страниц, полноцвет" },
        { name: "Каталоги и брошюры", includes: "Любой формат, ламинация, выборочный лак" },
        { name: "Календари", includes: "Настенные, настольные, перекидные, квартальные" },
        { name: "Буклеты, листовки, плакаты", includes: "Офсет и цифра, фальцовка" },
        { name: "Визитки", includes: "Цифровая печать, ламинация, скругление углов" },
        { name: "Этикетки и наклейки", includes: "Рулонные и листовые, вырубка по контуру" },
        { name: "Бланки, папки, конверты", includes: "Фирменная деловая документация" },
        { name: "Коробки и пакеты", includes: "Картон и микрогофра, тиснение, ручки" },
        { name: "Блокноты и ежедневники", includes: "С логотипом, мягкая и твёрдая обложка" },
      ],
      factorsTitle: "От чего зависит цена",
      factors: ["тираж — чем больше, тем дешевле экземпляр", "формат и число страниц", "бумага и картон", "цветность", "переплёт и отделка: ламинация, тиснение, лак", "срочность"],
      disclaimer: "Цены ориентировочные и не являются публичной офертой. Окончательную цену подтверждает менеджер.",
      cta: "Отправить заявку",
    },
    form: {
      title: "Заявка на расчёт", lead: "Чем подробнее заявка, тем быстрее и точнее ответ.",
      product: "Что печатаем", products: ["Книга", "Журнал", "Каталог / брошюра", "Календарь", "Буклет / листовка", "Визитки", "Этикетки / наклейки", "Коробки / пакеты", "Другое"],
      qty: "Тираж, экз.", deadline: "Когда нужно", details: "Описание", detailsHint: "Формат, число страниц, бумага, отделка — что известно",
      file: "Макет или пример", fileHint: "PDF, AI, JPG — если есть", name: "Имя", company: "Компания", phone: "Телефон", email: "Email",
      contactVia: "Как удобнее ответить", send: "Отправить заявку",
      note: "Ответим в течение рабочего дня.",
    },
  },
  hy: {
    navPrices: "Գներ",
    byType: { title: "Տպարանը 2025 թվականին", note: "Ըստ տպարանի 2025 թվականի պատվերների մատյանի։", items: [
      { value: "320+", label: "գրքերի և դասագրքերի տպաքանակ" },
      { value: "40+", label: "ամսագրի համար" },
      { value: "55", label: "փաթեթավորման և պիտակների պատվեր" },
      { value: "75+", label: "օրացույց, նոթատետր, բուկլետ և ձևաթուղթ" },
    ] },
    prices: {
      metaTitle: "Գրքերի, ամսագրերի և փաթեթավորման տպագրության գներ Երևանում | Անտարես",
      title: "Տպագրության գներ",
      lead: "Գրքերը հաշվարկում ենք անմիջապես՝ ըստ աղյուսակի։ Մնացածը՝ ըստ հայտի․ գինը և ժամկետը կնշենք մեկ աշխատանքային օրվա ընթացքում։",
      bookTitle: "Գրքի տպագրություն՝ մեկ օրինակի գինը, ֏",
      bookNote: "A5, օֆսեթ 80 գ, սև-սպիտակ միջուկ, գունավոր լամինացված կազմ 130 գ, փափուկ սոսնձված կազմ։",
      pagesCol: "Էջեր", copies: "օրինակ",
      othersTitle: "Այլ արտադրանք",
      othersLead: "Գինը կախված է տպաքանակից, թղթից և մշակումից, ուստի հաշվարկում ենք ձեր պատվերի համար։",
      colProduct: "Արտադրանք", colIncludes: "Ինչ ենք անում", colPrice: "Գին",
      onRequest: "ըստ հայտի",
      products: [
        { name: "Ամսագրեր", includes: "Մետաղալարով կամ սոսնձով, 8 էջից, գունավոր" },
        { name: "Կատալոգներ և բրոշյուրներ", includes: "Ցանկացած ձևաչափ, լամինացիա, ընտրովի լաք" },
        { name: "Օրացույցներ", includes: "Պատի, սեղանի, թերթվող, եռամսյակային" },
        { name: "Բուկլետներ, թռուցիկներ, պաստառներ", includes: "Օֆսեթ և թվային տպագրություն, ծալում" },
        { name: "Այցեքարտեր", includes: "Թվային տպագրություն, լամինացիա, կլորացված անկյուններ" },
        { name: "Պիտակներ և սթիքերներ", includes: "Գլանափաթեթով և թերթային, եզրագծով կտրվածք" },
        { name: "Ձևաթղթեր, թղթապանակներ, ծրարներ", includes: "Ֆիրմային գործնական փաստաթղթեր" },
        { name: "Տուփեր և տոպրակներ", includes: "Ստվարաթուղթ և միկրոծալքավոր, դաջում, բռնակներ" },
        { name: "Նոթատետրեր և օրագրեր", includes: "Լոգոյով, փափուկ և կոշտ կազմով" },
      ],
      factorsTitle: "Ինչից է կախված գինը",
      factors: ["տպաքանակից. որքան շատ, այնքան էժան է մեկ օրինակը", "ձևաչափից և էջերի քանակից", "թղթից և ստվարաթղթից", "գունայնությունից", "կազմից և մշակումից՝ լամինացիա, դաջում, լաք", "շտապությունից"],
      disclaimer: "Գները մոտավոր են և հանրային օֆերտա չեն։ Վերջնական գինը հաստատում է մենեջերը։",
      cta: "Ուղարկել հայտ",
    },
    form: {
      title: "Հաշվարկի հայտ", lead: "Որքան մանրամասն է հայտը, այնքան արագ և ճշգրիտ է պատասխանը։",
      product: "Ինչ ենք տպում", products: ["Գիրք", "Ամսագիր", "Կատալոգ / բրոշյուր", "Օրացույց", "Բուկլետ / թռուցիկ", "Այցեքարտեր", "Պիտակներ / սթիքերներ", "Տուփեր / տոպրակներ", "Այլ"],
      qty: "Տպաքանակ, օրինակ", deadline: "Երբ է պետք", details: "Նկարագրություն", detailsHint: "Ձևաչափ, էջերի քանակ, թուղթ, մշակում՝ ինչ հայտնի է",
      file: "Մակետ կամ օրինակ", fileHint: "PDF, AI, JPG՝ եթե կա", name: "Անուն", company: "Ընկերություն", phone: "Հեռախոս", email: "Էլ. փոստ",
      contactVia: "Ինչպես պատասխանենք", send: "Ուղարկել հայտը",
      note: "Կպատասխանենք մեկ աշխատանքային օրվա ընթացքում։",
    },
  },
  en: {
    navPrices: "Prices",
    byType: { title: "Our printing house in 2025", note: "From the printing house's 2025 order log.", items: [
      { value: "320+", label: "book and textbook runs" },
      { value: "40+", label: "magazine issues" },
      { value: "55", label: "packaging and label orders" },
      { value: "75+", label: "calendars, notebooks, leaflets and stationery jobs" },
    ] },
    prices: {
      metaTitle: "Book, magazine and packaging printing prices in Yerevan | Antares",
      title: "Printing prices",
      lead: "Books are priced instantly from the table. Everything else is quoted on request — price and turnaround within one working day.",
      bookTitle: "Book printing: price per copy, AMD",
      bookNote: "A5, 80 g offset, black-and-white text, 130 g full-colour laminated cover, glued softcover.",
      pagesCol: "Pages", copies: "copies",
      othersTitle: "Other products",
      othersLead: "The price depends on run, paper and finishing, so we quote each job.",
      colProduct: "Product", colIncludes: "What we do", colPrice: "Price",
      onRequest: "on request",
      products: [
        { name: "Magazines", includes: "Saddle-stitched or perfect-bound, from 8 pages, full colour" },
        { name: "Catalogues and brochures", includes: "Any size, lamination, spot varnish" },
        { name: "Calendars", includes: "Wall, desk, flip and quarterly" },
        { name: "Leaflets, flyers, posters", includes: "Offset and digital, folding" },
        { name: "Business cards", includes: "Digital print, lamination, rounded corners" },
        { name: "Labels and stickers", includes: "Roll and sheet, contour cutting" },
        { name: "Letterheads, folders, envelopes", includes: "Corporate stationery" },
        { name: "Boxes and bags", includes: "Board and micro-flute, foil, handles" },
        { name: "Notebooks and diaries", includes: "With your logo, soft or hard cover" },
      ],
      factorsTitle: "What affects the price",
      factors: ["run length — the longer the run, the cheaper each copy", "size and page count", "paper and board", "colours", "binding and finishing: lamination, foil, varnish", "urgency"],
      disclaimer: "Prices are indicative and not a public offer. A manager confirms the final price.",
      cta: "Send a request",
    },
    form: {
      title: "Request a quote", lead: "The more detail you give, the faster and more accurate our answer.",
      product: "What to print", products: ["Book", "Magazine", "Catalogue / brochure", "Calendar", "Leaflet / flyer", "Business cards", "Labels / stickers", "Boxes / bags", "Other"],
      qty: "Run, copies", deadline: "Needed by", details: "Description", detailsHint: "Size, pages, paper, finishing — whatever you know",
      file: "Artwork or sample", fileHint: "PDF, AI, JPG — if you have one", name: "Name", company: "Company", phone: "Phone", email: "Email",
      contactVia: "Reply via", send: "Send request",
      note: "We reply within one working day.",
    },
  },
};
