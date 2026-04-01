```
███████╗████████╗ █████╗ ██████╗     ██╗    ██╗ █████╗ ██████╗ ███████╗     █████╗ ██████╗ ██╗
██╔════╝╚══██╔══╝██╔══██╗██╔══██╗    ██║    ██║██╔══██╗██╔══██╗██╔════╝    ██╔══██╗██╔══██╗██║
███████╗   ██║   ███████║██████╔╝    ██║ █╗ ██║███████║██████╔╝███████╗    ███████║██████╔╝██║
╚════██║   ██║   ██╔══██║██╔══██╗    ██║███╗██║██╔══██║██╔══██╗╚════██║    ██╔══██║██╔═══╝ ██║
███████║   ██║   ██║  ██║██║  ██║    ╚███╔███╔╝██║  ██║██║  ██║███████║    ██║  ██║██║     ██║
╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝     ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝    ╚═╝  ╚═╝╚═╝     ╚═╝
▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
```

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeORM](https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Railway](https://img.shields.io/badge/Railway-0B0D0E?style=for-the-badge&logo=railway&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

A fully self-contained Star Wars REST API backed by PostgreSQL, paired with a TypeScript/JavaScript SDK that developers can drop into any project.

🚀 **Live API**: https://starwarsapi.up.railway.app
📖 **Swagger Docs**: https://starwarsapi.up.railway.app/api/docs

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

## 🌐 API Examples

### Pagination

```bash
# Page 1, 10 results per page (default)
GET https://starwarsapi.up.railway.app/characters

# Page 2, 20 results per page
GET https://starwarsapi.up.railway.app/characters?page=2&limit=20

# First 5 films
GET https://starwarsapi.up.railway.app/films?page=1&limit=5
```

### Filtering

```bash
# Search characters by name
GET https://starwarsapi.up.railway.app/characters?name=Luke

# Filter planets by climate
GET https://starwarsapi.up.railway.app/planets?climate=arid

# Filter starships by class
GET https://starwarsapi.up.railway.app/starships?starshipClass=Star+Destroyer

# Combine filters with pagination
GET https://starwarsapi.up.railway.app/characters?name=sky&page=1&limit=5
```

### Single Resource

```bash
# Get a character by ID
GET https://starwarsapi.up.railway.app/characters/1

# Get a film with full cast & relations
GET https://starwarsapi.up.railway.app/films/4

# Get a planet by ID
GET https://starwarsapi.up.railway.app/planets/1
```

### Cross-resource Search

```bash
# Search across all resources
GET https://starwarsapi.up.railway.app/search?q=Skywalker

# Search within a specific resource
GET https://starwarsapi.up.railway.app/search?q=Falcon&type=starships
```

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

## 🚀 Getting Started (Local)

### Prerequisites

- Node.js 20+
- npm
- A PostgreSQL database ([Supabase](https://supabase.com) free tier works great)

### 1. Install dependencies

```bash
npm install --prefix apps/api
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
npm run dev --prefix apps/api
```

### 4. Seed the database

```bash
npm run seed --prefix apps/api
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

---

## 📦 SDK

The `star-wars-sdk` package is a zero-dependency TypeScript SDK for the API.

### Installation

```bash
npm install star-wars-sdk
```

### Usage

```ts
import { SWClient } from 'star-wars-sdk';

const client = new SWClient({ baseUrl: 'https://starwarsapi.up.railway.app' });

// 👤 List characters with pagination
const { data, meta } = await client.characters.list({ page: 1, limit: 10 });
console.log(`Page ${meta.page} of ${meta.totalPages}`);

// 🔎 Filter by name
const results = await client.characters.list({ name: 'Luke' });

// 🎬 Get a single film with full relations
const film = await client.films.get(4);

// 🪐 List planets filtered by climate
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
npm run dev --prefix apps/api

# Build API
npm run build:api

# Run tests
npm run test --prefix apps/api

# Re-seed the database
npm run seed --prefix apps/api
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| API Framework | [NestJS](https://nestjs.com) |
| Database ORM | [TypeORM](https://typeorm.io) |
| Database | PostgreSQL |
| Hosting | [Railway](https://railway.app) |
| API Docs | [Swagger / OpenAPI](https://swagger.io) |
| SDK Build | [tsup](https://tsup.egoist.dev) |
| Package Manager | npm |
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
