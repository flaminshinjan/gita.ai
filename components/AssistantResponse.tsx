'use client';

import { MessageSection, GitaReference as GitaReferenceType } from '@/lib/types';
import GitaReference from './GitaReference';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface AssistantResponseProps {
  sections: MessageSection[];
  gitaReferences: GitaReferenceType[];
  onViewVerse?: (chapter: number, verse: number) => void;
}

function Section({ section }: { section: MessageSection }) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  return (
    <div className="space-y-tight">
      <div 
        className="flex items-center justify-between cursor-pointer group"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <h3 className="font-sans text-label text-text-muted uppercase tracking-wider">
          {section.title}
        </h3>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity">
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-text-muted" />
          ) : (
            <ChevronDown className="w-4 h-4 text-text-muted" />
          )}
        </button>
      </div>
      
      {isExpanded && (
        <div className="font-serif text-body text-text-primary whitespace-pre-line">
          {section.content}
        </div>
      )}
    </div>
  );
}

export default function AssistantResponse({ sections, gitaReferences, onViewVerse }: AssistantResponseProps) {
  return (
    <div className="bg-bg-card border border-border-light rounded-card p-section space-y-section max-w-full">
      {sections.map((section, index) => (
        <Section key={index} section={section} />
      ))}
      
      {gitaReferences.length > 0 && (
        <div className="space-y-compact pt-micro border-t border-border-light">
          <h3 className="font-sans text-label text-text-muted uppercase tracking-wider">
            Referenced Verses
          </h3>
          <div className="space-y-compact">
            {gitaReferences.map((ref, index) => (
              <GitaReference 
                key={index} 
                reference={ref}
                onViewDetails={() => onViewVerse?.(ref.chapter, ref.verse)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
