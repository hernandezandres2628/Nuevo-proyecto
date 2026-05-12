import { PrismaClient } from "@prisma/client";

// Singleton: evita crear múltiples instancias durante desarrollo (nodemon)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
    log: ["query"],
    });

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
