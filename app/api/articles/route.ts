import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
// import { auth } from '../auth/[...nextauth]/route';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    // Authenticate user
    // const session = await auth();
    // if (!session || session.user.role !== 'admin') {
      // return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    // Parse and validate request body
    const { imageUrl, title, tags, recap, content } = await request.json();
    console.log('title: ', title)
    if (!title?.trim() || !content?.trim() || !recap?.trim()) {
      return NextResponse.json({ error: 'Title, content, and recap are required' }, { status: 400 });
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 100); // Limit slug length

    // Check for unique slug
    const existingArticle = await prisma.article.findUnique({ where: { slug } });
    if (existingArticle) {
      return NextResponse.json({ error: 'Article with this title already exists' }, { status: 409 });
    }

    // Create article
    const article = await prisma.article.create({
      data: {
        id: uuidv4(),
        title,
        slug,
        content: `${recap}\n\n${content}`, // Combine recap and content
        coverImage: imageUrl || null,
        tags: tags?.length ? JSON.stringify(tags) : null, // Store tags as JSON string
        createdAt: new Date(),
        updatedAt: new Date(),
        views: 0,
        likes: 0,
        // userId: session.user.id,
      },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    console.error('Error creating article:', error);
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}


