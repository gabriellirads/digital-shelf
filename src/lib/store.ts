import {requireSession} from "./session";import {prisma} from "./prisma";
export async function ownStore(){const s=await requireSession();return prisma.store.findUnique({where:{userId:s.user.id}});}
