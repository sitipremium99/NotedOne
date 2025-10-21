import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { token: string } }
) {
  try {
    const note = await db.note.findUnique({
      where: { shareToken: params.token },
      include: {
        labels: {
          include: {
            label: true
          }
        }
      }
    })

    if (!note || !note.isShared) {
      return NextResponse.json({ error: 'Shared note not found' }, { status: 404 })
    }

    return NextResponse.json(note)
  } catch (error) {
    console.error('Error fetching shared note:', error)
    return NextResponse.json({ error: 'Failed to fetch shared note' }, { status: 500 })
  }
}