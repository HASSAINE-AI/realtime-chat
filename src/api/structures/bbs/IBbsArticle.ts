import { tags } from "typia";

import { IAttachmentFile } from "../common/IAttachmentFile";
import { IPage } from "../common/IPage";

/**
 * Article entity.
 *
 * `IBbsArticle* is a super-type entity of all kinds of articles in the current
 * backend system, literally shaping individual articles of the bulletin board.
 *
 * And, as you can see, the elements that must inevitably exist in the article,
 * such as the `title` or the `body`, do not exist in the `IBbsArticle`, but exist
 * in the subsidiary entity, {@link IBbsArticle.ISnapshot ISnapshot}, as a 1: N relationship,
 * which is because a new snapshot record is published every time the article is
 * modified.
 *
 * The reason why a new snapshot record is published every time the article is
 * modified is to preserve the evidence. Due to the nature of e-community, there
 * is always a threat of dispute among the participants. And it can happen that
 * disputes arise through articles or {@link IBbsArticleComment comments}, and to
 * prevent such things as modifying existing articles to manipulate the situation,
 * the article is designed in this structure.
 *
 * In other words, to keep evidence, and prevent fraud.
 *
 * @template Snapshot Snapshot content type of the article
 * @author Samchon
 */
export interface IBbsArticle {
 
  id: string & tags.Format<"uuid">;

  
  writer: string;


  snapshots: IBbsArticle.ISnapshot[] & tags.MinItems<1>;


  created_at: string & tags.Format<"date-time">;
}

export namespace IBbsArticle {
  export type Format = "txt" | "md" | "html";

  export interface ISnapshot extends Omit<IUpdate, "password"> {

    id: string & tags.Format<"uuid">;

   
    created_at: string & tags.Format<"date-time">;
  }

  export interface IUpdate {
 
    format: Format;


    title: string;


    body: string;

  
    files: IAttachmentFile.ICreate[];

 
    password: string;
  }

  export interface IRequest extends IPage.IRequest {
  
    search?: IRequest.ISearch;

  
    sort?: IPage.Sort<IRequest.SortableColumns>;
  }
  export namespace IRequest {
  
    export interface ISearch {
      writer?: string;
      title?: string;
      body?: string;
      title_or_body?: string;

      /**
       * @format date-time
       */
      from?: string;

      /**
       * @format date-time
       */
      to?: string;
    }

    /**
     * Sortable columns of {@link IBbsArticle}.
     */
    export type SortableColumns =
      | "writer"
      | "title"
      | "created_at"
      | "updated_at";
  }

  /**
   * Summarized information of the article.
   */
  export interface ISummary {
    /**
     * Primary Key.
     */
    id: string & tags.Format<"uuid">;

    /**
     * Writer of the article.
     */
    writer: string;

    /**
     * Title of the last snapshot.
     */
    title: string;

    /**
     * Creation time of the article.
     */
    created_at: string & tags.Format<"date-time">;

    /**
     * Modification time of the article.
     *
     * In other words, the time when the last snapshot was created.
     */
    updated_at: string & tags.Format<"date-time">;
  }

  /**
   * Abriged information of the article.
   */
  export interface IAbridge extends ISummary, Omit<IUpdate, "password"> {}

  /**
   * Store content type of the article.
   */
  export interface ICreate extends IUpdate {
    writer: string;
  }



  export interface IErase {
    password: string;
  }
}
