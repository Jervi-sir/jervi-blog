import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// POST: Create new article
export async function POST(request: NextRequest) {
  try {
    const { imageUrl, title, tags, recap, content } = await request.json()
    if (!title?.trim() || !content?.trim() || !recap?.trim()) {
      return NextResponse.json({ error: 'Title, content, and recap are required' }, { status: 400 })
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 100)

    // Check if slug exists
    const existing = await prisma.article.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json({ error: 'Article with this title already exists' }, { status: 409 })
    }

    // Insert: Save recap and content as a single string (recap \n\n content)
    const article = await prisma.article.create({
      data: {
        title,
        slug,
        recap,
        content: `${content}`,
        coverImage: imageUrl || null,
        tags: tags?.length ? JSON.stringify(tags) : null,
      },
    })

    return NextResponse.json({ article }, { status: 201 })
  } catch (error) {
    console.error('Error creating article:', error)
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

