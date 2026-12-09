"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import type { Result } from "@/actions/catalog";

interface ActionFormProps {
  action: (state: Result, formData: FormData) => Promise<Result>;
  children?: React.ReactNode;
  label?: string;
  remove?: boolean;
}

export function ActionForm({
  action,
  children,
  label = "Salvar",
  remove = false,
}: ActionFormProps) {
  const [state, dispatch, pending] = useActionState(action, {
    ok: false,
    message: "",
  });

  useEffect(() => {
    if (state.message) {
      if (state.ok) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <form
      action={dispatch}
      className="grid gap-3"
      onSubmit={(event) => {
        if (remove && !window.confirm("Confirma a exclusão?")) {
          event.preventDefault();
        }
      }}
    >
      {children}

      <Button
        disabled={pending}
        className={remove ? "bg-red-700" : undefined}
      >
        {pending ? "Aguarde..." : label}
      </Button>

      {state.message && (
        <p
          role="status"
          className={state.ok ? "text-green-700" : "text-red-700"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}