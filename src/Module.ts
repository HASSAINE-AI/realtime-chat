import { Module } from "@nestjs/common";

import { MonitorModule } from "./controllers/monitors/MonitorModule";
import { UsersModule } from "./controllers/users/UserModule";
import { ChatModule } from "./controllers/chats/ChatModule";

@Module({
  imports: [MonitorModule, UsersModule, ChatModule]
})
export class BbsModule { }
