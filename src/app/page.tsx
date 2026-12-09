import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <section className="max-w-2xl">
        <p className="font-semibold text-primary">
          CATÁLOGO DIGITAL
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Sua loja, em um único link.
        </h1>

        <p className="my-6 text-lg text-muted-foreground">
          Organize seus produtos e compartilhe seu catálogo
          com seus clientes.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/cadastro">
              Criar minha conta
            </Link>
          </Button>

          <Button
            asChild
            className="bg-white text-primary border border-border"
          >
            <Link href="/login">
              Entrar
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-3">
        {[
          "Organize seus produtos",
          "Crie categorias",
          "Compartilhe seu catálogo",
        ].map((title) => (
          <Card key={title}>
            <h2 className="font-semibold">
              {title}
            </h2>
          </Card>
        ))}
      </section>
    </main>
  );
}