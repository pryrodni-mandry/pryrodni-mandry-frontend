# 🌿 Природні мандри — Frontend

Багатосторінковий вебзастосунок для мандрівників, які люблять подорожувати Україною екологічно.

**Природні мандри** — це платформа, де мандрівники діляться історіями про еко-подорожі: національні парки, стежки, еко-ферми та гастротури. Користувачі можуть читати історії інших, зберігати цікаві собі в профіль і публікувати власні.

🔗 **Демо:** _посилання після деплою_
🔗 **Бекенд:** [pryrodni-mandry-backend](https://github.com/pryrodni-mandry/pryrodni-mandry-backend)
🔗 **Макет:** _посилання на Figma_

---

## ✨ Можливості

- 📖 перегляд історій мандрівників з фільтрацією за категоріями
- 🧭 список мандрівників і публічні профілі з їхніми історіями
- 🔖 збереження історій у профіль
- ✍️ публікація власних історій з обкладинкою
- 👤 реєстрація та вхід, приватний профіль із табами «Збережені» / «Мої історії»
- 📱 адаптивна верстка: mobile (від 320px), tablet (768px), desktop (1440px)

## 🛠 Технології

| | |
|---|---|
| Фреймворк | [Next.js](https://nextjs.org) (App Router) |
| Мова | TypeScript |
| Стилі | CSS Modules, modern-normalize |
| Серверний стан | TanStack Query |
| Клієнтський стан | Zustand |
| Форми | Formik + Yup |
| HTTP | axios |
| Слайдери | Swiper |
| Повідомлення | react-hot-toast |
| Якість коду | ESLint, Prettier |

> ℹ️ ТЗ передбачає Next.js 15. Проєкт створено на Next.js 16 — версія сумісна з усіма вимогами ТЗ (App Router, Server/Client Components, `generateMetadata`, `next/image`).

## 🚀 Запуск локально

🔗 **Бекенд:** [pryrodni-mandry-backend](https://github.com/pryrodni-mandry/pryrodni-mandry-backend)
🔗 **API (деплой):** https://pryrodni-mandry.onrender.com/api

```bash
# 1. Клонувати репозиторій
git clone https://github.com/pryrodni-mandry/pryrodni-mandry-frontend.git
cd pryrodni-mandry-frontend

# 2. Встановити залежності
npm install

# 3. Створити .env.local за зразком .env.example
cp .env.example .env.local

# 4. Запустити
npm run dev
```

Відкрити [http://localhost:3000](http://localhost:3000).

### Змінні середовища

| Змінна | Опис | Локально | Продакшн |
|---|---|---|---|
| `NEXT_PUBLIC_API_URL` | адреса API бекенду з префіксом `/api` | `http://localhost:3030/api` | `https://pryrodni-mandry.onrender.com/api` |

### Скрипти

| Команда | Що робить |
|---|---|
| `npm run dev` | запуск у режимі розробки |
| `npm run build` | продакшн-збірка |
| `npm run start` | запуск продакшн-збірки |
| `npm run lint` | перевірка ESLint |
| `npm run format` | форматування всього проєкту Prettier |
| `npm run format:check` | перевірка форматування без змін |

## 🗺 Маршрути

| Адреса | Сторінка | Доступ |
|---|---|---|
| `/` | Головна | всі |
| `/stories` | Історії | всі |
| `/stories/new` | Створення історії | 🔒 авторизовані |
| `/stories/[storyId]` | Історія | всі |
| `/travellers` | Мандрівники | всі |
| `/travellers/[travellerId]` | Профіль мандрівника | всі |
| `/profile` | → редирект на `/profile/saved` | 🔒 |
| `/profile/saved` | Профіль: збережені історії | 🔒 |
| `/profile/own` | Профіль: мої історії | 🔒 |
| `/profile/edit` | Редагування профілю *(додаткове)* | 🔒 |
| `/auth/login` | Вхід | гості |
| `/auth/register` | Реєстрація | гості |

## 📁 Структура проєкту

```
app/
├── layout.tsx              # кореневий layout: шрифти, провайдери
├── error.tsx               # глобальна сторінка помилки
├── not-found.tsx           # глобальна 404
├── (main)/                 # сторінки з Header і Footer
│   ├── page.tsx            # Головна
│   ├── stories/
│   ├── travellers/
│   └── profile/
│       └── (tabs)/         # спільний layout профілю з табами
└── (auth)/                 # вхід і реєстрація — свій хедер і футер
    └── auth/
components/                 # Name/Name.tsx + Name/Name.module.css
constants/                  # ROUTES та інші константи
lib/
├── api/                    # axios-інстанс і функції запитів
├── store/                  # Zustand-стори
└── validation/             # Yup-схеми форм
types/                      # TypeScript-типи
```

> Папки в круглих дужках `(main)`, `(auth)`, `(tabs)` — **групи маршрутів**: вони не потрапляють в URL і потрібні лише для окремих layout.

## 🤝 Домовленості команди

### Код
- **Адреси сторінок — тільки через `ROUTES`** з `constants/routes.ts`, без рядків руками.
- **Без barrel-файлів** (`index.ts`) — імпорт напряму з файлу компонента.
- **Server Components за замовчуванням**, `'use client'` — лише для форм, модалок, слайдерів, React Query, Zustand.
- Один компонент — одна папка: `Name.tsx` + `Name.module.css`.
- Перед PR: `npm run lint`, `npm run format:check`, `npm run build`.

### Git
- Гілка `main` захищена: зміни — **тільки через Pull Request**.
- Назва гілки: `тип/номер-issue-коротко`, **тільки латиницею** — `feat/18-story-card`.
- Коміти: [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`.
- В описі PR — `Closes #номер`, reviewer — хтось із команди.
- Злиття — **Squash and merge**, після злиття гілку видаляємо.

### Issues
| Поле | Для чого | Значення |
|---|---|---|
| **Type** | що за робота | Feature (`feat`) / Bug (`fix`) / Task (`chore`, `docs`) |
| **Milestone** | етап | 0. Setup · 1. Layout · 2. Auth · 3. Common components · 4. Pages · 5. Finish · Extra |
| **Labels** | службові позначки | `blocked`, `needs discussion`, `good first issue` |
| **Priority** | терміновість | High / Medium / Low |
| **Assignee** | хто робить | — |
