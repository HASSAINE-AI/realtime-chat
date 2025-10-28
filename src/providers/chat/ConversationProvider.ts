import { Prisma } from "@prisma/client";
import { v4 } from "uuid";


import { Global } from "../../Global";
import { PaginationUtil } from "../../utils/PaginationUtil";
import { IConversation } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversation";
import { IConversationMember } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversationMember";
import { IMessage } from "@Hassaine/chatapp-backend/lib/structures/conversations/IMessage";
import { IPage } from "@Hassaine/chatapp-backend/lib/structures/common/IPage";

export namespace ConversationProvider {
  /* -----------------------------------------------------------
    TRANSFORMERS
  ----------------------------------------------------------- */
  export namespace json {
    export const transform = (
      input: Prisma.ConversationGetPayload<ReturnType<typeof select>>,
    ): IConversation => ({
      id: input.id,
      isGroup: input.isGroup,
      createdAt: input.createdAt.toISOString(),
      conversationMembers: input.conversationMembers as unknown as IConversationMember[],
      messages: input.messages as unknown as IMessage[],
      updatedAt: input.updatedAt.toISOString(),
      isOpen: input.isOpen,
    });

    export const select = () =>
      ({
        include: {
          conversationMembers: true,
          messages: true,
        },
      }) satisfies Prisma.ConversationFindManyArgs;
  }

  /* -----------------------------------------------------------
    READERS
  ----------------------------------------------------------- */
  export const index = (
    input: IPage.IRequest,
  ): Promise<IPage<IConversation>> =>
    PaginationUtil.paginate({
      schema: Global.prisma.conversation,
      payload: json.select(),
      transform: json.transform,
    })({
      orderBy: [{ createdAt: "desc" }],
      where: {}
    })(input);

  export const getById = async (id: string): Promise<IConversation> => {
    const record = await Global.prisma.conversation.findFirstOrThrow({
      where: { id },
      ...json.select(),
    });
    return json.transform(record);
  };

  /* -----------------------------------------------------------
    WRITERS
  ----------------------------------------------------------- */
  export const create = async (
    input: IConversation.ICreate,
  ): Promise<IConversation> => {
    const record = await Global.prisma.conversation.create({
      data: {
        id: v4(),
        isGroup: input.isGroup,
        isOpen: input.isOpen,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      ...json.select(),
    });
    return json.transform(record);
  };

  export const update = async (
    id: string,
    input: IConversation.IUpdate,
  ): Promise<IConversation> => {
    const record = await Global.prisma.conversation.update({
      where: { id },
      data: input,
      ...json.select(),
    });
    return json.transform(record);
  };



}
