import { PrismaClient } from "@prisma/client";
import { withAccelerate } from "@prisma/extension-accelerate";

declare global {
  var cachedPrisma: PrismaClient
}

export const prisma = global.cachedPrisma ?? new PrismaClient().$extends(withAccelerate());

if (process.env.NEXT_PUBLIC_NODE_ENV !== "production") {
  global.cachedPrisma = prisma
}
