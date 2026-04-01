import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('planets')
export class Planet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ name: 'rotation_period', default: 'unknown' })
  rotationPeriod: string;

  @Column({ name: 'orbital_period', default: 'unknown' })
  orbitalPeriod: string;

  @Column({ default: 'unknown' })
  diameter: string;

  @Column({ default: 'unknown' })
  climate: string;

  @Column({ default: 'unknown' })
  gravity: string;

  @Column({ default: 'unknown' })
  terrain: string;

  @Column({ name: 'surface_water', default: 'unknown' })
  surfaceWater: string;

  @Column({ default: 'unknown' })
  population: string;

  @Column({ name: 'swapi_url', unique: true, nullable: true })
  swapiUrl: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
