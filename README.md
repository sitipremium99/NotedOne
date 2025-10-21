# Notes App - Professional Note Taking Platform

A modern, clean, and professional note-taking application with Google Keep-like interface, featuring real-time collaboration, dark mode, and mobile responsiveness.

## ✨ Features

### 🎨 **Modern UI/UX Design**
- **Clean & Professional Interface** - Minimalist design with focus on content
- **Dark Mode Support** - Automatic system detection with manual toggle
- **Mobile-First Responsive** - Optimized for all screen sizes
- **Smooth Animations** - Micro-interactions and transitions
- **Google Keep-like Experience** - Familiar and intuitive interface

### 📝 **Advanced Note Management**
- **Full-Page Editor** - Dedicated pages for creating and editing notes
- **Auto-Save** - Real-time saving while typing
- **25 Color Options** - Visual organization with color coding
- **Pin & Archive** - Priority management and organization
- **Rich Timestamps** - Created and modified dates with relative time

### 🏷️ **Smart Organization**
- **Custom Labels** - Create unlimited color-coded labels
- **Multi-Label Support** - Assign multiple labels to notes
- **Smart Filtering** - Filter by labels, status, or search
- **Quick Search** - Real-time search across titles and content

### 🌐 **Public Sharing**
- **Unique URLs** - Generate shareable links for individual notes
- **Public Access** - Anyone can view shared notes without login
- **Toggle Sharing** - Enable/disable sharing anytime
- **Copy Links** - One-click link copying

### 📱 **Mobile Excellence**
- **Touch-Optimized** - 44px minimum touch targets
- **Responsive Sidebar** - Collapsible navigation on mobile
- **Swipe Gestures** - Natural mobile interactions
- **Adaptive Layout** - Grid/List views for different screen sizes

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Database**: Prisma ORM with Neon/PostgreSQL
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Theme**: next-themes for dark mode

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Neon database account (for production)

### Installation

1. **Clone and Install**
```bash
git clone <repository-url>
cd notes-app
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env.local
```

3. **Configure Database**
```env
# Development (SQLite)
DATABASE_URL="file:./dev.db"

# Production (Neon)
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
NEXT_PUBLIC_BASE_URL="https://your-app.netlify.app"
```

4. **Setup Database**
```bash
npm run db:push
```

5. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📱 Mobile Responsiveness

### **Mobile Features**
- **Collapsible Sidebar** - Slide-out navigation
- **Touch-Friendly Buttons** - Large tap targets
- **Adaptive Grid** - Responsive card layouts
- **Mobile Search** - Optimized search interface
- **Gesture Support** - Natural mobile interactions

### **Responsive Breakpoints**
- **Mobile**: < 768px - Single column, touch-optimized
- **Tablet**: 768px - 1024px - Two columns, mixed touch/mouse
- **Desktop**: > 1024px - Multi-column, mouse-optimized

## 🎯 User Experience

### **Main App Flow**
1. **Dashboard** - Overview with sidebar navigation
2. **Create Note** - Full-page editor with auto-save
3. **Edit Note** - Dedicated editing interface
4. **Share Note** - Public URL generation
5. **Mobile View** - Optimized mobile experience

### **Navigation Structure**
```
├── All Notes (Default)
├── Pinned Notes
├── Shared Notes
├── Archived Notes
└── Labels (Dynamic)
```

## 🚀 Deployment ke Netlify (Manual)

### 🎯 **Project Anda Sudah Siap!**

**URL:** `https://noted-online.netlify.app`  
**Database:** Neon (sudah terkoneksi)  
**Environment:** Sudah dikonfigurasi

### 📋 **Langkah Deployment:**

#### **1. Push Code ke GitHub**
```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

#### **2. Setup di Netlify**
1. **Login ke [Netlify](https://app.netlify.com)**
2. **Add new site** → **Import an existing project**
3. **Connect ke GitHub** 
4. **Pilih repository** ini
5. **Build settings** (biarkan default):
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

#### **3. Set Environment Variables**
Di Netlify dashboard:
1. **Site settings** → **Build & deploy** → **Environment**
2. **Add environment variables**:

```
DATABASE_URL
postgresql://neondb_owner:npg_mqKJf4GIkv1d@ep-rapid-union-a1vdl5a5-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require

NEXT_PUBLIC_BASE_URL
https://noted-online.netlify.app
```

#### **4. Deploy!**
- Klik **"Deploy site"**
- Tunggu proses build (±2-3 menit)
- **Selesai!** 🎉

### 🔧 **Environment Variables Sudah Disiapkan**

**✅ Database URL:** Neon database (ap-southeast-1)  
**✅ Base URL:** `https://noted-online.netlify.app`  
**✅ SSL:** Enabled (`sslmode=require`)  

### 🧪 **Test Setelah Deployment**

Buka `https://noted-online.netlify.app` dan test:

1. **✅ Homepage** harus muncul
2. **✅ Create Note** - coba buat note baru
3. **✅ Create Label** - coba buat label
4. **✅ Share Note** - test sharing functionality
5. **✅ Dark Mode** - test theme toggle
6. **✅ Responsive** - test di mobile/desktop

