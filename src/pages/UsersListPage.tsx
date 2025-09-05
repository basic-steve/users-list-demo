import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchUsers } from "api/fetchUsers";

import { UserCard } from "~components/UserCard/UserCard";
import type { UsersFetchResponse } from "~types/UsersFetchResponse";

export function UsersListPage() {
  const { data } = useSuspenseQuery<UsersFetchResponse>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return data.users.map((user) => <UserCard key={user.id} {...user} />);
}
