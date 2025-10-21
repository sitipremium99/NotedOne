'use client'

import { useState, useEffect } from 'react'
import { 
  Search, Plus, Grid, List, Tag, Archive, Trash2, Settings, 
  Menu, X, Sun, Moon, Home, Edit3, Clock, Star 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/theme-toggle'
import { toast } from 'sonner'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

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

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([])
  const [labels, setLabels] = useState<Label[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filterLabel, setFilterLabel] = useState('all')
  const [showArchived, setShowArchived] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const pathname = usePathname()

  // Load notes from API
  useEffect(() => {
    loadNotes()
    loadLabels()
  }, [])

  const loadNotes = async () => {
    try {
      const response = await fetch('/api/notes')
      if (response.ok) {
        const data = await response.json()
        setNotes(data)
      }
    } catch (error) {
      console.error('Error loading notes:', error)
      // Fallback to mock data for development
      const mockNotes: Note[] = [
        {
          id: '1',
          title: 'Welcome to Notes App',
          content: 'This is a sample note. You can create, edit, delete, and share notes.',
          color: '#fef3c7',
          isPinned: true,
          isArchived: false,
          isShared: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          labels: []
        },
        {
          id: '2',
          title: 'Shopping List',
          content: '• Milk\n• Bread\n• Eggs\n• Fruits\n• Vegetables',
          color: '#bfdbfe',
          isPinned: false,
          isArchived: false,
          isShared: true,
          shareToken: 'abc123',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          labels: [{ id: '1', name: 'Personal', color: '#3b82f6' }]
        },
        {
          id: '3',
          title: 'Meeting Notes',
          content: 'Discuss project timeline and deliverables for next sprint.',
          color: '#fecaca',
          isPinned: false,
          isArchived: false,
          isShared: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          labels: [{ id: '2', name: 'Work', color: '#ef4444' }]
        }
      ]
      setNotes(mockNotes)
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
      // Fallback to mock data
      const mockLabels: Label[] = [
        { id: '1', name: 'Personal', color: '#3b82f6' },
        { id: '2', name: 'Work', color: '#ef4444' },
        { id: '3', name: 'Ideas', color: '#10b981' }
      ]
      setLabels(mockLabels)
    }
  }

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.content?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesArchive = showArchived ? note.isArchived : !note.isArchived
    const matchesLabel = filterLabel === 'all' || note.labels?.some(label => label.id === filterLabel)
    const matchesActiveFilter = 
      activeFilter === 'all' ||
      (activeFilter === 'pinned' && note.isPinned) ||
      (activeFilter === 'shared' && note.isShared) ||
      (activeFilter === 'archived' && note.isArchived)
    
    return matchesSearch && matchesArchive && matchesLabel && matchesActiveFilter
  })

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })

  const handleDeleteNote = async (noteId: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setNotes(notes.filter(note => note.id !== noteId))
        toast.success('Note deleted successfully!')
      } else {
        throw new Error('Failed to delete note')
      }
    } catch (error) {
      console.error('Error deleting note:', error)
      // Fallback to local state for development
      setNotes(notes.filter(note => note.id !== noteId))
      toast.success('Note deleted successfully!')
    }
  }

  const handleTogglePin = async (noteId: string) => {
    const note = notes.find(n => n.id === noteId)
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${noteId}`, {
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
        setNotes(notes.map(n => n.id === noteId ? updatedNote : n))
      } else {
        throw new Error('Failed to toggle pin')
      }
    } catch (error) {
      console.error('Error toggling pin:', error)
      // Fallback to local state for development
      setNotes(notes.map(note => 
        note.id === noteId ? { ...note, isPinned: !note.isPinned } : note
      ))
    }
  }

  const handleToggleArchive = async (noteId: string) => {
    const note = notes.find(n => n.id === noteId)
    if (!note) return

    try {
      const response = await fetch(`/api/notes/${noteId}`, {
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
        setNotes(notes.map(n => n.id === noteId ? updatedNote : n))
      } else {
        throw new Error('Failed to toggle archive')
      }
    } catch (error) {
      console.error('Error toggling archive:', error)
      // Fallback to local state for development
      setNotes(notes.map(note => 
        note.id === noteId ? { ...note, isArchived: !note.isArchived } : note
      ))
    }
  }

  const handleToggleShare = async (noteId: string) => {
    try {
      const response = await fetch(`/api/notes/${noteId}/share`, {
        method: 'POST'
      })

      if (response.ok) {
        const result = await response.json()
        setNotes(notes.map(n => n.id === noteId ? result : n))
        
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
      // Fallback to local state for development
      const note = notes.find(n => n.id === noteId)
      if (note) {
        const shareToken = note.isShared ? undefined : Math.random().toString(36).substring(2, 15)
        setNotes(notes.map(n => 
          n.id === noteId ? { ...n, isShared: !n.isShared, shareToken } : n
        ))
        
        if (!note.isShared && shareToken) {
          const shareUrl = `${window.location.origin}/shared/${shareToken}`
          navigator.clipboard.writeText(shareUrl)
          toast.success('Share link copied to clipboard!')
        } else {
          toast.success('Sharing disabled!')
        }
      }
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
      return `${diffInMinutes} minutes ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`
    } else if (diffInHours < 48) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      })
    }
  }

  const sidebarItems = [
    { id: 'all', label: 'All Notes', icon: Home, count: notes.filter(n => !n.isArchived).length },
    { id: 'pinned', label: 'Pinned', icon: Star, count: notes.filter(n => n.isPinned && !n.isArchived).length },
    { id: 'shared', label: 'Shared', icon: Edit3, count: notes.filter(n => n.isShared && !n.isArchived).length },
    { id: 'archived', label: 'Archive', icon: Archive, count: notes.filter(n => n.isArchived).length },
  ]

  const Sidebar = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`flex flex-col h-full bg-card border-r border-border ${isMobile ? 'w-full' : 'w-64'}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-foreground">Notes</h1>
          {isMobile && (
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
        <Link href="/notes/new">
          <Button className="w-full bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            New Note
          </Button>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-1 mb-6">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveFilter(item.id)
                  setShowArchived(item.id === 'archived')
                  if (isMobile) setSidebarOpen(false)
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeFilter === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.count > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {item.count}
                  </Badge>
                )}
              </button>
            ))}
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-muted-foreground mb-2">LABELS</div>
            {labels.map(label => (
              <button
                key={label.id}
                onClick={() => {
                  setFilterLabel(label.id)
                  if (isMobile) setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  filterLabel === label.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <div 
                  className="w-3 h-3 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: label.color }}
                />
                <span className="truncate">{label.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <ThemeToggle />
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar isMobile />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
              className="md:hidden"
            >
              <Menu className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground capitalize">
                {activeFilter === 'all' ? 'All Notes' : activeFilter}
              </h2>
              {filteredNotes.length > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {filteredNotes.length}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {/* Notes Grid */}
        <main className="flex-1 overflow-y-auto p-4">
          {sortedNotes.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Grid className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No notes yet</h3>
              <p className="text-muted-foreground mb-6">Create your first note to get started</p>
              <Link href="/notes/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Note
                </Button>
              </Link>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 
              'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4' : 
              'space-y-3 max-w-4xl mx-auto'
            }>
              {sortedNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  viewMode={viewMode}
                  onDelete={handleDeleteNote}
                  onTogglePin={handleTogglePin}
                  onToggleArchive={handleToggleArchive}
                  onToggleShare={handleToggleShare}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function NoteCard({ 
  note, 
  viewMode, 
  onDelete, 
  onTogglePin, 
  onToggleArchive, 
  onToggleShare,
}: {
  note: Note
  viewMode: 'grid' | 'list'
  onDelete: (noteId: string) => void
  onTogglePin: (noteId: string) => void
  onToggleArchive: (noteId: string) => void
  onToggleShare: (noteId: string) => void
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
      return `${diffInMinutes} minutes ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`
    } else if (diffInHours < 48) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      })
    }
  }

  return (
    <div 
      className={`group relative bg-card border border-border rounded-lg hover:shadow-md transition-all duration-200 ${
        viewMode === 'list' ? 'p-4' : 'p-4 h-48 flex flex-col'
      }`}
      style={{ backgroundColor: note.color }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate mb-1">
            {note.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{formatDate(note.updatedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 ml-2">
          {note.isPinned && <div className="w-2 h-2 bg-primary rounded-full" />}
          {note.isShared && <div className="w-2 h-2 bg-green-500 rounded-full" />}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 mb-3">
        <p className="text-sm text-foreground line-clamp-3">
          {note.content || 'No content'}
        </p>
      </div>

      {/* Labels */}
      {note.labels && note.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {note.labels.slice(0, 2).map(label => (
            <Badge
              key={label.id}
              variant="secondary"
              className="text-xs"
              style={{ 
                backgroundColor: label.color + '20',
                color: label.color,
                borderColor: label.color
              }}
            >
              {label.name}
            </Badge>
          ))}
          {note.labels.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{note.labels.length - 2}
            </Badge>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Link href={`/notes/${note.id}`}>
          <Button variant="ghost" size="sm" className="h-8 px-2">
            <Edit3 className="w-3 h-3 mr-1" />
            Edit
          </Button>
        </Link>
        
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onTogglePin(note.id)}
            className="h-8 w-8 p-0"
          >
            <div className={`w-3 h-3 rounded-full ${
              note.isPinned ? 'bg-primary' : 'bg-muted'
            }`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleShare(note.id)}
            className="h-8 w-8 p-0"
          >
            <div className={`w-3 h-3 rounded-full ${
              note.isShared ? 'bg-green-500' : 'bg-muted'
            }`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onToggleArchive(note.id)}
            className="h-8 w-8 p-0"
          >
            <Archive className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(note.id)}
            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}