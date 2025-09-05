import type { User } from "~types/User";

export interface UsersFetchResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
