import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

async function getOrCreateDefaultUser() {
  const defaultUser = await db.user.upsert({
    where: { email: 'default@example.com' },
    update: {},
    create: {
      email: 'default@example.com',
      name: 'Default User'
    }
  })
  return defaultUser
}

export async function GET() {
  try {
    const notes = await db.note.findMany({
      orderBy: [
        { isPinned: 'desc' },
        { updatedAt: 'desc' }
      ],
      include: {
        labels: {
          include: {
            label: true
          }
        }
      }
    })

    return NextResponse.json(notes)
  } catch (error) {
    console.error('Error fetching notes:', error)
    return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, color } = await request.json()

    if (!title || !title.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    // Get or create default user
    const defaultUser = await getOrCreateDefaultUser()

    const note = await db.note.create({
      data: {
        title: title.trim(),
        content: content?.trim() || '',
        color: color || '#ffffff',
        authorId: defaultUser.id
      },
      include: {
        labels: {
          include: {
            label: true
          }
        }
      }
    })

    return NextResponse.json(note, { status: 201 })
  } catch (error) {
    console.error('Error creating note:', error)
    return NextResponse.json({ error: 'Failed to create note' }, { status: 500 })
  }
}