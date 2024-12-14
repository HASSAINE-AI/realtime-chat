import { IPost } from "@Hassaine/chatapp-backend/lib/structures/posts/IPost";
import { Prisma } from "@prisma/client";

export namespace PostProvider {
  export namespace json {
    export const transform = (
      input: Prisma.PostGetPayload<ReturnType<typeof select>>,
    ): IPost.IAbridge => ({
      title: input.title,
      content: input.content ?? "",
      published: input.published,
      createdAt: input.createdAt.toISOString(),
      id: input.id.toString(),
      authorId: "",
      updatedAt: input.updatedAt.toISOString(),
    });
    
    export const select = () => ({}) satisfies Prisma.PostFindManyArgs;
  }
}