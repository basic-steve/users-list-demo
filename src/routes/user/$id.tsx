import { createFileRoute } from "@tanstack/react-router";
import { fetchUser } from "api/fetchUser";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UserDetailPage } from "~pages/UserDetailPage";
import { UserDetailRoutePathParamsSchema } from "~types/UserDetailRoutePathParams";
import { Container } from "~ui/Container/Container";

export const Route = createFileRoute("/user/$id")({
  component: UserDetailRoute,
  pendingComponent: () => <span>Loading...</span>,
  errorComponent: (props) => <ErrorBoundary {...props} />,
  params: UserDetailRoutePathParamsSchema,
  loader: ({ context, params }) => {
    const { queryClient } = context;
    const { id } = params;

    return queryClient.ensureQueryData({
      queryKey: ["user", id],
      queryFn: () => fetchUser(Number(id)),
    });
  },
});

function UserDetailRoute() {
  const data = Route.useLoaderData();

  return (
    <Container>
      <UserDetailPage user={data} />
    </Container>
  );
}
