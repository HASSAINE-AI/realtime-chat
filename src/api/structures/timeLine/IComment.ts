import { tags } from "typia";



export interface IComment {
  id: string & tags.Format<"uuid">;
  postId: string & tags.Format<"uuid">;
  userId: string & tags.Format<"uuid">;
  content: string;
  createdAt: string & tags.Format<"date-time">;
  updatedAt: string & tags.Format<"date-time">;
}
export namespace IComment {


  export interface ICreate {
    postId: string & tags.Format<"uuid">;
    userId: string & tags.Format<"uuid">;
    content: string;
  }

  export interface IUpdate {
    content?: string;
  }
}
