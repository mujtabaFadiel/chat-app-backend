import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './Entity/message.entity';
import { Repository } from 'typeorm';
import { MsgDto } from './dto/message.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class MessagesService {
    constructor(
        @InjectRepository(Message)
        private messageRepo: Repository<Message>,
        private userService: UsersService
    ) {}


    async createMsg(msg: MsgDto, senderId, receiverId) {
        const user =  await this.userService.findUserById(receiverId)

        if(!user)
            throw new NotFoundException(`No user found with id: ${receiverId}`)
        
        if(senderId == receiverId)
            throw new ConflictException("you cant send yourself")

        const message = await this.messageRepo.create({
            content: msg.content,
            senderId: senderId,
            receiverId: receiverId,
        })

        return await this.messageRepo.save(message)
    }

    async getConversation(userId: number, otherId: number) {
        return await this.messageRepo.find({
            where: [
                { senderId: userId, receiverId: otherId },
                { senderId: otherId, receiverId: userId }
            ],
            order: { createdAt: "ASC" }
        })
    }
}
