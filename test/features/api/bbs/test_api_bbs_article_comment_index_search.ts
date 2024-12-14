import { ArrayUtil, TestValidator } from "@nestia/e2e";

import BbsApi from "@Hassaine/chatapp-backend/lib/index";
import { IBbsArticle } from "@Hassaine/chatapp-backend/lib/structures/bbs/IBbsArticle";
import { IBbsArticleComment } from "@Hassaine/chatapp-backend/lib/structures/bbs/IBbsArticleComment";
import { IPage } from "@Hassaine/chatapp-backend/lib/structures/common/IPage";

import { generate_random_article } from "./internal/generate_random_article";
import { generate_random_comment } from "./internal/generate_random_comment";

export const test_api_bbs_article_comment_index_search = async (
  connection: BbsApi.IConnection,
): Promise<void> => {
  const article: IBbsArticle = await generate_random_article(connection);
  await ArrayUtil.asyncRepeat(REPEAT)(() =>
    generate_random_comment(connection, article),
  );

  const expected: IPage<IBbsArticleComment> =
    await BbsApi.functional.bbs.articles.comments.index(
      connection,
      article.id,
      {
        limit: REPEAT,
      },
    );

  const validator = TestValidator.search("search")(
    async (search: IBbsArticle.IRequest.ISearch) => {
      const page: IPage<IBbsArticleComment> =
        await BbsApi.functional.bbs.articles.comments.index(
          connection,
          article.id,
          {
            search,
            limit: REPEAT,
          },
        );
      return page.data;
    },
  )(expected.data, 2);

  await validator({
    fields: ["writer"],
    values: (arc) => [arc.writer],
    request: ([writer]) => ({ writer }),
    filter: (arc, [name]) => arc.writer.includes(name),
  });
  await validator({
    fields: ["body"],
    values: (arc) => [arc.snapshots.at(-1)!.body],
    request: ([body]) => ({ body }),
    filter: (arc, [title]) => arc.snapshots.some((s) => s.body.includes(title)),
  });
};

const REPEAT = 25;
