import { queryOptions } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { fetchUsers } from "api/fetchUsers";
import { filterUsers } from "api/filterUsers";
import { searchUsers } from "api/searchUsers";
import { z } from "zod";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UsersListPage } from "~pages/UsersListPage";

const DEFAULT_LIMIT = 30;

export const RouteSearchParamsSchema = z.object({
  skip: z.number().min(0).optional(),
  email: z.string().optional(),
  filterKey: z.string().optional(),
  filterValue: z.string().optional(),
});

export type RouteSearchParams = z.infer<typeof RouteSearchParamsSchema>;

export const Route = createFileRoute("/")({
  component: IndexRoute,
  pendingComponent: () => <span>Loading...</span>,
  errorComponent: (props) => <ErrorBoundary {...props} />,
  validateSearch: RouteSearchParamsSchema,
  loaderDeps: ({ search: { skip, filterKey, filterValue, email } }) => ({
    skip,
    filterKey,
    filterValue,
    email,
  }),
  loader: ({ context, deps }) => {
    const { skip = 0, filterKey, filterValue, email } = deps;
    const { queryClient } = context;

    if (email) {
      return queryClient.ensureQueryData(
        queryOptions({
          queryKey: ["users", skip, email],
          queryFn: () => searchUsers({ limit: DEFAULT_LIMIT, skip, email }),
        }),
      );
    }

    if (filterKey != undefined && filterValue != undefined) {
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
