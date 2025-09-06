import { Button } from "~ui/Button/Button";
import { Container } from "~ui/Container/Container";

import type { ErrorBoundaryProps } from "./ErrorBoundary.types";

export function ErrorBoundary({ reset, error }: ErrorBoundaryProps) {
  return (
    <Container>
      <main className="space-y-4 p-4">
        <h1 className="text-xl font-bold">There was an error!</h1>
        <pre>{error.message}</pre>
        <Button onClick={() => reset()}>Try again</Button>
      </main>
    </Container>
  );
}
