import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import PRODUCTION_CONFIG from '@/lib/production-config'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const note = await db.note.findUnique({
      where: { id: params.id }
    })

    if (!note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 })
    }

    if (note.isShared) {
      // Disable sharing
      const updatedNote = await db.note.update({
        where: { id: params.id },
        data: {
          isShared: false,
          shareToken: null
        }
      })
      return NextResponse.json({ ...updatedNote, shareUrl: null })
    } else {
      // Enable sharing
      const shareToken = Math.random().toString(36).substring(2, 15)
      const updatedNote = await db.note.update({
        where: { id: params.id },
        data: {
          isShared: true,
          shareToken
        }
      })

      const baseUrl = process.env.NODE_ENV === 'production' 
        ? PRODUCTION_CONFIG.baseUrl
        : process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      
      const shareUrl = `${baseUrl}/shared/${shareToken}`
      return NextResponse.json({ ...updatedNote, shareUrl })
    }
  } catch (error) {
    console.error('Error toggling share:', error)
    return NextResponse.json({ error: 'Failed to toggle sharing' }, { status: 500 })
  }
}