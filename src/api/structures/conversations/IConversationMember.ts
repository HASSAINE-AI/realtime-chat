import { tags } from "typia";
import { IUser } from "../users/IUser";


export interface IConversationMember {
  userId: string & tags.Format<"uuid">;
  conversationId: string & tags.Format<"uuid">;
  isAdmin: boolean;
  user: IUser;
}

export namespace IConversationMember {

  export interface ICreate {
    userId: string & tags.Format<"uuid">;
    conversationId: string & tags.Format<"uuid">;
    isAdmin?: boolean;
  }
}
