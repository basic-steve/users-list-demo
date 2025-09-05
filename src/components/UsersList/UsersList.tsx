import { UserCard } from "~components/UserCard/UserCard";

import type { UsersListProps } from "./UsersList.types";

export function UsersList({ users }: UsersListProps) {
  return users.map((user) => <UserCard key={user.id} {...user} />);
}
