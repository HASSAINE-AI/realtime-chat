import { Module } from "@nestjs/common";

import { MonitorModule } from "./controllers/monitors/MonitorModule";
import { BbsArticleModule } from "./controllers/bbs/BbsArticlesModule";
import { UsersModule } from "./controllers/users/UsersModule";

@Module({
  imports: [MonitorModule,BbsArticleModule,UsersModule]
})
export class BbsModule {}
