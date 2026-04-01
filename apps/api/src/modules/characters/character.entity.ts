import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  JoinTable,
  ManyToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Planet } from '../planets/planet.entity';
import { Species } from '../species/species.entity';
import { Starship } from '../starships/starship.entity';
import { Vehicle } from '../vehicles/vehicle.entity';

@Entity('characters')
export class Character {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ default: 'unknown' })
  height: string;

  @Column({ default: 'unknown' })
  mass: string;

  @Column({ name: 'hair_color', default: 'unknown' })
  hairColor: string;

  @Column({ name: 'skin_color', default: 'unknown' })
  skinColor: string;

  @Column({ name: 'eye_color', default: 'unknown' })
  eyeColor: string;

  @Column({ name: 'birth_year', default: 'unknown' })
  birthYear: string;

  @Column({ default: 'unknown' })
  gender: string;

  @Column({ name: 'homeworld_id', nullable: true })
  homeworldId: number | null;

  @ManyToOne(() => Planet, { nullable: true, eager: false })
  @JoinColumn({ name: 'homeworld_id' })
  homeworld: Planet | null;

  @ManyToMany(() => Species, { cascade: false })
  @JoinTable({ name: 'character_species' })
  species: Species[];

  @ManyToMany(() => Starship, { cascade: false })
  @JoinTable({ name: 'character_starships' })
  starships: Starship[];

  @ManyToMany(() => Vehicle, { cascade: false })
  @JoinTable({ name: 'character_vehicles' })
  vehicles: Vehicle[];

  @Column({ name: 'swapi_url', unique: true, nullable: true })
  swapiUrl: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
