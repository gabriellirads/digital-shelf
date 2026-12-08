"use server";

import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";

import {
  storeSchema,
  categorySchema,
  productSchema,
} from "@/schemas/catalog";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";

export type Result = {
  ok: boolean;
  message: string;
};

const fail = (message: string): Result => ({
  ok: false,
  message,
});

const success = (message: string): Result => ({
  ok: true,
  message,
});

function error(e: unknown) {
  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    if (e.code === "P2002") {
      return fail("Nome ou endereço já utilizado.");
    }

    if (e.code === "P2003") {
      return fail(
        "Registro possui vínculos ou categoria inválida."
      );
    }
  }

  return fail("Não foi possível concluir a operação.");
}

// Recebe e valida a imagem enviada pelo usuário.
async function readPhoto(
  form: FormData
): Promise<string | undefined> {
  const file = form.get("photo");

  if (
    file === null ||
    (file instanceof File && file.size === 0)
  ) {
    return undefined;
  }

  // Limite de 750 KB.
  if (
    !(file instanceof File) ||
    file.size > 750 * 1024
  ) {
    throw new Error(
      "Selecione uma imagem de até 750 KB."
    );
  }

  const bytes = Buffer.from(
    await file.arrayBuffer()
  );

  // Verifica a assinatura do arquivo JPEG.
  const jpeg =
    bytes.length > 3 &&
    bytes[0] === 255 &&
    bytes[1] === 216 &&
    bytes[2] === 255;

  // Verifica a assinatura do arquivo PNG.
  const png =
    bytes.length > 8 &&
    bytes.subarray(0, 8).equals(
      Buffer.from([
        137, 80, 78, 71, 13, 10, 26, 10,
      ])
    );

  // Verifica a assinatura do arquivo WebP.
  const webp =
    bytes.length > 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP";

  const mime = jpeg
    ? "image/jpeg"
    : png
      ? "image/png"
      : webp
        ? "image/webp"
        : null;

  if (!mime || file.type !== mime) {
    throw new Error(
      "Use uma imagem JPG, PNG ou WebP válida."
    );
  }

  // Converte a imagem para Base64.
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

function refresh() {
  revalidatePath("/dashboard", "layout");
  revalidatePath("/catalogo/[slug]", "layout");
}

// Salvar configurações da loja.
export async function saveStore(
  _: Result,
  f: FormData
): Promise<Result> {
  const session = await requireSession();

  const parsed = storeSchema.safeParse(
    Object.fromEntries(f)
  );

  if (!parsed.success) {
    return fail(
      "Informe nome e endereço válido."
    );
  }

  try {
    await prisma.store.upsert({
      where: {
        userId: session.user.id,
      },

      create: {
        ...parsed.data,
        userId: session.user.id,
      },

      update: parsed.data,
    });

    refresh();

    return success("Loja salva!");
  } catch (e) {
    return error(e);
  }
}

// Cadastro, edição e exclusão.
export async function mutate(
  kind: "category" | "product",
  operation: "save" | "delete",
  id: string | null,
  _: Result,
  f: FormData
): Promise<Result> {
  const session = await requireSession();

  const store = await prisma.store.findUnique({
    where: {
      userId: session.user.id,
    },
  });

  if (!store) {
    return fail("Configure sua loja primeiro.");
  }

  const storeId = store.id;

  try {
    // Excluir categoria ou produto.
    if (operation === "delete") {
      if (!id) {
        return fail("Registro inválido.");
      }

      const result =
        kind === "category"
          ? await prisma.category.deleteMany({
              where: {
                id,
                storeId,
              },
            })
          : await prisma.product.deleteMany({
              where: {
                id,
                storeId,
              },
            });

      if (!result.count) {
        return fail("Registro não encontrado.");
      }
    }

    // Cadastrar ou editar categoria.
    else if (kind === "category") {
      const parsed = categorySchema.safeParse(
        Object.fromEntries(f)
      );

      if (!parsed.success) {
        return fail(
          "Informe um nome de categoria válido."
        );
      }

      if (id) {
        const result =
          await prisma.category.updateMany({
            where: {
              id,
              storeId,
            },

            data: parsed.data,
          });

        if (!result.count) {
          return fail("Categoria não encontrada.");
        }
      } else {
        await prisma.category.create({
          data: {
            ...parsed.data,
            storeId,
          },
        });
      }
    }

    // Cadastrar ou editar produto.
    else {
      const parsed = productSchema.safeParse(
        Object.fromEntries(f)
      );

      if (!parsed.success) {
        return fail(
          "Confira nome, descrição, preço, categoria e status."
        );
      }

      const category =
        await prisma.category.findFirst({
          where: {
            id: parsed.data.categoryId,
            storeId,
          },
        });

      if (!category) {
        return fail("Categoria inválida.");
      }

      let photo: string | undefined;

      try {
        photo = await readPhoto(f);
      } catch (e) {
        return fail(
          e instanceof Error
            ? e.message
            : "Foto inválida."
        );
      }

      const data = {
        ...parsed.data,

        ...(photo !== undefined
          ? {
              imageUrl: photo,
            }
          : f.get("removePhoto") === "on"
            ? {
                imageUrl: null,
              }
            : {}),
      };

      // Se existir ID, atualiza o produto.
      if (id) {
        const result =
          await prisma.product.updateMany({
            where: {
              id,
              storeId,
            },

            data,
          });

        if (!result.count) {
          return fail("Produto não encontrado.");
        }
      }

      // Se não existir ID, cadastra um produto.
      else {
        await prisma.product.create({
          data: {
            ...data,
            storeId,
          },
        });
      }
    }

    refresh();

    return success(
      operation === "delete"
        ? "Registro excluído!"
        : "Registro salvo!"
    );
  } catch (e) {
    return error(e);
  }
}