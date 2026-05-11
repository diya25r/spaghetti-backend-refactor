# Spaghetti Backend Refactor

This repository contains a refactor of the original monolithic backend into a layered architecture.

## Architecture

- `routes/` - Defines API endpoints.
- `controllers/` - Handles request validation, responses, and error handling.
- `services/` - Contains Prisma database operations and business logic.
- `app.js` - Only initializes Express, applies middleware, and mounts routes.

## Notes

- All Prisma queries are kept in the `services/` layer.
- Controllers call service functions; routes call controller functions.
- No new features or schema changes were introduced.

## Local development

```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm start
```

## Endpoints

- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PATCH /users/:id/deactivate`
- `GET /posts`
- `GET /posts/:id`
- `POST /posts`
- `PATCH /posts/:id/publish`
