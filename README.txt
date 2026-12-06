САЙТ ДЛЯ МАРІЧКИ — ВІДПРАВЛЕННЯ В TELEGRAM

1. Розпакуй ZIP.
2. Завантаж папку в GitHub як новий репозиторій.
3. На Netlify створи сайт: Add new site → Import an existing project → GitHub.
4. Після підключення сайту відкрий Site configuration → Environment variables.
5. Додай:
   BOT_TOKEN = токен твого Telegram-бота (НЕ надсилай його мені й нікому не показуй)
   CHAT_ID = 1714619481
6. Збережи змінні та зроби повторний Deploy.

Важливо:
- Токен зберігай тільки в Environment variables на Netlify. Не вставляй його в index.html і не публікуй у GitHub.
- Бот має бути запущений через Start у твоєму Telegram.
- CHAT_ID уже внесений у пояснення; у коді він береться із захищеної змінної CHAT_ID.
- Після успішного надсилання відповідь Марічки прийде в Telegram на цей Chat ID.
