"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function Logout() {
  const router = useRouter();
  const [error, setError] = useState(false);

  async function handleLogout() {
    try {
      const result = await authClient.signOut();

      if (result.error) {
        throw new Error();
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setError(true);
    }
  }

  return (
    <div>
      <Button onClick={handleLogout}>
        Sair
      </Button>

      {error && (
        <p role="alert">
          Não foi possível sair.
        </p>
      )}
    </div>
  );
}