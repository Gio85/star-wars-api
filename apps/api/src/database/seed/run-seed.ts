import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { resolve } from 'path';
import { DataSource } from 'typeorm';
import { Character } from '../../modules/characters/character.entity';
import { Film } from '../../modules/films/film.entity';
import { Planet } from '../../modules/planets/planet.entity';
import { Species } from '../../modules/species/species.entity';
import { Starship } from '../../modules/starships/starship.entity';
import { Vehicle } from '../../modules/vehicles/vehicle.entity';
import { seed } from './swapi-seed.service';

dotenv.config({ path: resolve(__dirname, '../../../.env') });

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USER ?? 'starwars',
  password: process.env.DB_PASS ?? 'starwars',
  database: process.env.DB_NAME ?? 'starwars',
  entities: [Character, Film, Planet, Species, Starship, Vehicle],
  synchronize: true,
});

dataSource
  .initialize()
  .then(() => seed(dataSource))
  .then(() => dataSource.destroy())
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
