// Hardcoded untuk deployment manual
// GANTI dengan connection string Neon Anda
const NEON_CONNECTION_STRING = "postgresql://username:password@ep-example.us-east-2.aws.neon.tech/dbname?sslmode=require"

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db = globalForPrisma.prisma ?? new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || NEON_CONNECTION_STRING
    }
  }
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db