import { tags } from "typia";


/**
 * Represents a like on a post in the timeline.
 */
export interface ILikesPost {
  id: string & tags.Format<"uuid">;
  userId: string & tags.Format<"uuid">;
  postId: string & tags.Format<"uuid">;
  likedAt: string & tags.Format<"date-time">;
}
export namespace ILikesPost {
 

  export interface ICreate {
    userId: string & tags.Format<"uuid">;
    postId: string & tags.Format<"uuid">;
  }
}
