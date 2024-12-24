import { Prisma } from "@prisma/client";
import { Global } from "../../Global";
import { IConversationMember } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversationMember";

export namespace ConversationMemberProvider {

  export namespace json {
    export const transform = (
      input: Prisma.ConversationMemberGetPayload<ReturnType<typeof select>>,
    ): IConversationMember => ({
      userId: input.userId,
      conversationId: input.conversationId,
      isAdmin: input.isAdmin,
    });

    export const select = () =>
      ({
        include: {
        },
      }) satisfies Prisma.ConversationMemberFindManyArgs;
  }


  export const addMember = async (
    conversationId: string,
    input: IConversationMember.ICreate,
  ): Promise<IConversationMember> => {
    const record = await Global.prisma.conversationMember.create({
      data: {
        conversationId,
        userId: input.userId,
        isAdmin: input.isAdmin,
      },
      ...json.select(),
    });
    return json.transform(record);
  };

  export const removeMember = async (
    conversationId: string,
    userId: string,
  ): Promise<boolean> => {
    const { count } = await Global.prisma.conversationMember.deleteMany({
      where: { conversationId, userId },
    });

    if (count === 0) {
      throw new Error("User is not a member of this conversation");
    }
    return true;
  };
}
