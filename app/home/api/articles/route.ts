

import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET: List all articles
export async function GET(request: NextRequest) {
  try {
    const articles = await prisma.article.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        slug: true,
        recap: true,
        coverImage: true,
        tags: true,
        createdAt: true,
        updatedAt: true,
        views: true,
        likes: true,
        saves: true,
      },
    })
    // Parse tags for frontend
    const articlesParsed = articles.map((a) => ({
      ...a,
      tags: a.tags ? JSON.parse(a.tags) : [],
    }))
    return NextResponse.json({ articles: articlesParsed }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
