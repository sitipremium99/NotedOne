import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { labelId } = await request.json()

    if (!labelId) {
      return NextResponse.json({ error: 'Label ID is required' }, { status: 400 })
    }

    // Check if note exists
    const note = await db.note.findUnique({
      where: { id: params.id }
    })

    if (!note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    // Check if label exists
    const label = await db.label.findUnique({
      where: { id: labelId }
    })

    if (!label) {
      return NextResponse.json({ error: 'Label not found' }, { status: 404 })
    }

    // Check if already linked
    const existingLink = await db.noteLabel.findUnique({
      where: {
        noteId_labelId: {
          noteId: params.id,
          labelId: labelId
        }
      }
    })

    if (existingLink) {
      return NextResponse.json({ error: 'Label already assigned to note' }, { status: 409 })
    }

    // Create the link
    const noteLabel = await db.noteLabel.create({
      data: {
        noteId: params.id,
        labelId: labelId
      },
      include: {
        label: true
      }
    })

    return NextResponse.json(noteLabel, { status: 201 })
  } catch (error) {
    console.error('Error adding label to note:', error)
    return NextResponse.json({ error: 'Failed to add label to note' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url)
    const labelId = searchParams.get('labelId')

    if (!labelId) {
      return NextResponse.json({ error: 'Label ID is required' }, { status: 400 })
    }

    await db.noteLabel.delete({
      where: {
        noteId_labelId: {
          noteId: params.id,
          labelId: labelId
        }
      }
    })

    return NextResponse.json({ message: 'Label removed from note successfully' })
  } catch (error) {
    console.error('Error removing label from note:', error)
    return NextResponse.json({ error: 'Failed to remove label from note' }, { status: 500 })
  }
}