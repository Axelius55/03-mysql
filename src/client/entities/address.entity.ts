import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Address {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: String, nullable: false, length: 30})
    country: string;

    @Column({type: String, nullable: false, length: 50})
    street: string;

    @Column({type: String, nullable: false, length: 40})
    town: string;

    @Column('text')
    province: string;
}