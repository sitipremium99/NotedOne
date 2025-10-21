'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Trash2, Archive, Pin, PinOff, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { toast } from 'sonner'
import { ThemeToggle } from '@/components/theme-toggle'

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

export default function NewNote() {
  const router = useRouter()
  
  const [labels, setLabels] = useState<Label[]>([])
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedColor, setSelectedColor] = useState('#ffffff')
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [noteId, setNoteId] = useState<string | null>(null)

  useEffect(() => {
    loadLabels()
  }, [])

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
      const url = noteId ? `/api/notes/${noteId}` : '/api/notes'
      const method = noteId ? 'PUT' : 'POST'
      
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
        if (!noteId) {
          setNoteId(savedNote.id)
          router.replace(`/notes/${savedNote.id}`)
        }
        toast.success(noteId ? 'Note updated successfully!' : 'Note created successfully!')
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

  const handleAutoSave = () => {
    if (title.trim() && noteId) {
      handleSave()
    } else if (title.trim() && !noteId) {
      // Create note first, then auto-save
      handleSave()
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      handleAutoSave()
    }, 2000)

    return () => clearTimeout(timer)
  }, [title, content, selectedColor])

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
                  {title || 'New Note'}
                </h1>
                {noteId && (
                  <p className="text-sm text-muted-foreground">
                    Auto-saved
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              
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
              autoFocus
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
          <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
            <div>
              {noteId ? 'Auto-save enabled' : 'Type to create note'}
            </div>
            <div>
              {new Date().toLocaleString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}