import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import { ErrorBoundary } from "~components/ErrorBoundary/ErrorBoundary";
import { UserDetailPage } from "~pages/UserDetailPage";
import { Layout } from "~ui/Layout/Layout";

export const Route = createFileRoute("/user/$id")({
  component: UserDetailRoute,
  errorComponent: (props) => <ErrorBoundary {...props} />,
});

function UserDetailRoute() {
  return (
    <Layout>
      <Suspense fallback={<span>Loading...</span>}>
        <UserDetailPage />
      </Suspense>
    </Layout>
  );
}
