# Haunt Monitoring Dashboard

SPA для мониторинга аномалий (духов) в реальном времени.

## Технологии

- Next.js 14 (App Router)
- React 18
- Feature Sliced Design (FSD)
- TanStack Query
- SCSS Modules
- Zod
- TypeScript
- Prettier (для красоты кода)

## Запуск

### Локально

```bash
npm install
npm run dev
```

Мониторинг будет доступен по адресу http://localhost:3000/monitoring

### Docker

```bash
docker-compose up
```

Мониторинг будет доступен по адресу http://localhost:3000/monitoring

## Структура проекта

Проект организован по принципам Feature Sliced Design:

- `app/` - Next.js App Router страницы и API routes
- `shared/` - переиспользуемые компоненты, утилиты, типы
- `entities/` - бизнес-сущности (Spirit)
- `features/` - фичи (capture-spirit, real-time-updates)
- `widgets/` - композиционные компоненты (spirit-list)
