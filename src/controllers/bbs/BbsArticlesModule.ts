import { Module } from "@nestjs/common";


import { BbsArticleCommentsController } from "./BbsArticleCommentsController";
import { BbsArticlesController } from "./BbsArticlesController";

@Module({
  controllers: [
    BbsArticlesController,
    BbsArticleCommentsController,
  ],
})
export class BbsArticleModule {}
