import { Module } from "@nestjs/common";

import { MonitorModule } from "./controllers/monitors/MonitorModule";
import { BbsArticleModule } from "./controllers/bbs/BbsArticlesModule";

@Module({
  imports: [MonitorModule,BbsArticleModule]
})
export class BbsModule {}
