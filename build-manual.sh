#!/bin/bash

# BUILD SCRIPT UNTUK DEPLOY MANUAL NETLIFY

echo "🚀 Building Notes App for Netlify Deployment..."

# 1. Ganti connection string di sini
export DATABASE_URL="postgresql://username:password@ep-example.us-east-2.aws.neon.tech/dbname?sslmode=require"

# 2. Ganti base URL untuk production
export NEXT_PUBLIC_BASE_URL="https://your-app-name.netlify.app"

# 3. Generate Prisma Client
echo "📦 Generating Prisma Client..."
npx prisma generate

# 4. Push schema ke database
echo "🗄️ Pushing schema to database..."
npm run db:push

# 5. Build aplikasi
echo "🏗️ Building application..."
npm run build

echo "✅ Build complete! Folder .next siap untuk deploy."
echo "📁 Upload folder .next ke Netlify (drag & drop)"