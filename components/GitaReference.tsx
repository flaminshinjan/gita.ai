'use client';

import { GitaReference as GitaReferenceType } from '@/lib/types';
import { formatVerseReference } from '@/lib/gita-api';

interface GitaReferenceProps {
  reference: GitaReferenceType;
  onViewDetails?: () => void;
}

export default function GitaReference({ reference, onViewDetails }: GitaReferenceProps) {
  return (
    <div 
      className="p-compact border border-border-light rounded-message bg-bg-secondary cursor-pointer hover:border-accent-primary transition-colors"
      onClick={onViewDetails}
    >
      <div className="flex items-start justify-between gap-default mb-tight">
        <div className="font-sans text-ui text-text-secondary">
          {formatVerseReference(reference.chapter, reference.verse)}
        </div>
        <div className={`px-tight py-micro rounded-full text-[11px] font-sans font-medium ${
          reference.status === 'verified' 
            ? 'bg-status-verified/10 text-status-verified' 
            : 'bg-status-conceptual/10 text-status-conceptual'
        }`}>
          {reference.status === 'verified' ? 'Verified' : 'Conceptual'}
        </div>
      </div>
      
      <div className="font-serif text-secondary text-text-primary italic mb-tight">
        "{reference.translation}"
      </div>
      
      {reference.context && (
        <div className="font-sans text-[12px] text-text-muted">
          {reference.context}
        </div>
      )}
    </div>
  );
}
