import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET: fetch comments for an article
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const articleId = Number(searchParams.get('articleId'))
    if (!articleId) {
      return NextResponse.json({ error: 'articleId is required' }, { status: 400 })
    }

    const comments = await prisma.comment.findMany({
      where: { articleId, parentId: null },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ comments }, { status: 200 })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}

// POST: create new comment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { articleId, userName, userEmail, content, parentId } = body

    if (!articleId || !content?.trim()) {
      return NextResponse.json({ error: 'articleId and content are required' }, { status: 400 })
    }

    const comment = await prisma.comment.create({
      data: {
        articleId: Number(articleId),
        userName: userName?.trim() || null,
        userEmail: userEmail?.trim() || null,
        content: content.trim(),
        parentId: parentId ? Number(parentId) : null,
      },
    })

    return NextResponse.json({ comment }, { status: 201 })
  } catch (error) {
    console.error('Error posting comment:', error)
    return NextResponse.json({ error: 'Failed to post comment' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}
