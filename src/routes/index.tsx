import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { z } from "zod";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UsersListPage } from "~pages/UsersListPage";

export const Route = createFileRoute("/")({
  component: IndexRoute,
  errorComponent: (props) => <ErrorBoundary {...props} />,
  validateSearch: z.object({
    limit: z.coerce.number().int().min(30).optional(),
    skip: z.coerce.number().int().optional(),
  }),
});

function IndexRoute() {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <UsersListPage />
    </Suspense>
  );
}
