import Link from "next/link";

import { Card } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

export default async function Page() {
  const session = await requireSession();

  const store = await prisma.store.findUnique({
    where: {
      userId: session.user.id,
    },
    include: {
      products: true,
      categories: true,
    },
  });

  const statistics = [
    ["Produtos", store?.products.length ?? 0],
    [
      "Publicados",
      store?.products.filter(
        (product) => product.status === "PUBLISHED"
      ).length ?? 0,
    ],
    ["Categorias", store?.categories.length ?? 0],
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">
        Visão geral
      </h1>

      <p className="my-3 text-muted-foreground">
        Gerencie seu catálogo digital.
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        {statistics.map(([label, quantity]) => (
          <Card key={label}>
            <p>{label}</p>

            <p className="mt-2 text-3xl font-bold">
              {quantity}
            </p>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <h2 className="font-semibold">
          Seu catálogo público
        </h2>

        {store ? (
          <Link
            href={`/catalogo/${store.slug}`}
            className="text-primary"
          >
            Visualizar catálogo
          </Link>
        ) : (
          <Link
            href="/dashboard/configuracoes"
            className="text-primary"
          >
            Configure sua loja
          </Link>
        )}
      </Card>
    </>
  );
}