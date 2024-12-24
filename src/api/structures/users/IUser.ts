import { tags } from "typia";
import { IConversationMember } from "../conversations/IConversationMember";
import { IConversation } from "../conversations/IConversation";



/**
 * user entity.
 *
*/
export interface IUser {

  id: string & tags.Format<"uuid">;
  username :string ;
  password : string;
  email: string & tags.Format<"email">;
  suspended: boolean & tags.Default<false>;
  createdAt: string & tags.Format<"date-time">;
  status  : IUser.UserStatus & tags.Default<"DISCONNECTED">
  pictureUrl : string;
  suspendedAt ?: string & tags.Format<"date-time">;
  conversationMembers: IConversationMember[];
  conversations : IConversation[];
}

export namespace IUser {

 export  type UserStatus = "CONNECTED" | "DISCONNECTED" | "RECENTLY";


  export interface IUpdate {

    email: string & tags.Format<"email">;
    username: string;
    pictureUrl : string;
    password: string;
    status: IUser.UserStatus;
    suspended?: boolean & tags.Default<false>;
  }


  /**
   * Store content type of the user.
   */
  export type ICreate = Omit<IUpdate, "status">




}