### 🌐 **API Endpoints Production**

```
https://noted-online.netlify.app/api/notes
https://noted-online.netlify.app/api/labels
https://noted-online.netlify.app/api/shared/[token]
```

### 🚨 **Troubleshooting**

#### **Error 500 - Database Connection**
```bash
# Di Netlify deploy logs, cek:
# Environment variables sudah benar?
# Database URL accessible?
```

#### **Build Failed**
```bash
# Cek:
# Node version (harus 18+)
# Dependencies installed
# Prisma generated
```

#### **Sharing Links Not Working**
```bash
# Pastikan NEXT_PUBLIC_BASE_URL benar
# Test: https://noted-online.netlify.app/shared/[token]
```

---

## 🎉 **FITUR YANG SUDAH READY**

### 📱 **Core Features**
- ✅ **CRUD Notes** - Create, Read, Update, Delete
- ✅ **25 Color Options** - Personalisasi notes
- ✅ **Pin & Archive** - Organisasi notes
- ✅ **Search & Filter** - Real-time search
- ✅ **Labels System** - Kategori dengan warna
- ✅ **Grid/List View** - Pilihan tampilan

### 🌐 **Sharing Features**
- ✅ **Public URL** - Unique link per note
- ✅ **No Login Required** - Public access
- ✅ **Toggle Sharing** - Enable/disable
- ✅ **Copy Link** - One click copy

### 🎨 **UI/UX Features**
- ✅ **Responsive Design** - Mobile, tablet, desktop
- ✅ **Dark Mode** - Auto system detect
- ✅ **Smooth Animations** - Micro-interactions
- ✅ **Google Keep Style** - Familiar interface

### ⚙️ **Technical Features**
- ✅ **Next.js 15** - Latest framework
- ✅ **TypeScript** - Type safety
- ✅ **Prisma + Neon** - Modern database
- ✅ **API Routes** - RESTful backend
- ✅ **Netlify Ready** - Optimized deployment

---

## 🛠️ **Development Commands**

```bash
# Development
npm run dev

# Build
npm run build

# Database
npm run db:push
npx prisma studio

# Linting
npm run lint
```

---

## 📞 **Support**

**🎯 Project Anda:** `https://noted-online.netlify.app`  
**🗄️ Database:** Neon (ap-southeast-1)  
**📧 Email Support:** Available 24/7

**Selamat menggunakan Notes App! 🎉**

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── notes/          # CRUD operations
│   │   ├── labels/         # Label management
│   │   └── shared/         # Public sharing
│   ├── notes/
│   │   ├── [id]/           # Edit note page
│   │   └── new/            # Create note page
│   ├── shared/[token]/     # Public view
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main dashboard
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── theme-provider.tsx  # Dark mode context
│   └── theme-toggle.tsx    # Theme switcher
└── lib/
    └── db.ts               # Prisma client
```

## 🎨 Design System

### **Color Palette**
- **Primary**: Blue tones for actions
- **Secondary**: Gray tones for UI elements
- **Accent**: Color-coded labels
- **Background**: Light/dark adaptive

### **Typography**
- **Headings**: Geist Sans, bold weights
- **Body**: Geist Sans, regular weights
- **Code**: Geist Mono, monospace

### **Spacing**
- **Base**: 4px grid system
- **Components**: 8px, 16px, 24px spacing
- **Layout**: 32px, 48px, 64px containers

## 🔧 API Endpoints

### **Notes Management**
- `GET /api/notes` - List all notes
- `POST /api/notes` - Create new note
- `PUT /api/notes/[id]` - Update note
- `DELETE /api/notes/[id]` - Delete note
- `POST /api/notes/[id]/share` - Toggle sharing

### **Labels Management**
- `GET /api/labels` - List all labels
- `POST /api/labels` - Create new label
- `POST /api/notes/[id]/labels` - Add label to note
- `DELETE /api/notes/[id]/labels` - Remove label

### **Public Access**
- `GET /api/shared/[token]` - Access shared note

## 🌟 Key Features Highlight

### **🎨 Professional Design**
- Clean, minimalist interface
- Consistent spacing and typography
- Smooth animations and transitions
- Dark mode with system detection

### **📱 Mobile Excellence**
- Touch-optimized interactions
- Responsive sidebar navigation
- Adaptive layouts for all devices
- Gesture-friendly controls

### **⚡ Performance**
- Auto-save functionality
- Optimized database queries
- Lazy loading for large datasets
- Smooth scrolling and interactions

### **🔒 Privacy & Security**
- Public sharing without login
- Secure database connections
- No tracking or analytics
- Local-first approach

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 🙏 Acknowledgments

- Inspired by Google Keep's clean interface
- Built with modern web technologies
- Powered by Next.js and Tailwind CSS
- Icons by Lucide

---

**🚀 Start taking notes professionally today!**

Visit [https://your-app.netlify.app](https://your-app.netlify.app) to try the live demo.