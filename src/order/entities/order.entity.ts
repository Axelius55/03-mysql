import { Client } from 'src/client/entities/client.entity';
import { Product } from 'src/products/entities/product.entity';
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @CreateDateColumn()
  createAt: Date;

  @UpdateDateColumn()
  updateAt: Date;

  @Column({type: Date, nullable: true})
  confirmAt: Date;

  @ManyToOne(() => Client, (client) => client.id)
  client: Client;


  @ManyToMany(()=> Product)
  @JoinTable({name: 'order_products'})
  products: Product[];  

}
