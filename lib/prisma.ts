import { PrismaClient } from '@prisma/client'
import { PrismaLibSQL } from '@prisma/adapter-libsql'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function createPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to connect to Turso')
  }

  let url: URL
  try {
    url = new URL(databaseUrl)
  } catch {
    throw new Error('DATABASE_URL must be a valid Turso connection URL')
  }

  if (url.protocol !== 'libsql:') {
    throw new Error('DATABASE_URL must use the libsql:// protocol')
  }

  const authToken = url.searchParams.get('authToken')
  if (!authToken) {
    throw new Error('DATABASE_URL must include an authToken query parameter')
  }

  url.searchParams.delete('authToken')

  return new PrismaClient({
    adapter: new PrismaLibSQL({ url: url.toString(), authToken }),
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })
}

export const prisma =
  globalForPrisma.prisma ??
  createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma