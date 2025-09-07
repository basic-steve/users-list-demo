import { createFileRoute } from "@tanstack/react-router";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UserDetailPage } from "~pages/UserDetailPage";
import { Container } from "~ui/Container/Container";

export const Route = createFileRoute("/user/$id")({
  component: UserDetailRoute,
  pendingComponent: () => <span>Loading...</span>,
  errorComponent: (props) => <ErrorBoundary {...props} />,
});

function UserDetailRoute() {
  return (
    <Container>
      <UserDetailPage />
    </Container>
  );
}
