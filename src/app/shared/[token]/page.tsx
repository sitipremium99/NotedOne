'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Share2, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ThemeToggle } from '@/components/theme-toggle'
import { toast } from 'sonner'

interface Note {
  id: string
  title: string
  content?: string
  color: string
  isPinned: boolean
  isShared: boolean
  shareToken?: string
  createdAt: string
  updatedAt: string
}

export default function SharedNotePage() {
  const params = useParams()
  const router = useRouter()
  const [note, setNote] = useState<Note | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (params.token) {
      fetchSharedNote(params.token as string)
    }
  }, [params.token])

  const fetchSharedNote = async (token: string) => {
    try {
      const response = await fetch(`/api/shared/${token}`)
      
      if (!response.ok) {
        if (response.status === 404) {
          setError('Note not found or sharing has been disabled')
        } else {
          setError('Failed to load note')
        }
        return
      }

      const data = await response.json()
      setNote(data)
    } catch (error) {
      console.error('Error fetching shared note:', error)
      setError('Failed to load note')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyLink = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard!')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading shared note...</p>
        </div>
      </div>
    )
  }

  if (error || !note) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Share2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {error || 'Note Not Found'}
          </h2>
          <p className="text-muted-foreground mb-6">
            {error || 'The shared note you\'re looking for doesn\'t exist or has been made private.'}
          </p>
          <Button onClick={() => router.push('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Notes
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Notes
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Share2 className="w-4 h-4" />
                <span>Shared Note</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={handleCopyLink}>
                <Share2 className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Created {formatDate(note.createdAt)}</span>
            </div>
            {note.updatedAt !== note.createdAt && (
              <div className="flex items-center gap-1">
                <span>• Updated {formatDate(note.updatedAt)}</span>
              </div>
            )}
          </div>
        </div>

        <Card 
          className="max-w-2xl mx-auto shadow-lg"
          style={{ backgroundColor: note.color }}
        >
          <CardContent className="p-8">
            {/* Title */}
            <h1 className="text-3xl font-bold text-foreground mb-6">
              {note.title}
            </h1>

            {/* Content */}
            {note.content ? (
              <div className="prose prose-gray max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                  {note.content}
                </pre>
              </div>
            ) : (
              <p className="text-muted-foreground italic">No content</p>
            )}

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-muted-foreground">Publicly shared</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleCopyLink}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-sm mb-4">
            This note is shared publicly via Notes App
          </p>
          <Button variant="outline" onClick={() => router.push('/')}>
            Create Your Own Notes
          </Button>
        </div>
      </main>
    </div>
  )
}