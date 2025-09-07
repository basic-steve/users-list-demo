import { queryOptions } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { fetchUsers } from "api/fetchUsers";
import { filterUsers } from "api/filterUsers";
import { searchUsers } from "api/searchUsers";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UsersListPage } from "~pages/UsersListPage";
import { IndexRouteSearchParamsSchema } from "~types/IndexRouteSearchParams";

const DEFAULT_LIMIT = 30;

export const Route = createFileRoute("/")({
  component: IndexRoute,
  pendingComponent: () => <span>Loading...</span>,
  errorComponent: (props) => <ErrorBoundary {...props} />,
  validateSearch: IndexRouteSearchParamsSchema,
  loaderDeps: ({ search: { skip, filterKey, filterValue, email } }) => ({
    skip,
    filterKey,
    filterValue,
    email,
  }),
  loader: ({ context, deps }) => {
    const { skip = 0, filterKey, filterValue, email } = deps;
    const { queryClient } = context;

    if (email != undefined && email !== "") {
      return queryClient.ensureQueryData(
        queryOptions({
          queryKey: ["users", skip, email],
          queryFn: () => searchUsers({ limit: DEFAULT_LIMIT, skip, email }),
        }),
      );
    }

    if (
      filterKey != undefined &&
      filterValue != undefined &&
      filterValue !== ""
    ) {
      return queryClient.ensureQueryData(
        queryOptions({
          queryKey: ["users", skip, filterKey, filterValue],
          queryFn: () =>
            filterUsers({ limit: DEFAULT_LIMIT, skip, filterKey, filterValue }),
        }),
      );
    }

    return queryClient.ensureQueryData(
      queryOptions({
        queryKey: ["users", skip],
        queryFn: () => fetchUsers({ limit: DEFAULT_LIMIT, skip }),
      }),
    );
  },
});

function IndexRoute() {
  const params = Route.useSearch();
  const data = Route.useLoaderData();

  return <UsersListPage {...data} limit={DEFAULT_LIMIT} params={params} />;
}
