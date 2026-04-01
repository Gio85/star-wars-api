# star-wars-sdk

TypeScript/JavaScript SDK for the Star Wars API.

## Installation

```bash
npm install star-wars-sdk
# or
pnpm add star-wars-sdk
```

## Quickstart

```ts
import { SWClient } from 'star-wars-sdk';

const client = new SWClient({ baseUrl: 'https://your-api.com' });

// List characters (paginated)
const { data, meta } = await client.characters.list({ page: 1, limit: 10 });

// Filter by name
const lukeResults = await client.characters.list({ name: 'Luke' });

// Get a single character
const luke = await client.characters.get(1);

// Get a film
const anh = await client.films.get(1);

// Search across all resources
const results = await client.search.query('Skywalker');

// Search within a specific resource type
const planetResults = await client.search.query('Tatooine', 'planets');
```

## Resources

All resources follow the same pattern: `.list(params?)` and `.get(id)`.

| Resource | Methods |
|---|---|
| `client.characters` | `list(params?)`, `get(id)` |
| `client.films` | `list(params?)`, `get(id)` |
| `client.planets` | `list(params?)`, `get(id)` |
| `client.species` | `list(params?)`, `get(id)` |
| `client.starships` | `list(params?)`, `get(id)` |
| `client.vehicles` | `list(params?)`, `get(id)` |
| `client.search` | `query(q, type?)` |

## Error Handling

```ts
import { SWClient, SWNotFoundError, SWApiError } from 'star-wars-sdk';

try {
  const character = await client.characters.get(9999);
} catch (err) {
  if (err instanceof SWNotFoundError) {
    console.log('Character not found');
  } else if (err instanceof SWApiError) {
    console.log('API error:', err.statusCode, err.message);
  }
}
```
