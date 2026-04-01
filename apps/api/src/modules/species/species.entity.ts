import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('species')
export class Species {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column({ default: 'unknown' })
  classification: string;

  @Column({ default: 'unknown' })
  designation: string;

  @Column({ name: 'average_height', default: 'unknown' })
  averageHeight: string;

  @Column({ name: 'skin_colors', default: 'unknown' })
  skinColors: string;

  @Column({ name: 'hair_colors', default: 'unknown' })
  hairColors: string;

  @Column({ name: 'eye_colors', default: 'unknown' })
  eyeColors: string;

  @Column({ name: 'average_lifespan', default: 'unknown' })
  averageLifespan: string;

  @Column({ default: 'unknown' })
  language: string;

  @Column({ name: 'homeworld_id', nullable: true })
  homeworldId: number | null;

  @Column({ name: 'swapi_url', unique: true, nullable: true })
  swapiUrl: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
