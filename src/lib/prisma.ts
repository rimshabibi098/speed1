import { PrismaClient } from '@prisma/client'

// 1. Singleton pattern setup
const prismaClientSingleton = () => {
  return new PrismaClient({
    // Optional: Query logging for debugging
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })
}

// 2. Global variable declaration
const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof prismaClientSingleton> | undefined
}

// 3. Initialize or reuse existing client
const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

export default prisma

// 4. Save to global in development
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma