import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  // During Vercel's build phase, the DATABASE_URL might not be fully accessible or parsed
  // if it tries to statically analyze files. We pass the env var explicitly or a dummy
  // string if it's completely missing to prevent the constructor from crashing.
  return new PrismaClient({
    datasources: {
      db: {
        url: process.env.DATABASE_URL || "postgresql://dummy:dummy@localhost:5432/dummy"
      },
    },
  })
}

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma
