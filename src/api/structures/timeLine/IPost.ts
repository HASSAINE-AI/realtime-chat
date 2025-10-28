import { tags } from "typia";
import { IPage } from "../common/IPage";
import { IComment } from "./IComment";
import { IUser } from "../users/IUser";
import { ILikesPost } from "./ILikesPost";

export namespace IPost {
  /**
   * Post entity.
   * Represents an individual post created by a user.
   */
  export interface IPost {
    id: string & tags.Format<"uuid">;
    userId: string & tags.Format<"uuid">;
    content: string;
    imageUrl?: string;
    createdAt: string & tags.Format<"date-time">;
    updatedAt: string & tags.Format<"date-time">;
    user: IUser;
    likes: ILikesPost[];
    comments: IComment[];
  }

  /**
   * Structure for creating a new post.
   */
  export interface ICreate {
    userId: string & tags.Format<"uuid">;
    content: string;
    imageUrl?: string;
  }

  /**
   * Structure for updating an existing post.
   */
  export interface IUpdate {
    content?: string;
    imageUrl?: string;
  }

  /**
   * Summarized information of a post.
   */
  export interface ISummary {
    id: string & tags.Format<"uuid">;
    userId: string & tags.Format<"uuid">;
    content: string;
    createdAt: string & tags.Format<"date-time">;
    updatedAt: string & tags.Format<"date-time">;
  }

  /**
   * Filter and search criteria for posts.
   */
  export interface IRequest extends IPage.IRequest {
    search?: IRequest.ISearch;
    sort?: IPage.Sort<IRequest.SortableColumns>;
  }

  export namespace IRequest {
    /**
     * Search criteria for posts.
     */
    export interface ISearch {
      userId?: string & tags.Format<"uuid">;
      content?: string;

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
     * Sortable columns for posts.
     */
    export type SortableColumns = "userId" | "content" | "createdAt" | "updatedAt";
  }
}
