import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
// import { auth } from '../../auth/[...nextauth]/route';

const prisma = new PrismaClient();

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Authenticate user
    // const session = await auth();
    // if (!session || session.user.role !== 'admin') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    const articleId = params.id;
    if (!articleId) {
      return NextResponse.json({ error: 'Article ID is required' }, { status: 400 });
    }

    // Parse and validate request body
    const { imageUrl, title, tags, recap, content } = await request.json();
    if (!title?.trim() || !content?.trim() || !recap?.trim()) {
      return NextResponse.json({ error: 'Title, content, and recap are required' }, { status: 400 });
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 100);

    // Check if the article exists
    const existingArticle = await prisma.article.findUnique({ where: { id: articleId } });
    if (!existingArticle) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    // Check for slug conflict (excluding the current article)
    const slugConflict = await prisma.article.findFirst({
      where: { slug, id: { not: articleId } },
    });
    if (slugConflict) {
      return NextResponse.json({ error: 'Article with this title already exists' }, { status: 409 });
    }

    // Update article
    const article = await prisma.article.update({
      where: { id: articleId },
      data: {
        title,
        slug,
        content: `${recap}\n\n${content}`, // Combine recap and content
        coverImage: imageUrl || null,
        tags: tags?.length ? JSON.stringify(tags) : null,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ article }, { status: 200 });
  } catch (error) {
    console.error('Error updating article:', error);
    return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const article = await prisma.article.findUnique({ where: { id: params.id } });
    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    // Extract recap from content (assuming recap is the first paragraph)
    const [recap, ...restContent] = article.content.split('\n\n');
    const articleResponse = {
      ...article,
      recap: recap || '',
      content: restContent.join('\n\n') || article.content,
    };

    return NextResponse.json({ article: articleResponse }, { status: 200 });
  } catch (error) {
    console.error('Error fetching article:', error);
    return NextResponse.json({ error: 'Failed to fetch article' }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
