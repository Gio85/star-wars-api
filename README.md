# ⭐ Star Wars API & SDK

A fully self-contained Star Wars REST API backed by PostgreSQL, paired with a TypeScript/JavaScript SDK that developers can drop into any project.

---

## 🗂️ Monorepo Structure

```
star-wars-api/
├── apps/
│   └── api/              🚀 NestJS REST API
└── packages/
    ├── types/            📐 Shared TypeScript interfaces
    └── sdk/              📦 Publishable npm SDK
```

---

## ✨ Features

- 🎬 **11 films** — Episodes I–IX, Rogue One & Solo
- 👤 **101 characters** — from Luke Skywalker to Grogu
- 🪐 **62 planets** — Tatooine to Exegol
- 🧬 **40 species** — Human to Ewok to Dathomirian
- 🚀 **32 starships** — Millennium Falcon to the Supremacy
- 🚗 **30 vehicles** — AT-AT to Podracer
- 🔍 **Cross-resource search** — query across all resources at once
- 📄 **Pagination & filtering** on every endpoint
- 📖 **Swagger docs** at `/api/docs`
- 📦 **Zero-dependency SDK** — uses native `fetch`, no axios

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- A PostgreSQL database ([Supabase](https://supabase.com) free tier works great)

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

```bash
cp apps/api/.env.example apps/api/.env
```

Fill in your database credentials:

```env
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=your-db-name
DB_USER=your-db-user
DB_PASS=your-db-password
PORT=3000
NODE_ENV=development
```

### 3. Start the API

```bash
pnpm dev
```

### 4. Seed the database

```bash
pnpm seed
```

The API is now live at **http://localhost:3000** 🎉
Swagger docs at **http://localhost:3000/api/docs** 📖

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/characters` | List all characters |
| `GET` | `/characters/:id` | Get a character by ID |
| `GET` | `/films` | List all films |
| `GET` | `/films/:id` | Get a film with full cast & relations |
| `GET` | `/planets` | List all planets |
| `GET` | `/planets/:id` | Get a planet by ID |
| `GET` | `/species` | List all species |
| `GET` | `/species/:id` | Get a species by ID |
| `GET` | `/starships` | List all starships |
| `GET` | `/starships/:id` | Get a starship by ID |
| `GET` | `/vehicles` | List all vehicles |
| `GET` | `/vehicles/:id` | Get a vehicle by ID |
| `GET` | `/search?q=` | Search across all resources |

### Query Parameters

All list endpoints support:

| Param | Type | Description |
|-------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Results per page (default: 10, max: 100) |
| `name` | string | Filter by name (case-insensitive) |

### Response Format

```json
{
  "data": [...],
  "meta": {
    "total": 101,
    "page": 1,
    "limit": 10,
    "totalPages": 11
  }
}
```

---

## 📦 SDK

The `star-wars-sdk` package is a zero-dependency TypeScript SDK for the API.

### Installation

```bash
npm install star-wars-sdk
# or
pnpm add star-wars-sdk
```

### Usage

```ts
import { SWClient } from 'star-wars-sdk';

const client = new SWClient({ baseUrl: 'https://your-api.com' });

// 👤 List characters
const { data, meta } = await client.characters.list({ page: 1, limit: 10 });

// 🔎 Filter by name
const results = await client.characters.list({ name: 'Luke' });

// 🎬 Get a single film with full relations
const film = await client.films.get(4);

// 🪐 List planets
const planets = await client.planets.list({ climate: 'arid' });

// 🔍 Search across all resources
const search = await client.search.query('Skywalker');

// 🔍 Search within a specific resource
const ships = await client.search.query('Falcon', 'starships');
```

### Error Handling

```ts
import { SWClient, SWNotFoundError, SWApiError, SWNetworkError } from 'star-wars-sdk';

try {
  const character = await client.characters.get(9999);
} catch (err) {
  if (err instanceof SWNotFoundError) {
    console.log('Not found');
  } else if (err instanceof SWNetworkError) {
    console.log('Network issue:', err.message);
  } else if (err instanceof SWApiError) {
    console.log('API error:', err.statusCode, err.message);
  }
}
```

### Available Resources

| Resource | `.list(params?)` filters | `.get(id)` |
|----------|--------------------------|------------|
| `client.characters` | `name`, `gender`, `homeworldId`, `speciesId` | ✅ with homeworld, species, starships, vehicles |
| `client.films` | `title`, `director` | ✅ with full cast & relations |
| `client.planets` | `name`, `climate`, `terrain` | ✅ |
| `client.species` | `name`, `classification` | ✅ |
| `client.starships` | `name`, `starshipClass`, `manufacturer` | ✅ |
| `client.vehicles` | `name`, `vehicleClass`, `manufacturer` | ✅ |
| `client.search` | `q`, `type?` | — |

---

## 🛠️ Development

```bash
# Start API in watch mode
pnpm dev

# Build everything
pnpm build

# Build individual packages
pnpm build:types
pnpm build:sdk
pnpm build:api

# Run tests
pnpm test

# Lint
pnpm lint

# Re-seed the database
pnpm seed
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| API Framework | [NestJS](https://nestjs.com) |
| Database ORM | [TypeORM](https://typeorm.io) |
| Database | PostgreSQL |
| API Docs | [Swagger / OpenAPI](https://swagger.io) |
| SDK Build | [tsup](https://tsup.egoist.dev) |
| Package Manager | [pnpm](https://pnpm.io) workspaces |
| Language | TypeScript |

---

## 📁 Data Coverage

| Resource | Count | Eras Covered |
|----------|-------|--------------|
| 🎬 Films | 11 | Episodes I–IX, Rogue One, Solo |
| 👤 Characters | 101 | Prequel, Original, Sequel, Mandalorian |
| 🪐 Planets | 62 | All eras |
| 🧬 Species | 40 | All eras |
| 🚀 Starships | 32 | All eras |
| 🚗 Vehicles | 30 | All eras |

---

## 📜 License

MIT
