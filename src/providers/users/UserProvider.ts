import { IUser } from "@Hassaine/chatapp-backend/lib/structures/users/IUser";
import { BbsGlobal } from "../../Global";
import { Prisma } from "@prisma/client";
import { PostProvider } from "../posts/PostProvider";
import { v4 } from "uuid";

export namespace UserProvider {

  export namespace json {
    export const transform = (
      input: Prisma.UserGetPayload<ReturnType<typeof select>>,
    ): IUser => ({
      id: input.id,
      email: input.email,
      name: input.name ?? "NO DEFINED USER NAME",
      suspended: input.suspended,
      posts: input.posts.map(PostProvider.json.transform),
    });

    export const select = () =>
      ({
        include: {
          posts : PostProvider.json.select(),
        } as const,
      }) satisfies Prisma.UserFindManyArgs;
  }

  export const getAll = async (): Promise<IUser[]> => {
    const records = await BbsGlobal.prisma.user.findMany({...json.select()});
    return  records.map(json.transform)
  }; 




  export function create(input: IUser.ICreate): Promise<IUser> {
    return BbsGlobal.prisma.user.create({
      data: {
        id: v4(),
        email: input.email,
        name: input.name ?? null,
      },
      ...json.select(),
    }).then(json.transform);
  }
}