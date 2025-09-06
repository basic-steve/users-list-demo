import { UserCard } from "~components/UserCard/UserCard";
import { Layout } from "~ui/Layout/Layout";

import type { UsersListProps } from "./UsersList.types";

export function UsersList({ users }: UsersListProps) {
  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="p-4 text-2xl font-bold md:text-3xl">Users List</h1>
        </div>
      </header>

      <div className="overflow-y-auto">
        <Layout>
          <ul className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <li key={user.id}>
                <UserCard {...user} />
              </li>
            ))}
          </ul>
        </Layout>
      </div>
    </div>
  );
}
