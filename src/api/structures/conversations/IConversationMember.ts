import { tags } from "typia";


export interface IConversationMember {
  userId: string & tags.Format<"uuid">;
  conversationId: string & tags.Format<"uuid">;
  isAdmin: boolean;
}

export namespace IConversationMember {

  export interface ICreate {
    userId: string & tags.Format<"uuid">;
    isAdmin?: boolean;
  }
}
