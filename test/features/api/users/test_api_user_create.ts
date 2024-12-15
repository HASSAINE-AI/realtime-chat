import {  RandomGenerator, TestValidator } from "@nestia/e2e";
import BbsApi from "@Hassaine/chatapp-backend/lib/index";

import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { IPost } from "@Hassaine/chatapp-backend/lib/structures/posts/IPost";

export const test_api_user_create = async (
  connection: BbsApi.IConnection,
): Promise<void> => {
  // PREPARE INPUT DATA
  const input: IUser.ICreate = {
    email: "test-user@email.com",
    name: RandomGenerator.name(),
  };

  // DO CREATE
  const user: IUser = await BbsApi.functional.users.create(
    connection,
    input,
  );

  // VALIDATE WHETHER EXACT DATA IS INSERTED
  TestValidator.equals("create")({
    email: input.email,
    name: input.name,
    suspended: false,
    posts : [] as IPost.IAbridge[],
  })(user);

  // COMPARE WITH READ DATA
  const read: IUser = await BbsApi.functional.users.at(
    connection,
    user.id,
  );
  TestValidator.equals("read")(read)(user);
};
