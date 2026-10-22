# Cyber - Apple Store

Итоговый проект по курсу «Проектный семинар». Интернет-магазин техники Apple на Vue 3, данные берутся с бэкенда [apple-store-backend](https://github.com/Arsen4ik/apple-store-backend/tree/build).

Что есть: главная, каталог с фильтрами, сортировкой и пагинацией, страница товара, поиск, корзина и избранное (сохраняются в localStorage).

Стек: Vue 3, Vue Router, Pinia, Vite.

## Запуск

Сначала бэкенд:

```
git clone https://github.com/Arsen4ik/apple-store-backend.git -b build
cd apple-store-backend
npm i
npm run serve
```

На Windows `npm run serve` у меня не заработал, запускал так (PowerShell):

```
$env:DATABASE_URL="file:./dev.db"; node dist/index.js
```

Бэкенд работает на http://localhost:1452

Потом фронт в папке проекта:

```
npm i
npm run dev
```

Сайт открывается на http://localhost:5173

## Страницы

- `/` - главная
- `/products` - каталог
- `/products/:id` - товар
- `/cart` - корзина
- `/favorites` - избранное
