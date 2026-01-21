'use client';

import { useEffect, useState } from 'react';
import { GitaVerse } from '@/lib/types';
import { getVerse, formatVerseReference } from '@/lib/gita-api';
import { X } from 'lucide-react';

interface VerseDrawerProps {
  chapter: number;
  verse: number;
  isOpen: boolean;
  onClose: () => void;
}

const INTERPRETATION_TABS = ['Traditional', 'Modern', 'Work/Career'] as const;
type InterpretationTab = typeof INTERPRETATION_TABS[number];

export default function VerseDrawer({ chapter, verse, isOpen, onClose }: VerseDrawerProps) {
  const [verseData, setVerseData] = useState<GitaVerse | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<InterpretationTab>('Traditional');

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getVerse(chapter, verse)
        .then(setVerseData)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [chapter, verse, isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40 md:hidden"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full md:w-[360px] bg-bg-card border-l border-border-light z-50 transform transition-transform duration-300 overflow-y-auto ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-section space-y-section">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-sans text-h1 text-text-primary">
                {formatVerseReference(chapter, verse)}
              </h2>
              {verseData?.transliteration && (
                <p className="font-serif text-[12px] text-text-muted italic mt-tight">
                  {verseData.transliteration}
                </p>
              )}
            </div>
            <button 
              onClick={onClose}
              className="p-tight hover:bg-bg-secondary rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-text-muted" />
            </button>
          </div>

          {loading ? (
            <div className="text-text-muted font-sans text-secondary">Loading verse...</div>
          ) : verseData ? (
            <>
              {/* Sanskrit Text */}
              {verseData.text && (
                <div className="space-y-tight">
                  <h3 className="font-sans text-label text-text-muted uppercase tracking-wider">
                    Sanskrit
                  </h3>
                  <p className="font-serif text-body text-text-primary leading-relaxed">
                    {verseData.text}
                  </p>
                </div>
              )}

              {/* Translations */}
              {verseData.translations && verseData.translations.length > 0 && (
                <div className="space-y-tight">
                  <h3 className="font-sans text-label text-text-muted uppercase tracking-wider">
                    Translation
                  </h3>
                  <div className="space-y-compact">
                    {verseData.translations.slice(0, 2).map((translation, index) => (
                      <div key={index} className="p-compact bg-bg-secondary rounded-message">
                        <p className="font-serif text-secondary text-text-primary mb-tight">
                          {translation.description}
                        </p>
                        <p className="font-sans text-[11px] text-text-muted">
                          — {translation.author_name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Word Meanings */}
              {verseData.word_meanings && (
                <div className="space-y-tight">
                  <h3 className="font-sans text-label text-text-muted uppercase tracking-wider">
                    Word by Word
                  </h3>
                  <p className="font-sans text-[13px] text-text-secondary leading-relaxed">
                    {verseData.word_meanings}
                  </p>
                </div>
              )}

              {/* Interpretation Tabs */}
              {verseData.commentaries && verseData.commentaries.length > 0 && (
                <div className="space-y-tight">
                  <div className="flex gap-tight border-b border-border-light">
                    {INTERPRETATION_TABS.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-tight px-tight font-sans text-[13px] transition-all ${
                          activeTab === tab
                            ? 'text-accent-primary border-b-2 border-accent-primary font-medium -mb-[1px]'
                            : 'text-text-muted hover:text-text-secondary'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  
                  <div className="space-y-compact">
                    {verseData.commentaries.slice(0, 1).map((commentary, index) => (
                      <div key={index} className="p-compact bg-bg-secondary rounded-message">
                        <p className="font-serif text-secondary text-text-primary leading-relaxed">
                          {commentary.description}
                        </p>
                        <p className="font-sans text-[11px] text-text-muted mt-tight">
                          — {commentary.author_name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-text-muted font-sans text-secondary">
              Failed to load verse
            </div>
          )}
        </div>
      </div>
    </>
  );
}
