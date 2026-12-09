
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";
import { loginSchema, signupSchema } from "@/schemas/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";


interface AuthFormProps {
  signup?: boolean;
}


export function AuthForm({ signup = false }: AuthFormProps) {

  const router = useRouter();

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    };


    const schema = signup ? signupSchema : loginSchema;

    const validation = schema.safeParse(data);

    if (!validation.success) {
      setError(
        "Confira os campos e use uma senha de pelo menos 8 caracteres."
      );

      return;
    }


    setBusy(true);

    try {

  
      const result = signup
        ? await authClient.signUp.email(data)
        : await authClient.signIn.email({
            email: data.email,
            password: data.password,
          });



      if (result.error) {
        setError("Não foi possível autenticar. Confira seus dados.");
        return;
      }


      router.push("/dashboard");
      router.refresh();

    } catch {

      setError("Falha de conexão. Confira o servidor.");

    } finally {

      setBusy(false);

    }
  }


  return (
    <Card className="mx-auto my-12 w-full max-w-md">

      {/* Título */}
      <h1 className="text-2xl font-bold">
        {signup ? "Crie sua conta" : "Bem-vindo de volta"}
      </h1>

      <p className="my-3 text-sm text-muted-foreground">
        Acesse seu catálogo digital.
      </p>

      <form
        className="grid gap-4"
        onSubmit={handleSubmit}
      >

        {signup && (
          <label>
            Nome completo

            <Input
              name="name"
              required
              autoComplete="name"
            />
          </label>
        )}


        <label>
          E-mail

          <Input
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </label>


    
        <label>
          Senha

          <Input
            name="password"
            type="password"
            minLength={8}
            required
            autoComplete={
              signup ? "new-password" : "current-password"
            }
          />
        </label>


        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}



        <Button disabled={busy}>
          {busy
            ? "Aguarde..."
            : signup
              ? "Criar conta"
              : "Entrar"}
        </Button>

      </form>


      {}
      <Link
        className="mt-4 block text-center text-sm text-primary"
        href={signup ? "/login" : "/cadastro"}
      >
        {signup ? "Já tenho uma conta" : "Criar uma conta"}
      </Link>

    </Card>
  );
}
