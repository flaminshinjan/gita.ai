export interface GitaVerse {
  chapter_number: number;
  verse_number: number;
  text: string;
  transliteration?: string;
  word_meanings?: string;
  translations?: {
    author_name: string;
    description: string;
  }[];
  commentaries?: {
    author_name: string;
    description: string;
  }[];
}

export interface GitaChapter {
  chapter_number: number;
  name: string;
  name_meaning?: string;
  summary?: string;
  verses_count?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  gitaReferences?: GitaReference[];
  sections?: MessageSection[];
}

export interface GitaReference {
  chapter: number;
  verse: number;
  text: string;
  translation: string;
  status: 'verified' | 'conceptual';
  context?: string;
}

export interface MessageSection {
  type: 'reflection' | 'guidance' | 'context' | 'action';
  title: string;
  content: string;
}

export type DepthLevel = 'short' | 'normal' | 'deep';
