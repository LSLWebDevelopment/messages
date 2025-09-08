import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateMessageDto } from './dtos/message.dto';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  @Post()
  creatMessage(@Body() body: CreateMessageDto) {
    return this.messagesService.createMessage(body.content);
  }

  @Get()
  getAllMessages() {
    return this.messagesService.getAllMessages();
  }

  @Get('/:id')
  getMessageById(@Param('id') id: number) {
    return this.messagesService.getMessageById(id);
  }
}
