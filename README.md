# bbl

A [NestJS](https://nestjs.com/) REST API with request validation, CORS, and interactive Swagger documentation.

## Features

- **REST API** — full CRUD `items` resource (`src/items`)
- **Validation** — global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`) backed by `class-validator` DTOs
- **CORS** — configurable via the `CORS_ORIGIN` env var
- **Swagger** — interactive API docs served at `/docs`

## Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/)

## Project setup

```bash
pnpm install
```

## Environment variables

| Variable      | Description                                              | Default |
| ------------- | -------------------------------------------------------- | ------- |
| `PORT`        | Port the server listens on                               | `3000`  |
| `CORS_ORIGIN` | Comma-separated list of allowed origins (e.g. `https://app.com,https://admin.app.com`). Falls back to `*` when unset. | `*`     |

> Note: browsers reject a wildcard `*` origin when credentials are enabled, so set `CORS_ORIGIN` explicitly in production.

## Compile and run

```bash
# development
pnpm run start

# watch mode
pnpm run start:dev

# production mode
pnpm run start:prod
```

The API is available at `http://localhost:3000`.

## API documentation

Once the app is running, open the Swagger UI:

```
http://localhost:3000/docs
```

## API endpoints

Base path: `/items`

| Method   | Path          | Description         |
| -------- | ------------- | ------------------- |
| `POST`   | `/items`      | Create a new item   |
| `GET`    | `/items`      | Get all items       |
| `GET`    | `/items/:id`  | Get an item by ID   |
| `PATCH`  | `/items/:id`  | Update an item by ID |
| `DELETE` | `/items/:id`  | Delete an item by ID |

## Run tests

```bash
# unit tests
pnpm run test

# e2e tests
pnpm run test:e2e

# test coverage
pnpm run test:cov
```

## Lint and format

```bash
pnpm run lint
pnpm run format
```

## License

UNLICENSED — private project.
# BBL-nest
