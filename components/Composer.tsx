'use client';

import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';

interface ComposerProps {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

const QUICK_INTENTS = [
  "I'm feeling lost in my career",
  "How do I handle difficult relationships?",
  "I struggle with anxiety",
  "Help me find purpose",
];

export default function Composer({ onSend, isLoading }: ComposerProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="sticky bottom-0 left-0 right-0 bg-bg-primary border-t border-border-light p-default">
      <div className="max-w-[720px] mx-auto space-y-compact">
        {/* Quick Intent Chips */}
        <div className="flex flex-wrap gap-tight">
          {QUICK_INTENTS.map((intent, index) => (
            <button
              key={index}
              onClick={() => setMessage(intent)}
              disabled={isLoading}
              className="px-compact h-[28px] rounded-full bg-bg-secondary text-[12px] font-sans text-text-secondary hover:bg-accent-subtle hover:text-accent-primary transition-colors disabled:opacity-50"
            >
              {intent}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind..."
            disabled={isLoading}
            rows={1}
            className="w-full min-h-[44px] max-h-[200px] p-compact pr-12 rounded-message border border-border-light focus:border-border-focus focus:outline-none resize-none font-sans text-secondary text-text-primary placeholder:text-text-muted disabled:opacity-50 bg-bg-card"
          />
          <button
            onClick={handleSend}
            disabled={!message.trim() || isLoading}
            className="absolute right-2 bottom-2 w-8 h-8 flex items-center justify-center rounded-full bg-accent-primary text-white hover:bg-accent-primary/90 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
