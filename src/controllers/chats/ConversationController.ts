import { Controller } from "@nestjs/common";
import core from "@nestia/core";
import { tags } from "typia";
import { IConversation } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversation";
import { ConversationProvider } from "../../providers/chat/ConversationProvider";
import { ConversationMemberProvider } from "../../providers/chat/ConversationMemberProvider";
import { IConversationMember } from "@Hassaine/chatapp-backend/lib/structures/conversations/IConversationMember";

@Controller("conversations")
export class ConversationController {



  @core.TypedRoute.Post()
  public create(
    @core.TypedBody() input: IConversation.ICreate,
  ): Promise<IConversation> {
    return ConversationProvider.create(input);
  }

  @core.TypedRoute.Get(":id")
  public at(
    @core.TypedParam("id") id: string & tags.Format<"uuid">,
  ): Promise<IConversation> {
    return ConversationProvider.getById(id);
  }





  @core.TypedRoute.Put(":id")
  public update(
    @core.TypedParam("id") id: string & tags.Format<"uuid">,
    @core.TypedBody() input: IConversation.IUpdate,
  ): Promise<IConversation> {
    return ConversationProvider.update(id, input);
  }

  @core.TypedRoute.Post("members/:id")
  public addMember(
    @core.TypedParam("id") id: string & tags.Format<"uuid">,
    @core.TypedBody() input: IConversationMember.ICreate,
  ): Promise<IConversationMember> {
    return ConversationMemberProvider.addMember(id, input);
  }


  @core.TypedRoute.Delete("members/:id/users/:userId")
  public removeMember(
    @core.TypedParam("id") id: string & tags.Format<"uuid">,
    @core.TypedParam("userId") userId: string & tags.Format<"uuid">,
  ): Promise<boolean> {
    return ConversationMemberProvider.removeMember(id, userId);
  }
}