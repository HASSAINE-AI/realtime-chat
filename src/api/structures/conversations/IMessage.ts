import { tags } from "typia";


export interface IMessage {
  messageId: string & tags.Format<"uuid">;
  conversationId: string & tags.Format<"uuid">;
  senderId: string & tags.Format<"uuid">;
  content: string;
  received: boolean;
  createdAt: string & tags.Format<"date-time">;
}

export namespace IMessage {
 
  export interface ICreate {
    conversationId: string & tags.Format<"uuid">;
    senderId: string & tags.Format<"uuid">;
    content: string;
  }

  export interface IUpdate {
    content?: string;
    received?: boolean;
  }
}
