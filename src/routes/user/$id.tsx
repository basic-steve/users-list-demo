import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { UserDetailPage } from "~pages/UserDetailPage";
import { Layout } from "~ui/Layout/Layout";

export const Route = createFileRoute("/user/$id")({
  component: UserDetailRoute,
});

function UserDetailRoute() {
  return (
    <Layout>
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ resetErrorBoundary, error }) => (
              <div>
                There was an error!
                <p>{error.message}</p>
                <button onClick={() => resetErrorBoundary()}>Try again</button>
              </div>
            )}
          >
            <Suspense fallback={<span>Loading...</span>}>
              <UserDetailPage />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </Layout>
  );
}
