import { tags } from "typia";
import { IConversationMember } from "./IConversationMember";
import { IMessage } from "./IMessage";


export interface IConversation {
  id: string & tags.Format<"uuid">;
  isGroup: boolean;
  createdAt: string & tags.Format<"date-time">;
  updatedAt: string & tags.Format<"date-time">;
  conversationMembers: IConversationMember[];
  isOpen: boolean;
  messages: IMessage[];
}

export namespace IConversation {
  export interface ICreate {
    isGroup: boolean;
    isOpen: boolean;

  }

  export interface IUpdate {
    isGroup?: boolean;
  }
}
