import { NextResponse } from 'next/server'
import { testConnection, initializeDatabase } from '@/lib/db-utils'

export async function GET() {
  const testResult = await testConnection()
  
  if (!testResult.success) {
    return NextResponse.json(testResult, { status: 500 })
  }
  
  return NextResponse.json(testResult)
}

export async function POST() {
  const initResult = await initializeDatabase()
  
  if (!initResult.success) {
    return NextResponse.json(initResult, { status: 500 })
  }
  
  return NextResponse.json(initResult)
}