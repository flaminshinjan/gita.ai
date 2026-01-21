import { GitaVerse, GitaChapter } from './types';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || '786b8ab5eemshbaf74c47a1c71adp1909a2jsne90322eff8d3';
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST || 'bhagavad-gita3.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}/v2`;

const headers = {
  'x-rapidapi-host': RAPIDAPI_HOST,
  'x-rapidapi-key': RAPIDAPI_KEY,
};

export async function getAllChapters(): Promise<GitaChapter[]> {
  const response = await fetch(`${BASE_URL}/chapters/?skip=0&limit=18`, {
    headers,
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch chapters');
  }
  
  return response.json();
}

export async function getChapter(chapterNumber: number): Promise<GitaChapter> {
  const response = await fetch(`${BASE_URL}/chapters/${chapterNumber}/`, {
    headers,
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch chapter ${chapterNumber}`);
  }
  
  return response.json();
}

export async function getVerse(chapterNumber: number, verseNumber: number): Promise<GitaVerse> {
  const response = await fetch(`${BASE_URL}/chapters/${chapterNumber}/verses/${verseNumber}/`, {
    headers,
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch verse ${chapterNumber}.${verseNumber}`);
  }
  
  return response.json();
}

export async function getChapterVerses(chapterNumber: number): Promise<GitaVerse[]> {
  const response = await fetch(`${BASE_URL}/chapters/${chapterNumber}/verses/`, {
    headers,
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch verses for chapter ${chapterNumber}`);
  }
  
  return response.json();
}

// Helper to format verse reference
export function formatVerseReference(chapter: number, verse: number): string {
  return `Bhagavad Gita ${chapter}.${verse}`;
}
