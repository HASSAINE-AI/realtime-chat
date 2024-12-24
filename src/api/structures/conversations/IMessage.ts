import { tags } from "typia";
import { IPage } from "../common/IPage";
import { IUser } from "../users/IUser";
import { IConversation } from "./IConversation";


  /**
   * Message entity.
   * Represents an individual message in a conversation.
   */
  export interface IMessage {
    messageId: string & tags.Format<"uuid">;
    conversationId: string & tags.Format<"uuid">;
    senderId: string & tags.Format<"uuid">;
    content: string;
    received: boolean;
    createdAt: string & tags.Format<"date-time">;
    conversation: IConversation;
    sender: IUser;
  }
export namespace IMessage {


  /**
   * Structure for creating a new message.
   */
  export interface ICreate {
    conversationId: string & tags.Format<"uuid">;
    senderId: string & tags.Format<"uuid">;
    content: string;
  }

  /**
   * Structure for updating an existing message.
   */
  export interface IUpdate {
    content?: string;
    received?: boolean;
  }

  /**
   * Filter and search criteria for messages.
   */
  export interface IRequest extends IPage.IRequest {
    search?: IRequest.ISearch;
    sort?: IPage.Sort<IRequest.SortableColumns>;
  }

  export namespace IRequest {
    /**
     * Search criteria for messages.
     */
    export interface ISearch {
      senderId?: string & tags.Format<"uuid">;
      conversationId?: string & tags.Format<"uuid">;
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
     * Sortable columns for messages.
     */
    export type SortableColumns = "senderId" | "conversationId" | "createdAt" | "content";
  }
}
