import { Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    username!: string

    @Column({ unique: true })
    email!: string

    @Column()
    password!: string

    @CreateDateColumn()
    createdAt!: Date
}