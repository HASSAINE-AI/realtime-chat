import { Controller } from "@nestjs/common";
import { UserProvider } from "../../providers/users/UserProvider";
import core from "@nestia/core";
import { tags } from "typia";
import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";

@Controller("users")
export class UsersController {

  @core.TypedRoute.Get()
  public getAll(): Promise<IUser[]> {
    return UserProvider.getAll();
  }

  @core.TypedRoute.Post()
  public create(
    @core.TypedBody() input: IUser.ICreate,
  ): Promise<IUser> {
    return UserProvider.create(input);
  }

    @core.TypedRoute.Get(":id")
    public at(
      @core.TypedParam("id") id: string & tags.Format<"uuid">,
    ): Promise<IUser> {
      return UserProvider.at(id);
    }


    @core.TypedRoute.Put(":id")
      public update(
        @core.TypedParam("id") id: string & tags.Format<"uuid">,
        @core.TypedBody() input: IUser.IUpdate,
      ): Promise<IUser> {
        return UserProvider.update(id)(input);
      }
}