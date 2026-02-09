# ⚔️ Quest Board — Gamified Habit Tracker & Task Board

## Quick Setup (5 минут)

### 1. Supabase — создай таблицы

1. Открой [Supabase Dashboard](https://supabase.com/dashboard)
2. Перейди в свой проект → **SQL Editor** → **New Query**
3. Скопируй и вставь содержимое файла `supabase-migration.sql`
4. Нажми **Run** — все таблицы и политики создадутся автоматически

### 2. Supabase — настрой Email Auth

1. Перейди в **Authentication** → **Providers**
2. Убедись, что **Email** включён
3. (Опционально) В **Authentication** → **URL Configuration** добавь свой домен в Redirect URLs

### 3. Локальный запуск

```bash
# Клонируй или скопируй проект
cd quest-board

# Установи зависимости
npm install

# Запусти dev-сервер
npm run dev
```

Открой `http://localhost:3000` в браузере.

### 4. Deploy на Vercel (бесплатно)

```bash
# Установи Vercel CLI (если нет)
npm i -g vercel

# Деплой
vercel

# Добавь переменные окружения в Vercel Dashboard:
# VITE_SUPABASE_URL=https://esrwayvbyouwdacatchl.supabase.co
# VITE_SUPABASE_ANON_KEY=your_anon_key
```

Или через [vercel.com](https://vercel.com):
1. Import Git Repository
2. Добавь Environment Variables
3. Deploy

### 5. PWA — установка на телефон

После деплоя на Vercel/Netlify:
1. Открой сайт в Chrome на телефоне
2. Нажми "Добавить на главный экран"
3. Готово — приложение работает как нативное!

## Структура проекта

```
quest-board/
├── public/
│   └── manifest.json          # PWA manifest
├── src/
│   ├── components/
│   │   ├── AchievementsTab.jsx
│   │   ├── HabitsTab.jsx
│   │   ├── KanbanTab.jsx
│   │   ├── ProfileTab.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   └── AuthContext.jsx     # Auth state management
│   ├── hooks/
│   │   └── useData.js          # Supabase data hooks
│   ├── lib/
│   │   ├── achievements.js     # Achievement definitions
│   │   ├── dates.js            # Date utilities
│   │   └── supabase.js         # Supabase client
│   ├── pages/
│   │   └── AuthPage.jsx        # Login / Signup
│   ├── App.jsx                 # Main app
│   └── main.jsx                # Entry point
├── .env                        # Environment variables
├── supabase-migration.sql      # Database schema
├── package.json
└── vite.config.js
```

## Фичи

- 🎯 **Трекер привычек** — ежедневные отметки, стрики, тепловая карта
- 📋 **Канбан-доска** — To Do → В работе → Готово, приоритеты, drag & drop
- 🏆 **12 ачивок** — от первой привычки до 30-дневного стрика
- 👤 **Профиль** — уровни, титулы, XP-система, статистика
- 🔐 **Авторизация** — email + пароль через Supabase Auth
- 📱 **PWA** — устанавливается на телефон
- 🔒 **RLS** — каждый видит только свои данные
