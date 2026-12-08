import { ownStore } from "@/lib/store";
import { prisma } from "@/lib/prisma";
import { mutate } from "@/actions/catalog";
import { ActionForm } from "@/components/action-form";
import { ProductFields } from "@/components/product-fields";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default async function Page() {
  const store = await ownStore();

  if (!store) {
    return (
      <Link href="/dashboard/configuracoes">
        Configure sua loja primeiro →
      </Link>
    );
  }

  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      where: {
        storeId: store.id,
      },
    }),

    prisma.product.findMany({
      where: {
        storeId: store.id,
      },

      include: {
        category: true,
      },

      orderBy: {
        name: "asc",
      },
    }),
  ]);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">
        Produtos
      </h1>

      {/* Cadastro de produtos */}
      {categories.length ? (
        <Card>
          <h2 className="mb-3 font-bold">
            Novo produto
          </h2>

          <ActionForm
            action={mutate.bind(
              null,
              "product",
              "save",
              null
            )}
            label="Cadastrar produto"
          >
            <ProductFields
              categories={categories}
            />
          </ActionForm>
        </Card>
      ) : (
        <Link href="/dashboard/categorias">
          Crie uma categoria primeiro →
        </Link>
      )}

      {/* Lista de produtos cadastrados */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        {products.map((product) => (
          <Card
            key={product.id}
            className="grid gap-3"
          >
            {/* Foto do produto */}
            {product.imageUrl && (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-40 w-full rounded object-cover"
                referrerPolicy="no-referrer"
              />
            )}

            {/* Nome */}
            <h2 className="font-bold">
              {product.name}
            </h2>

            {/* Preço */}
            <p>
              {Number(product.price).toLocaleString(
                "pt-BR",
                {
                  style: "currency",
                  currency: "BRL",
                }
              )}
            </p>

            {/* Categoria e status */}
            <p>
              {product.category.name}
              {" · "}
              {product.status === "PUBLISHED"
                ? "Publicado"
                : "Rascunho"}
            </p>

            {/* Formulário de edição */}
            <details className="rounded border border-border p-3">
              <summary className="cursor-pointer font-semibold text-primary">
                Editar produto
              </summary>

              <div className="mt-3">
                <ActionForm
                  action={mutate.bind(
                    null,
                    "product",
                    "save",
                    product.id
                  )}
                  label="Salvar alterações"
                >
                  <ProductFields
                    categories={categories}
                    product={{
                      ...product,
                      price: product.price.toString(),
                    }}
                  />
                </ActionForm>
              </div>
            </details>

            {/* Excluir produto */}
            <ActionForm
              action={mutate.bind(
                null,
                "product",
                "delete",
                product.id
              )}
              label="Excluir"
              remove
            />
          </Card>
        ))}
      </div>

      {!products.length && (
        <p className="mt-4">
          Nenhum produto cadastrado.
        </p>
      )}
    </>
  );
}