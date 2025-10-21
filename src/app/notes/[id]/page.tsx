'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Save, Share2, Trash2, Archive, Pin, PinOff, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { ThemeToggle } from '@/components/theme-toggle'

interface Note {
  id: string
  title: string
  content?: string
  color: string
  isPinned: boolean
  isArchived: boolean
  isShared: boolean
  shareToken?: string
  createdAt: string
  updatedAt: string
  labels?: Array<{
    id: string
    name: string
    color: string
  }>
}

interface Label {
  id: string
  name: string
  color: string
}

const NOTE_COLORS = [
  '#ffffff', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24',
  '#fecaca', '#fca5a5', '#f87171', '#ef4444', '#dc2626',
  '#ddd6fe', '#c4b5fd', '#a78bfa', '#8b5cf6', '#7c3aed',
  '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb',
  '#a7f3d0', '#6ee7b7', '#34d399', '#10b981', '#059669'
]

export default function NoteEditor() {
  const params = useParams()
  const router = useRouter()
  const isNew = params.id === 'new'
  
  const [note, setNote] = useState<Note | null>(null)
  const [labels, setLabels] = useState<Label[]>([])
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedColor, setSelectedColor] = useState('#ffffff')
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  useEffect(() => {
    if (!isNew) {
      loadNote()
    }
    loadLabels()
  }, [params.id, isNew])

  const loadNote = async () => {
    try {
      const response = await fetch(`/api/notes/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setNote(data)
        setTitle(data.title || '')
        setContent(data.content || '')
        setSelectedColor(data.color || '#ffffff')
      } else {
        toast.error('Note not found')
        router.push('/')
      }
    } catch (error) {
      console.error('Error loading note:', error)
      toast.error('Failed to load note')
      router.push('/')
    } finally {
      setLoading(false)
    }
  }

  const loadLabels = async () => {
    try {
      const response = await fetch('/api/labels')
      if (response.ok) {
        const data = await response.json()
        setLabels(data)
      }
    } catch (error) {
      console.error('Error loading labels:', error)
    }
  }

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error('Title is required')
      return
    }

    setSaving(true)
    try {
      const url = isNew ? '/api/notes' : `/api/notes/${params.id}`
      const method = isNew ? 'POST' : 'PUT'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          color: selectedColor
        })
      })

      if (response.ok) {
        const savedNote = await response.json()
        if (isNew) {
          router.replace(`/notes/${savedNote.id}`)
          setNote(savedNote)
          toast.success('Note created successfully!')
        } else {
          setNote(savedNote)
          toast.success('Note updated successfully!')
        }
      } else {
        throw new Error('Failed to save note')
      }
    } catch (error) {
      console.error('Error saving note:', error)
      toast.error('Failed to save note')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${note.id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        toast.success('Note deleted successfully!')
        router.push('/')
      } else {
        throw new Error('Failed to delete note')
      }
    } catch (error) {
      console.error('Error deleting note:', error)
      toast.error('Failed to delete note')
    }
  }

  const handleTogglePin = async () => {
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${note.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          isPinned: !note.isPinned
        })
      })

      if (response.ok) {
        const updatedNote = await response.json()
        setNote(updatedNote)
      } else {
        throw new Error('Failed to toggle pin')
      }
    } catch (error) {
      console.error('Error toggling pin:', error)
      toast.error('Failed to toggle pin')
    }
  }

  const handleToggleArchive = async () => {
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${note.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          isArchived: !note.isArchived
        })
      })

      if (response.ok) {
        const updatedNote = await response.json()
        setNote(updatedNote)
        toast.success(updatedNote.isArchived ? 'Note archived' : 'Note unarchived')
      } else {
        throw new Error('Failed to toggle archive')
      }
    } catch (error) {
      console.error('Error toggling archive:', error)
      toast.error('Failed to toggle archive')
    }
  }

  const handleToggleShare = async () => {
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${note.id}/share`, {
        method: 'POST'
      })

      if (response.ok) {
        const result = await response.json()
        setNote(result)
        
        if (result.shareUrl) {
          navigator.clipboard.writeText(result.shareUrl)
          toast.success('Share link copied to clipboard!')
        } else {
          toast.success('Sharing disabled!')
        }
      } else {
        throw new Error('Failed to toggle sharing')
      }
    } catch (error) {
      console.error('Error toggling share:', error)
      toast.error('Failed to toggle sharing')
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleAutoSave = () => {
    if (title.trim() && note) {
      handleSave()
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      handleAutoSave()
    }, 2000)

    return () => clearTimeout(timer)
  }, [title, content, selectedColor])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading note...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="hidden sm:block">
                <h1 className="text-lg font-semibold text-foreground">
                  {isNew ? 'New Note' : title || 'Untitled'}
                </h1>
                {note && (
                  <p className="text-sm text-muted-foreground">
                    {formatDate(note.updatedAt)}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              
              {!isNew && note && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleTogglePin}
                  >
                    {note.isPinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleToggleShare}
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleToggleArchive}
                  >
                    <Archive className="w-4 h-4" />
                  </Button>
                  <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Delete Note</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <p>Are you sure you want to delete this note? This action cannot be undone.</p>
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                            Cancel
                          </Button>
                          <Button variant="destructive" onClick={handleDelete}>
                            Delete
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </>
              )}
              
              <Button onClick={handleSave} disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Title Input */}
          <div>
            <Input
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-bold border-none bg-transparent px-0 focus-visible:ring-0 text-foreground placeholder-muted-foreground"
            />
          </div>

          {/* Color Picker */}
          <div className="flex items-center gap-4">
            <Dialog open={showColorPicker} onOpenChange={setShowColorPicker}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <div 
                    className="w-4 h-4 rounded border border-border mr-2" 
                    style={{ backgroundColor: selectedColor }}
                  />
                  Color
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Choose Color</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-5 gap-2">
                  {NOTE_COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => {
                        setSelectedColor(color)
                        setShowColorPicker(false)
                      }}
                      className={`w-12 h-12 rounded-lg border-2 hover:scale-110 transition-transform ${
                        selectedColor === color ? 'border-primary' : 'border-border'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </DialogContent>
            </Dialog>

            {/* Labels */}
            {note?.labels && note.labels.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {note.labels.map(label => (
                  <Badge
                    key={label.id}
                    variant="secondary"
                    style={{ 
                      backgroundColor: label.color + '20',
                      color: label.color,
                      borderColor: label.color
                    }}
                  >
                    {label.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="min-h-[400px]">
            <Textarea
              placeholder="Start writing your note..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[400px] border-none bg-transparent resize-none focus-visible:ring-0 text-foreground placeholder-muted-foreground text-base leading-relaxed"
            />
          </div>

          {/* Footer Info */}
          {note && (
            <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
              <div>
                Created: {formatDate(note.createdAt)}
              </div>
              <div>
                Modified: {formatDate(note.updatedAt)}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}