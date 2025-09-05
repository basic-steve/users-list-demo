import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { fetchUser } from "api/fetchUser";

import type { User } from "~types/User";

const route = getRouteApi("/user/$id");

export function UserDetailPage() {
  const { id } = route.useParams();
  const { data } = useSuspenseQuery<User>({
    queryKey: ["user", id],
    queryFn: () => fetchUser(Number(id)),
  });

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
