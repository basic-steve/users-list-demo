import { UserCard } from "~components/UserCard/UserCard";

import type { UsersListProps } from "./UsersList.types";

export function UsersList({ users }: UsersListProps) {
  return (
    <>
      <h1 className="p-4 text-2xl font-bold md:text-3xl">Users List</h1>
      <ul className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <li>
            <UserCard key={user.id} {...user} />
          </li>
        ))}
      </ul>
    </>
  );
}
