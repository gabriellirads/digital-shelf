import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { CatalogSearch } from "@/components/catalog-search";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const store = await prisma.store.findUnique({
    where: {
      slug,
    },

    include: {
      categories: {
        orderBy: {
          name: "asc",
        },
      },

      products: {
        where: {
          status: "PUBLISHED",
        },

        orderBy: [
          {
            createdAt: "asc",
          },
          {
            id: "asc",
          },
        ],

        include: {
          category: true,
        },
      },
    },
  });

  if (!store) {
    notFound();
  }

  const products = store.products.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    imageUrl: product.imageUrl,
    categoryId: product.categoryId,
    categoryName: product.category.name,
  }));

  const categories = store.categories.map((category) => ({
    id: category.id,
    name: category.name,
  }));

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          {store.name}
        </h1>

        <p className="mt-2 text-muted-foreground">
          Confira nossos produtos e encontre o que procura.
        </p>
      </div>

      <CatalogSearch
        slug={slug}
        products={products}
        categories={categories}
      />
    </main>
  );
}