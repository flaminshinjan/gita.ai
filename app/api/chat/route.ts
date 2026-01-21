import { NextRequest, NextResponse } from 'next/server';
import { getGitaGuidance, extractVerseReferences, parseResponse } from '@/lib/gita-therapist';
import { getVerse } from '@/lib/gita-api';
import { DepthLevel, GitaReference } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, depth = 'normal', history = [] } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get guidance from the Gita therapist
    const response = await getGitaGuidance(message, depth as DepthLevel, history);

    // Extract verse references
    const verseRefs = extractVerseReferences(response);

    // Fetch actual verse data for each reference
    const gitaReferences: GitaReference[] = await Promise.all(
      verseRefs.map(async ({ chapter, verse }) => {
        try {
          const verseData = await getVerse(chapter, verse);
          return {
            chapter,
            verse,
            text: verseData.text || '',
            translation: verseData.translations?.[0]?.description || '',
            status: 'verified' as const,
            context: verseData.word_meanings || undefined,
          };
        } catch (error) {
          // If verse doesn't exist, mark as conceptual
          return {
            chapter,
            verse,
            text: '',
            translation: `Reference to Chapter ${chapter}, Verse ${verse}`,
            status: 'conceptual' as const,
          };
        }
      })
    );

    // Parse structured sections
    const sections = parseResponse(response);

    return NextResponse.json({
      response,
      sections,
      gitaReferences,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
