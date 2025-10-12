import { PrismaClient } from "@prisma/client";

let prisma: PrismaClient;

if (!globalThis._prisma) {
  prisma = new PrismaClient({
    log: ["query", "info", "warn", "error"],
  });
  // @ts-ignore
  globalThis._prisma = prisma;
} else {
  // @ts-ignore
  prisma = globalThis._prisma;
}

export { prisma };