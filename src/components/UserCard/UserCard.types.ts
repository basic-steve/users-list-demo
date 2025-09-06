import type { User } from "~types/User";

export interface UserCardProps
  extends Pick<
    User,
    "id" | "username" | "firstName" | "lastName" | "email" | "image" | "role"
  > {}
