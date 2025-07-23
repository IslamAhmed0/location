import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Location } from '../../locations/entities/location.entity';

@Entity()
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  label: string;

  @ManyToMany(() => Location, (location) => location.tags)
  locations: Location[];
}
