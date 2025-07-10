import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json();
    console.log('content: ', content)
    if (!content) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const prompt = `Summarize the following article content in a short, engaging recap of about 50-70 words:\n\n${content}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();

    return NextResponse.json({ recap: text });
  } catch (error) {
    console.error('Error generating recap with Gemini:', error);
    return NextResponse.json({ error: 'Failed to generate recap' }, { status: 500 });
  }
}
