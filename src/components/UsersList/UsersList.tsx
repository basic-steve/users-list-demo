import { UserCard } from "~components/UserCard/UserCard";

import type { UsersListProps } from "./UsersList.types";

export function UsersList({ users }: UsersListProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <li key={user.id}>
          <UserCard {...user} />
        </li>
      ))}
    </ul>
  );
}
