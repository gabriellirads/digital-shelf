import Link from "next/link";

import { ownStore } from "@/lib/store";
import { prisma } from "@/lib/prisma";
import { mutate } from "@/actions/catalog";

import { ActionForm } from "@/components/action-form";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default async function Page() {
  const store = await ownStore();

  if (!store) {
    return (
      <Link href="/dashboard/configuracoes">
        Configure sua loja primeiro →
      </Link>
    );
  }

  const categories = await prisma.category.findMany({
    where: {
      storeId: store.id,
    },
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">
        Categorias
      </h1>

      <Card>
        <ActionForm
          action={mutate.bind(null, "category", "save", null)}
          label="Criar categoria"
        >
          <label>
            Nome

            <Input
              name="name"
              required
              minLength={2}
            />
          </label>
        </ActionForm>
      </Card>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {categories.map((category) => (
          <Card key={category.id} className="grid gap-3">
            <p>{category._count.products} produto(s)</p>

            <ActionForm
              action={mutate.bind(
                null,
                "category",
                "save",
                category.id
              )}
            >
              <label>
                Nome

                <Input
                  name="name"
                  defaultValue={category.name}
                  required
                />
              </label>
            </ActionForm>

            {category._count.products === 0 ? (
              <ActionForm
                action={mutate.bind(
                  null,
                  "category",
                  "delete",
                  category.id
                )}
                label="Excluir"
                remove
              />
            ) : (
              <p className="text-sm">
                Transfira ou exclua os produtos antes de remover.
              </p>
            )}
          </Card>
        ))}
      </div>

      {!categories.length && (
        <p className="mt-4">
          Nenhuma categoria cadastrada.
        </p>
      )}
    </>
  );
}