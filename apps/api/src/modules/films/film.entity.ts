import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  JoinTable,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Character } from '../characters/character.entity';
import { Planet } from '../planets/planet.entity';
import { Species } from '../species/species.entity';
import { Starship } from '../starships/starship.entity';
import { Vehicle } from '../vehicles/vehicle.entity';

@Entity('films')
export class Film {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  title: string;

  @Column({ name: 'episode_id' })
  episodeId: number;

  @Column({ name: 'opening_crawl', type: 'text' })
  openingCrawl: string;

  @Column()
  director: string;

  @Column()
  producer: string;

  @Column({ name: 'release_date' })
  releaseDate: string;

  @Column({ name: 'swapi_url', unique: true, nullable: true })
  swapiUrl: string;

  @ManyToMany(() => Character, { cascade: false })
  @JoinTable({ name: 'film_characters' })
  characters: Character[];

  @ManyToMany(() => Planet, { cascade: false })
  @JoinTable({ name: 'film_planets' })
  planets: Planet[];

  @ManyToMany(() => Species, { cascade: false })
  @JoinTable({ name: 'film_species' })
  species: Species[];

  @ManyToMany(() => Starship, { cascade: false })
  @JoinTable({ name: 'film_starships' })
  starships: Starship[];

  @ManyToMany(() => Vehicle, { cascade: false })
  @JoinTable({ name: 'film_vehicles' })
  vehicles: Vehicle[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
