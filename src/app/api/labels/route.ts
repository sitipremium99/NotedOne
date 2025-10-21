import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const labels = await db.label.findMany({
      orderBy: { name: 'asc' },
      include: {
        notes: {
          include: {
            note: true
          }
        }
      }
    })

    return NextResponse.json(labels)
  } catch (error) {
    console.error('Error fetching labels:', error)
    return NextResponse.json({ error: 'Failed to fetch labels' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, color } = await request.json()

    if (!name || !name.trim()) {
      return NextResponse.json({ error: 'Label name is required' }, { status: 400 })
    }

    const existingLabel = await db.label.findUnique({
      where: { name: name.trim() }
    })

    if (existingLabel) {
      return NextResponse.json({ error: 'Label already exists' }, { status: 409 })
    }

    const label = await db.label.create({
      data: {
        name: name.trim(),
        color: color || '#3b82f6'
      }
    })

    return NextResponse.json(label, { status: 201 })
  } catch (error) {
    console.error('Error creating label:', error)
    return NextResponse.json({ error: 'Failed to create label' }, { status: 500 })
  }
}