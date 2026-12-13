# antares.am — новый сайт

Next.js (App Router, статический экспорт для превью). Языки: hy (основной), ru, en.

- `src/lib/i18n.ts` — все тексты на трёх языках и контакты
- `src/lib/prices.ts` — ориентировочные цены печати книги
- `src/app/[lang]/` — страницы: главная, `tparan/hashvich` (калькулятор), `daran`

Превью закрыто от поисковиков (`noindex`, `robots.txt`). Перед запуском на antares.am:
убрать `output: "export"`/`basePath`, подключить Payload CMS, оплату «Дарана», 301-редиректы.

    npm run dev
