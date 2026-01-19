import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Address } from "./address.entity";
import { Order } from "src/order/entities/order.entity";

@Entity()
export class Client {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({unique: true})
    email: string;

    @Column({type: String, nullable: false, length: 50})
    name: string;   

    @OneToOne(() => Address, {cascade: ['insert'], eager: true, nullable: true, onDelete: 'SET NULL'})
    @JoinColumn()
    address?: Address;

    @OneToMany(() => Order, (order) => order.client)
    orders?: Order[];
}
