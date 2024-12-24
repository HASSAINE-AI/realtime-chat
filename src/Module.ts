import { Module } from "@nestjs/common";

import { MonitorModule } from "./controllers/monitors/MonitorModule";
import { UsersModule } from "./controllers/users/UserModule";

@Module({
  imports: [MonitorModule,UsersModule]
})
export class BbsModule {}
