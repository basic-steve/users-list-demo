import z from "zod";

import { UserSchema } from "./User";

export const UsersFetchResponseSchema = z.object({
  users: z.array(UserSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type UsersFetchResponse = z.infer<typeof UsersFetchResponseSchema>;
