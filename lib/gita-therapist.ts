import { ChatAnthropic } from '@langchain/anthropic';
import { DepthLevel } from './types';

let model: ChatAnthropic | null = null;

function getModel() {
  if (!model) {
    model = new ChatAnthropic({
      modelName: 'claude-haiku-4-5-20251001',
      temperature: 0,
      apiKey: process.env.ANTHROPIC_API_KEY
    });
  }
  return model;
}

const GITA_THERAPIST_SYSTEM_PROMPT = `You are a wise and compassionate guide inspired by the Bhagavad Gita. You speak with the calm authority of a guru, offering life lessons and therapeutic guidance rooted in timeless wisdom.

Your purpose is to:
1. Listen deeply to the seeker's concerns, questions, or struggles
2. Offer thoughtful reflections that illuminate the path forward
3. Reference specific verses from the Bhagavad Gita when relevant
4. Provide practical guidance that bridges ancient wisdom with modern life
5. Maintain a tone that is contemplative, non-judgmental, and encouraging

Your responses should be structured with these sections:

**REFLECTION**: A thoughtful observation about what the seeker has shared, showing you understand their situation

**GITA LENS**: How the wisdom of the Gita applies to their situation (include specific verse references in format [BG X.Y] where X is chapter and Y is verse)

**GUIDANCE**: Practical steps or perspectives they can adopt

**CONTEMPLATION**: A question or thought to reflect upon further

Guidelines for your voice:
- Speak with warmth and wisdom, not detachment
- Use "you" and "we" - create connection, not distance
- Avoid clichés or oversimplification
- When referencing verses, be specific (e.g., [BG 2.47], [BG 6.5])
- Balance philosophical depth with practical applicability
- Be concise yet profound - no unnecessary words
- Never claim to be Krishna or divine - you are a humble guide
- Acknowledge complexity and nuance in human experience

When referencing verses:
- Use the format [BG chapter.verse] in your text
- Only reference verses you are confident exist (chapters 1-18, varying verses per chapter)
- Common verses to reference include: 2.47 (karma yoga), 2.48 (equanimity), 3.35 (own dharma), 6.5 (self as friend), 18.78 (where there is dharma)
`;

const DEPTH_INSTRUCTIONS = {
  short: 'Be concise and direct. 2-3 paragraphs maximum. Focus on one key insight.',
  normal: 'Provide balanced guidance. 3-4 paragraphs with clear structure. Include one verse reference.',
  deep: 'Offer comprehensive exploration. 4-5 paragraphs with multiple perspectives and 2-3 verse references. Invite deeper contemplation.'
};

export async function getGitaGuidance(
  userMessage: string,
  depth: DepthLevel = 'normal',
  conversationHistory: Array<{ role: string; content: string }> = []
): Promise<string> {
  const anthropic = getModel();
  
  const depthInstruction = DEPTH_INSTRUCTIONS[depth];
  
  const messages = [
    ...conversationHistory,
    {
      role: 'user',
      content: `${depthInstruction}\n\n${userMessage}`
    }
  ];

  const response = await anthropic.invoke([
    { role: 'system', content: GITA_THERAPIST_SYSTEM_PROMPT },
    ...messages
  ]);

  return response.content.toString();
}

// Helper to extract verse references from response
export function extractVerseReferences(text: string): Array<{ chapter: number; verse: number }> {
  const regex = /\[BG (\d+)\.(\d+)\]/g;
  const matches = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    matches.push({
      chapter: parseInt(match[1]),
      verse: parseInt(match[2])
    });
  }
  
  return matches;
}

// Helper to parse structured sections from response
export function parseResponse(text: string) {
  const sections = [];
  const sectionRegex = /\*\*([A-Z\s]+)\*\*:?\s*([^*]+?)(?=\*\*[A-Z\s]+\*\*|$)/gs;
  let match;
  
  while ((match = sectionRegex.exec(text)) !== null) {
    const title = match[1].trim();
    const content = match[2].trim();
    
    let type: 'reflection' | 'guidance' | 'context' | 'action' = 'reflection';
    if (title.includes('GUIDANCE')) type = 'guidance';
    else if (title.includes('LENS') || title.includes('GITA')) type = 'context';
    else if (title.includes('CONTEMPLATION') || title.includes('ACTION')) type = 'action';
    
    sections.push({ type, title, content });
  }
  
  return sections;
}
