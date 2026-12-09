
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;

  const p = await prisma.product.findFirst({
    where: {
      id,
      status: "PUBLISHED",
      store: {
        slug,
      },
    },
    include: {
      category: true,
    },
  });

  if (!p) notFound();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <Link
        href={`/catalogo/${slug}`}
        className="text-primary"
      >
        ← Voltar ao catálogo
      </Link>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {p.imageUrl && (
          <img
            src={p.imageUrl}
            alt={p.name}
            className="w-full rounded-xl object-cover"
            referrerPolicy="no-referrer"
          />
        )}

        <div>
          <p>{p.category.name}</p>

          <h1 className="text-3xl font-bold">
            {p.name}
          </h1>

          <p className="my-4 text-xl font-bold">
            {Number(p.price).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>

          <p className="whitespace-pre-wrap">
            {p.description}
          </p>
        </div>
      </div>
    </main>
  );
}
