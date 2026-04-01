import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('starships')
export class Starship {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ default: 'unknown' })
  model: string;

  @Column({ default: 'unknown' })
  manufacturer: string;

  @Column({ name: 'cost_in_credits', default: 'unknown' })
  costInCredits: string;

  @Column({ default: 'unknown' })
  length: string;

  @Column({ name: 'max_atmosphering_speed', default: 'unknown' })
  maxAtmospheringSpeed: string;

  @Column({ default: 'unknown' })
  crew: string;

  @Column({ default: 'unknown' })
  passengers: string;

  @Column({ name: 'cargo_capacity', default: 'unknown' })
  cargoCapacity: string;

  @Column({ default: 'unknown' })
  consumables: string;

  @Column({ name: 'hyperdrive_rating', default: 'unknown' })
  hyperdriveRating: string;

  @Column({ default: 'unknown' })
  mglt: string;

  @Column({ name: 'starship_class', default: 'unknown' })
  starshipClass: string;

  @Column({ name: 'swapi_url', unique: true, nullable: true })
  swapiUrl: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
