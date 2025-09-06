import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UsersListPage } from "~pages/UsersListPage";

export const Route = createFileRoute("/")({
  component: IndexRoute,
  errorComponent: (props) => <ErrorBoundary {...props} />,
});

function IndexRoute() {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <UsersListPage />
    </Suspense>
  );
}
