import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { Controller } from "@nestjs/common";
import { UserProvider } from "../../providers/users/UserProvider";
import core from "@nestia/core";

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
}