import { db } from '@/lib/db'

export async function testConnection() {
  try {
    // Test basic connection
    await db.$queryRaw`SELECT 1`
    
    // Test if tables exist
    const userCount = await db.user.count()
    const noteCount = await db.note.count()
    const labelCount = await db.label.count()
    
    return {
      success: true,
      message: 'Database connection successful',
      stats: {
        users: userCount,
        notes: noteCount,
        labels: labelCount
      }
    }
  } catch (error) {
    console.error('Database connection failed:', error)
    return {
      success: false,
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

export async function initializeDatabase() {
  try {
    // Create default user if not exists
    const defaultUser = await db.user.upsert({
      where: { email: 'default@example.com' },
      update: {},
      create: {
        email: 'default@example.com',
        name: 'Default User'
      }
    })
    
    // Create sample labels if not exist
    const sampleLabels = [
      { name: 'Personal', color: '#3b82f6' },
      { name: 'Work', color: '#ef4444' },
      { name: 'Ideas', color: '#10b981' }
    ]
    
    for (const labelData of sampleLabels) {
      await db.label.upsert({
        where: { name: labelData.name },
        update: {},
        create: labelData
      })
    }
    
    return {
      success: true,
      message: 'Database initialized successfully',
      userId: defaultUser.id
    }
  } catch (error) {
    console.error('Database initialization failed:', error)
    return {
      success: false,
      message: 'Database initialization failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}