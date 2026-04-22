import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MsgDto } from './dto/message.dto';
import { JwtAuthGuard } from 'src/auth/jwt.guard';

@Controller('messages')
export class MessagesController {
    constructor(
        private msgService: MessagesService
    ){}

    @UseGuards(JwtAuthGuard)
    @Post()
    async createMsg(@Body() body: MsgDto, @Req() req){
        return await this.msgService.createMsg(
            body, req.user.userId, body.receiverId
        ) 
    }
    
    @UseGuards(JwtAuthGuard)
    @Get(':id') 
    async getConversation(@Param('id', ParseIntPipe) id: number, @Req() req) {
        return await this.msgService.getConversation(req.user.userId, id)
    }
}
