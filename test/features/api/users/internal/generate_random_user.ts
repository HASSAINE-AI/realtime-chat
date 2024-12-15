import typia from "typia";

import BbsApi from "@Hassaine/chatapp-backend/lib/index";
import { prepare_random_user } from "./prepare_random_user";
import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";

export const generate_random_user = async (
  connection: BbsApi.IConnection,
  email?: string,
): Promise<IUser> => {
  const user: IUser = await BbsApi.functional.users.create(
    connection,
    {
      ...prepare_random_user(email ?? "user@email.com"),
    },
  );
  return typia.assertEquals(user);
};
