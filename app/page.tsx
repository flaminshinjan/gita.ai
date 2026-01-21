'use client';

import { useState } from 'react';
import { Message, DepthLevel } from '@/lib/types';
import MessageList from '@/components/MessageList';
import Composer from '@/components/Composer';
import DepthSelector from '@/components/DepthSelector';
import VerseDrawer from '@/components/VerseDrawer';
import { BookOpen } from 'lucide-react';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [depth, setDepth] = useState<DepthLevel>('normal');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedVerse, setSelectedVerse] = useState<{ chapter: number; verse: number } | null>(null);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Build conversation history
      const history = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      // Call API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          depth,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      // Add assistant message
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        sections: data.sections,
        gitaReferences: data.gitaReferences,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
        sections: [],
        gitaReferences: [],
      };
      
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewVerse = (chapter: number, verse: number) => {
    setSelectedVerse({ chapter, verse });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-bg-primary/95 backdrop-blur-sm border-b border-border-light">
        <div className="max-w-[720px] mx-auto px-default md:px-screen py-default">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-compact">
              <BookOpen className="w-6 h-6 text-accent-primary" />
              <h1 className="font-sans text-h1 text-text-primary">
                Gita Reflective Companion
              </h1>
            </div>
            <DepthSelector value={depth} onChange={setDepth} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-[200px]">
        <div className="max-w-[720px] mx-auto px-default md:px-screen py-section">
          {messages.length === 0 ? (
            <div className="text-center py-major space-y-default">
              <div className="w-16 h-16 mx-auto bg-accent-subtle rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-accent-primary" />
              </div>
              <h2 className="font-serif text-[24px] text-text-primary">
                Welcome, Seeker
              </h2>
              <p className="font-serif text-body text-text-secondary max-w-md mx-auto">
                I am here to walk with you through life's questions, guided by the timeless wisdom of the Bhagavad Gita.
              </p>
              <p className="font-sans text-secondary text-text-muted">
                Share what's on your mind, and let us explore together.
              </p>
            </div>
          ) : (
            <MessageList messages={messages} onViewVerse={handleViewVerse} />
          )}
        </div>
      </main>

      {/* Composer */}
      <Composer onSend={handleSendMessage} isLoading={isLoading} />

      {/* Verse Drawer */}
      {selectedVerse && (
        <VerseDrawer
          chapter={selectedVerse.chapter}
          verse={selectedVerse.verse}
          isOpen={!!selectedVerse}
          onClose={() => setSelectedVerse(null)}
        />
      )}
    </div>
  );
}
