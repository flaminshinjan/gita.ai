'use client';

import { DepthLevel } from '@/lib/types';

interface DepthSelectorProps {
  value: DepthLevel;
  onChange: (depth: DepthLevel) => void;
}

const DEPTH_OPTIONS: { value: DepthLevel; label: string }[] = [
  { value: 'short', label: 'Short' },
  { value: 'normal', label: 'Normal' },
  { value: 'deep', label: 'Deep' },
];

export default function DepthSelector({ value, onChange }: DepthSelectorProps) {
  return (
    <div className="flex items-center gap-default">
      <span className="font-sans text-[12px] text-text-muted uppercase tracking-wider">
        Response Depth
      </span>
      <div className="flex gap-tight">
        {DEPTH_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`px-compact py-tight font-sans text-[12px] transition-all ${
              value === option.value
                ? 'text-accent-primary border-b-2 border-accent-primary font-medium'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
