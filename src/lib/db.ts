import { PrismaClient } from '@prisma/client'
import PRODUCTION_CONFIG from './production-config'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Gunakan production config jika di production, fallback ke env atau hardcoded
const databaseUrl = process.env.NODE_ENV === 'production' 
  ? PRODUCTION_CONFIG.databaseUrl
  : process.env.DATABASE_URL || "postgresql://username:password@ep-example.us-east-2.aws.neon.tech/dbname?sslmode=require"

export const db = globalForPrisma.prisma ?? new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl
    }
  }
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db