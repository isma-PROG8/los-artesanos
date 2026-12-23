"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(
    function () {
      console.error(error);
    },
    [error]
  );

  return (
    <main className="mx-auto max-w-6xl px-6 py-24 text-center">
      <h1 className="text-4xl font-bold">Algo ha salido mal</h1>
      <p className="mt-4 text-muted-foreground">
        No hemos podido cargar esta página. Puede ser un problema de conexión o del servidor.
      </p>
      <Button
        className="mt-8"
        onClick={function () {
          reset();
        }}
      >
        Intentar de nuevo
      </Button>
    </main>
  );
}