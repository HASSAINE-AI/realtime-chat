import { Module } from "@nestjs/common";
import { ConversationController } from "./ConversationController";




@Module({
  controllers: [
    ConversationController,
  ],
})
export class ChatModule { }