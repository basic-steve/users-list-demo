import { useTranslation } from "react-i18next";

import { Button } from "~ui/Button/Button";
import { Container } from "~ui/Container/Container";

import type { ErrorBoundaryProps } from "./ErrorBoundary.types";

export function ErrorBoundary({ reset, error }: ErrorBoundaryProps) {
  const { t: errors } = useTranslation("errors");

  return (
    <Container>
      <main className="space-y-4 p-4">
        <h1 className="text-xl font-bold">{errors("error.title")}</h1>
        <pre>{error.message}</pre>
        <Button onClick={() => reset()}>{errors("error.button.reset")}</Button>
      </main>
    </Container>
  );
}
