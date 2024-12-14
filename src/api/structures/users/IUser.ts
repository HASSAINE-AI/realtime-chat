import { tags } from "typia";


import { IPost } from "../posts/IPost";

/**
 * user entity.
 *
*/
export interface IUser {
 
  id: string & tags.Format<"uuid">;
  email: string & tags.Format<"email">;
  name: string & tags.Default<"NO DEFINED USER NAME">;
  posts: IPost.IAbridge[];
  suspended: boolean & tags.Default<false>;
}

export namespace IUser {



  export interface IUpdate {
 
    email: string & tags.Format<"email">;
    name: string;
    suspended: boolean & tags.Default<false>;
  }


  /**
   * Store content type of the user.
   */
  export type ICreate = Omit<IUpdate, "suspended">



  export interface IErase {
    password: string;
  }
}
