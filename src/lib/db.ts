import { PrismaClient } from "@prisma/client";

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' 
      ? ['query', 'error', 'warn'] 
      : ['error'],
  });
};

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

// ✅ Singleton pattern for Prisma Client
const prisma = globalThis.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;

// ✅ Add middleware for query optimization
prisma.$use(async (params, next) => {
  const start = Date.now();
  const result = await next(params);
  const duration = Date.now() - start;
  
  // ✅ Log slow queries in development
  if (process.env.NODE_ENV === 'development' && duration > 100) {
    console.warn(`🐢 Slow query (${duration}ms):`, params.model, params.action);
  }
  
  return result;
});

// ✅ Export both prisma and db for compatibility
export { prisma };
export const db = prisma;