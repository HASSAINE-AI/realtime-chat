import { TestValidator } from "@nestia/e2e";

import BbsApi from "@Hassaine/chatapp-backend/lib/index";
import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { generate_random_user } from "./internal/generate_random_user";

export const test_api_user_update = async (
  connection: BbsApi.IConnection,
): Promise<void> => {
  const user: IUser = await generate_random_user(
    connection,
    "user-test-1@email.com",
  );



   await BbsApi.functional.users.update(connection, user.id, {
    name: "new name",
    email: user.email,
    suspended: true,    
  })


  

  const read: IUser = await BbsApi.functional.users.at(
    connection,
    user.id,
  );
  TestValidator.equals("read")(read)({
    ...user,
    name: "new name",
    suspended: true, 
  });
};
