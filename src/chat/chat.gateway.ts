import { ConfigService } from '@nestjs/config';

import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection
} from '@nestjs/websockets';

import * as jwt from 'jsonwebtoken'
import { use } from 'passport';
import { Server, Socket } from 'socket.io';
import { MsgDto } from 'src/messages/dto/message.dto';
import { MessagesService } from 'src/messages/messages.service';

@WebSocketGateway({
  cors: { origin: '*' },
  transports: ['websocket', 'polling']
})
export class ChatGateway implements OnGatewayConnection {

  @WebSocketServer()
  server?: Server;

  constructor(
    private msgSerivce: MessagesService,
    private configService: ConfigService
  ) { }

  handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth?.token || client.handshake.query?.token;
      if (!token || typeof token !== 'string') {
        return client.disconnect();
      }

      const secret = this.configService.get<string>('JWT_SECRET');
      const decode: any = jwt.verify(token, secret!);

      client.data.userId = decode.userId;
      console.log('User connected:', decode.userId);

    } catch (error) {
      client.disconnect();
    }
  }

  getRoomId(a: any, b: any): string {
    return [Number(a), Number(b)].sort((x, y) => x - y).join('-');
  }

  @SubscribeMessage('joinRoom')
  async handlJoin(
    @MessageBody() otherUserId: number,
    @ConnectedSocket() client: Socket
  ) {
    const userId = client.data.userId;
    const roomId = this.getRoomId(userId, otherUserId); // حذفنا await هنا

    console.log(`User ${userId} is joining room: ${roomId}`);
    client.join(roomId);
  }

  @SubscribeMessage('sendMessage')
  async handleMsg(
    @MessageBody() data: { receiverId: number, message: MsgDto },
    @ConnectedSocket() client: Socket
  ) {
    const senderId = client.data.userId;
    const roomId = this.getRoomId(senderId, data.receiverId); // حذفنا await هنا

    const saveMsg = await this.msgSerivce.createMsg(
      data.message,
      senderId,
      data.receiverId
    );

    console.log(`Sending message to room ${roomId}`);


    this.server?.to(roomId).emit('receiveMessage', saveMsg);
  }
}