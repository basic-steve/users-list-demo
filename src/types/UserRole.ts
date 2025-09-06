import { z } from "zod";

export const UserRoleSchema = z.union([
  z.literal("admin"),
  z.literal("moderator"),
  z.literal("user"),
]);

export type UserRole = z.infer<typeof UserRoleSchema>;
