import { requireSession } from "./session";
import { prisma } from "./prisma";

export async function ownStore() {
  const session = await requireSession();

  return prisma.store.findUnique({
    where: {
      userId: session.user.id,
    },
  });
}