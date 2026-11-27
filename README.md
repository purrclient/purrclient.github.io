# Purr Client — сайт

Статическая копия вёрстки Quick, переделанная под Purr Client (все `Quick` → `Purr`, ссылки и контакты заменены).

## Структура

- `index.html` — главная: hero, возможности, интерфейс, поддержка, тарифы, футер.
- `sign-in.html`, `sign-up.html`, `cabinet.html`, `documents.html` — внутренние страницы.
- `assets/style.css` — оригинальный CSS сохранённой страницы (пути `/assets/…` переведены в относительные).
- `assets/overrides.css` — фирменные цвета Purr, локальные SVG-картинки, карточки тарифов.
- `assets/app.js` — переключатель темы, мобильное меню, вкладки тарифов, часы, снег.
- `assets/*.svg` — локальные иллюстрации (hero, макбук, город, ёлка, лисы, гирлянда).

## Запуск

Любой статический хостинг (GitHub Pages, Cloudflare Pages, Netlify, Vercel) или локально:

```powershell
cd PurrClient\site
python -m http.server 8080
```

Откройте `http://localhost:8080/`.

## Что заменить перед публикацией

1. Домен уже указан как `https://purrclient.pages.dev`.
2. Discord уже заменён на `https://discord.gg/SKgmExzpy`; Telegram (`t.me/purrclient`) пока заглушка.
3. Тексты и цены тарифов в `index.html` (блок `plan-standard`) — на фактические.
4. Демо-тексты на `sign-in.html`, `sign-up.html`, `cabinet.html`, `documents.html`.
