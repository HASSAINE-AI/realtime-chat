import { Prisma, UserStatus } from "@prisma/client";
import { v4 } from "uuid";



import { Global } from "../../Global";
import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { IConversationMember } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversationMember";
import { IConversation } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversation";

export namespace UserProvider {
  /* -----------------------------------------------------------
    TRANSFORMERS
  ----------------------------------------------------------- */
  export namespace json {
    export const transform = (
      input: Prisma.UserGetPayload<ReturnType<typeof select>>,
    ): IUser => ({
      id: input.id,
      username: input.username,
      email: input.email,
      password: input.password,
      suspended: input.suspended,
      createdAt: input.createdAt.toISOString(),
      status: input.status as IUser.UserStatus,
      pictureUrl: input.pictureUrl,
      suspendedAt: input.suspendedAt?.toISOString(),
      conversationMembers: input.conversationMembers as unknown as IConversationMember[],
      conversations: input.conversations as unknown as IConversation[],
    });

    export const select = () =>
      ({
        include: {
          conversationMembers: true,
          conversations: true,
        },
      }) satisfies Prisma.UserFindManyArgs;
  }

  /* -----------------------------------------------------------
    READERS
  ----------------------------------------------------------- */


  export const getById = async (id: string): Promise<IUser> => {
    const record = await Global.prisma.user.findFirstOrThrow({
      where: { id },
      ...json.select(),
    });
    return json.transform(record);
  };


  export const getAll = async (): Promise<IUser[]> => {
    const record = await Global.prisma.user.findMany({
      ...json.select(),
    });
    return record.map(json.transform);
  };

  /* -----------------------------------------------------------
    WRITERS
  ----------------------------------------------------------- */
  export const create = async (input: IUser.ICreate): Promise<IUser> => {
    const record = await Global.prisma.user.create({
      data: {
        id: v4(),
        ...input,
        status: UserStatus.DISCONNECTED,
        suspended: false,
        createdAt: new Date(),
      },
      ...json.select(),
    });
    return json.transform(record);
  };

  export const update = async (
    id: string,
    input: IUser.IUpdate,
  ): Promise<IUser> => {
    const record = await Global.prisma.user.update({
      where: { id },
      data: input,
      ...json.select(),
    });
    return json.transform(record);
  };

  export const suspend = async (id: string): Promise<void> => {
    await Global.prisma.user.update({
      where: { id },
      data: { suspended: true, suspendedAt: new Date() },
    });
  };
}

