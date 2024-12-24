import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { BbsGlobal } from "../../Global";
import { Prisma } from "@prisma/client";
import { v4 } from "uuid";
import { isNotNullish } from "../../utils/CodeUtil";

export namespace UserProvider {

  export namespace json {
    export const transform = (
      input: Prisma.UserGetPayload<Prisma.UserFindManyArgs>,
    ): IUser => ({
     ...input,
      createdAt: input.createdAt.toISOString(),
      suspendedAt : input.suspendedAt?.toISOString(),
      conversationMembers: [],
      conversations:[]
    });
  }

  export const getAll = async (): Promise<IUser[]> => {
    const records = await BbsGlobal.prisma.user.findMany();
    return records.map(json.transform)
  };




  export function create(input: IUser.ICreate): Promise<IUser> {
    return BbsGlobal.prisma.user.create({
      data: {
        ...input,
        suspended:false,
        id: v4(),
       
      },
    }).then(json.transform);
  }

  export const at = async (id: string): Promise<IUser> => {
    const record = await BbsGlobal.prisma.user.findFirstOrThrow({
      where: {
        id,
      },
    });
    return json.transform(record);
  };

  export const update =
      (id: string) =>
      async (
        input: IUser.IUpdate,
      ): Promise<IUser> => {
    const record = await BbsGlobal.prisma.user.update({
      where: {
        id,
      },
      data: {
        ...input,
        ...(isNotNullish(input.password) && {password : input.password}),
        ...(isNotNullish(input.pictureUrl) && {pictureUrl : input.pictureUrl}),
        ...(isNotNullish(input.email) && {email : input.email}),
        ...(isNotNullish(input.username) && {username : input.username}),
        ...(isNotNullish(input.suspended) && {suspended : input.suspended}),
      },
    });
    return json.transform(record);
  };



}