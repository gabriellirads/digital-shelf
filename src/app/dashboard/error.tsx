"use client";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div role="alert">
      <p>Não foi possível carregar o painel.</p>

      <Button onClick={reset}>
        Tentar novamente
      </Button>
    </div>
  );
}