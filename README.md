# HW16: Express + Public API

## Что реализовано
- `GET /weather/:city` — динамический параметр `:city`.
- Запрос к Public API (Open-Meteo):
  - Геокодирование города
  - Получение текущей погоды
- Обработка ошибок через `try...catch` и `throw new Error()`.

## Запуск
```bash
npm install
npm run start
```

Сервер: `http://localhost:3000`

Примеры:
- `GET /`
- `GET /weather/almaty`
- `GET /weather/london`

## Загрузка на GitHub
1. Создайте репозиторий на GitHub.
2. Загрузите проект.
3. Передайте ссылку на репозиторий на платформе.
