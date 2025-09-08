import { Injectable } from '@nestjs/common';
import { MessagesRepository } from './messages.repository';

@Injectable()
export class MessagesService {
  constructor(private messagesRepository: MessagesRepository) {}

  createMessage(content: string) {
    return this.messagesRepository.createMessage(content);
  }

  getMessageById(id: number) {
    return this.messagesRepository.getMessageById(id);
  }

  getAllMessages() {
    return this.messagesRepository.getAllMessages();
  }
}
