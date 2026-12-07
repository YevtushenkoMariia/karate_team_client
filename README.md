# KARATE TEAM — клієнт

Веб-клієнт платформи для тренерів і спортсменів карате (бакалаврська
робота). Серверна частина — окремий репозиторій `karate-team-server`
(Fastify + Prisma + PostgreSQL).

## Стек

- **React 19** + **TypeScript**, збірка — **Vite**
- **React Router** — маршрутизація
- **TanStack Query** — запити, кеш, інвалідація
- **axios** — HTTP-клієнт із перехоплювачами токена та 401
- **zod** — перевірка відповідей API на межі застосунку
- **Tailwind CSS 4** — стилі, дизайн-токени в `src/index.css`
- **Vitest** + **React Testing Library** + **MSW** — тести

## Запуск

```bash
npm ci
cp .env.example .env    # і вкажіть адресу API
npm run dev
```

## Скрипти

| Скрипт                 | Що робить                                        |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Dev-сервер Vite                                  |
| `npm run build`        | `tsc -b` + продакшн-збірка                       |
| `npm run typecheck`    | Перевірка типів без емісії                       |
| `npm run lint`         | ESLint (межі модулів, порядок імпортів, hooks)   |
| `npm run format`       | Prettier по всьому проєкту                       |
| `npm run format:check` | Перевірка форматування (використовує CI)         |
| `npm test`             | Тести одним прогоном                             |
| `npm run test:watch`   | Тести у режимі спостереження                     |
| `npm run test:code`    | Усе разом: типи → лінт → формат → тести → збірка |

Перед кожним комітом husky запускає `lint-staged`: ESLint із `--fix`
і Prettier на файлах у staging.

## Змінні середовища

| Змінна         | Призначення                                      |
| -------------- | ------------------------------------------------ |
| `VITE_API_URL` | Базова адреса API, напр. `http://localhost:3000` |

Повний перелік — у `.env.example`. Усе, що починається з `VITE_`,
попадає у клієнтський бандл, тому секретів тут бути не може.

## Архітектура

Модульний моноліт: шари з односторонніми залежностями.

```
src/
├── app/        # оболонка: провайдери, маршрути, layout
├── pages/      # сторінки — тонкі обгортки над фічами
├── features/   # фічі: auth, profile, groups, …
└── shared/     # спільне: domain, api, components, utils, constants
```

Усередині фічі — однаковий поділ:

```
features/<name>/
├── api/         # HTTP-виклики та zod-схеми відповідей
├── services/    # перевірки й перетворення DTO ↔ модель форми
├── hooks/       # TanStack Query та стан форм
├── components/  # UI
├── types/       # типи фічі
└── index.ts     # публічний API фічі
```

`shared/domain` тримає поняття предметної області (`Role`,
`KarateLevel`, `Gender`, `SportsmanStatus`, `LocationOption`, `Id`)
разом із довідниками підписів і конвертерами.

### Правила імпортів

Перевіряються ESLint-ом (`no-restricted-imports` у `eslint.config.js`):

- `app` → `pages`, `features`, `shared`
- `pages` → `features`, `shared`
- `features` → `shared` та інші фічі **лише** через публічний API
  (`@/features/<name>`, не глибші шляхи)
- `shared` не залежить ні від чого вище
- всередині модуля — відносні імпорти, між модулями — аліас `@/`

### Межа з API

Кожна відповідь сервера проходить через `parseApiResponse` і
zod-схему (`shared/api/apiContract.ts`). Невідомі поля відсікаються,
а невідповідність контракту стає помилкою з людським текстом, а не
падінням глибше в коді. Підставних даних на випадок помилки немає:
користувач бачить помилку, а не вигадані значення.

## Тести

- `vitest` із середовищем `node` за замовчуванням; DOM-тести просять
  `happy-dom` докблоком `@vitest-environment`
- запити в тестах перехоплює MSW (`src/test/msw`), тому тести
  не ходять у мережу
- покрито: утиліти форматування, довідники домену, `authStorage`
  (разом із протермінованим токеном), `AuthProvider`, guards
  маршрутів і форму входу

## CI

GitHub Actions (`.github/workflows/ci.yml`) на push і pull request:
`npm ci` → `typecheck` → `lint` → `format:check` → `test` → `build`.
