'use client';

import { Message } from '@/lib/types';
import AssistantResponse from './AssistantResponse';

interface MessageListProps {
  messages: Message[];
  onViewVerse?: (chapter: number, verse: number) => void;
}

function UserMessage({ content }: { content: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[90%] bg-bg-secondary rounded-message p-compact font-sans text-secondary text-text-primary">
        {content}
      </div>
    </div>
  );
}

export default function MessageList({ messages, onViewVerse }: MessageListProps) {
  return (
    <div className="space-y-section w-full">
      {messages.map((message) => (
        <div key={message.id}>
          {message.role === 'user' ? (
            <UserMessage content={message.content} />
          ) : (
            <AssistantResponse 
              sections={message.sections || []}
              gitaReferences={message.gitaReferences || []}
              onViewVerse={onViewVerse}
            />
          )}
        </div>
      ))}
    </div>
  );
}
