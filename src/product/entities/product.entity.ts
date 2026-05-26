import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Product {
  @PrimaryGeneratedColumn()//this will auto increments the ID
  id: number;

  @Column()
  name: string;

  @Column()
  price: number;

}
