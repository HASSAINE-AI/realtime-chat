import {  RandomGenerator } from "@nestia/e2e";
import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";


export const prepare_random_user = (
  email: string,
): IUser.IUpdate => ({
  email: email,
  name: RandomGenerator.name(),
  suspended: RandomGenerator.pick([true, false]),
});
