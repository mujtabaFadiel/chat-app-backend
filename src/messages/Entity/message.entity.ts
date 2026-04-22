import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity() 
export class Message {
    
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    content!: string

    @Column()
    senderId!: number

    @Column()
    receiverId!: number

    @CreateDateColumn()
    createdAt!: Date
}