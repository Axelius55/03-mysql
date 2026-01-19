import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Product {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({nullable: false, length: 60})
    name: string;

    @Column('float', {nullable: false, default: 0 })
    price: number;

    @Column('int', {nullable: false, default: 0 })
    stock: number;

    @DeleteDateColumn()
    deleted: Date;

}
