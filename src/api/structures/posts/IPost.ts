import { tags } from "typia";

import { IPage } from "../common/IPage";
import { IUser } from "../users/IUser";


export interface IPost {
  id: string & tags.Format<"uuid">;
  title: string; 
  content?: string; 
  published: boolean & tags.Default<false>;
  author : IUser & tags.MaxItems<1>;
  authorId: string & tags.Format<"uuid">;
  createdAt: string & tags.Format<"date-time">;
  updatedAt: string & tags.Format<"date-time">;
  archived: boolean & tags.Default<false>;
}

export namespace IPost {

 

  export interface IUpdate {
    title: string; 
    content?: string; 
    published: boolean & tags.Default<false>;
    archived: boolean & tags.Default<false>;
  }

  export interface IRequest extends IPage.IRequest {
  
    search?: IRequest.ISearch;

  
    sort?: IPage.Sort<IRequest.SortableColumns>;
  }
  export namespace IRequest {
  
    export interface ISearch {
      title?: string;
      content?: string;
      published?: boolean;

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
     * Sortable columns of {@link IPost}.
     */
    export type SortableColumns =
      | "title"
      | "createdAt"
      | "updatedAt";
  }

  /**
   * Summarized information of the poste.
   */
  export interface ISummary {
    /**
     * Primary Key.
     */
    id: string & tags.Format<"uuid">;

    /**
     * Writer of the poste.
     */
    authorId: string;

    /**
     * Title of the last snapshot.
     */
    title: string;

    /**
     * Creation time of the poste.
     */
    createdAt: string & tags.Format<"date-time">;

    /**
     * Modification time of the poste.
     *
     * In other words, the time when the last snapshot was created.
     */
    updatedAt: string & tags.Format<"date-time">;
  }

  /**
   * Abriged information of the poste.
   */
  export interface IAbridge extends ISummary, Omit<IUpdate, "archived"> {}

  /**
   * Store content type of the poste.
   */
  export interface ICreate extends IUpdate {
    authorId: string;
  }



  export interface IErase {
    archived: boolean;
  }
}
