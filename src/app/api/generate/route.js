import { NextResponse } from 'next/server';
import ContentGenerator from '../../../lib/contentGenerator.js';

export async function POST(request) {
  try {
    const { intent, market, keyword } = await request.json();

    if (!intent) {
      return NextResponse.json(
        { error: 'Intent is required' },
        { status: 400 }
      );
    }

    const generator = new ContentGenerator();
    const result = await generator.generateContent(intent, market, keyword);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Content generation error:', error);

    return NextResponse.json(
      {
        error: 'Content generation failed',
        details: error.message,
        step: error.step || 'unknown'
      },
      { status: 500 }
    );
  }
}