import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchUsers } from "api/fetchUsers";

import { UsersList } from "~components/UsersList/UsersList";
import type { UsersFetchResponse } from "~types/UsersFetchResponse";

export function UsersListPage() {
  const { data } = useSuspenseQuery<UsersFetchResponse>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  return <UsersList users={data.users} />;
}
