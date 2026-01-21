# Quick Start Guide

## 🎯 What You've Built

**Gita Reflective Companion** - A modern web app that provides therapeutic guidance inspired by the Bhagavad Gita, powered by Anthropic's Claude AI and backed by authentic verse references.

## ✅ Current Status

✨ **Your app is running!** → [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

```
Frontend (Next.js 14 + React + TypeScript)
    ↓
API Route (/api/chat)
    ↓
├─→ Anthropic Claude (Gita Therapist Prompt)
└─→ RapidAPI Bhagavad Gita (Verse Verification)
```

## 🎨 Design System Implemented

- **Colors**: Warm paper tones (#FAF9F6), muted saffron accents (#C47A2C)
- **Typography**: Source Serif 4 for content, Inter for UI
- **Spacing**: 8pt grid system (4px to 48px)
- **Components**: All specs from your Figma design implemented

## 🔑 API Keys (Already Configured)

Your `.env.local` file is set up with:
- ✅ Anthropic API Key
- ✅ RapidAPI Key for Bhagavad Gita

## 🎭 How It Works

### 1. **The Prompt System**
Located in: `lib/gita-therapist.ts`

The AI is prompted to respond as a wise guru with:
- **REFLECTION**: Understanding the seeker's situation
- **GITA LENS**: Applying ancient wisdom (with verse refs like [BG 2.47])
- **GUIDANCE**: Practical steps forward
- **CONTEMPLATION**: Questions to reflect upon

### 2. **Verse Verification**
When the AI references a verse (e.g., [BG 2.47]):
1. Extract the reference from AI response
2. Fetch actual verse from Bhagavad Gita API
3. Display verified translation and Sanskrit text
4. Mark as "Verified" (green) or "Conceptual" (amber)

### 3. **Response Depth**
- **Short**: 2-3 paragraphs, one verse
- **Normal**: 3-4 paragraphs, balanced
- **Deep**: 4-5 paragraphs, multiple verses

## 📱 Features

### Implemented ✅
- [x] Chat interface with streaming-style responses
- [x] Structured AI responses (Reflection, Gita Lens, Guidance, Contemplation)
- [x] Verse reference cards with status badges
- [x] Verse drawer with full Sanskrit, translations, commentaries
- [x] Depth selector (Short/Normal/Deep)
- [x] Quick intent chips for common questions
- [x] Responsive design (mobile & desktop)
- [x] Clean, contemplative UI matching Figma specs

### Example User Flows

**Flow 1: Career Guidance**
```
User: "I'm feeling lost in my career"
AI: Provides reflection + references BG 3.35 (own dharma)
User: Clicks verse → Drawer opens with full context
```

**Flow 2: Relationship Wisdom**
```
User: "How do I handle difficult relationships?"
AI: References BG 6.5 (self as friend/enemy)
User: Adjusts depth to "Deep" → More comprehensive response
```

## 🎨 UI Components Reference

| Component | File | Purpose |
|-----------|------|---------|
| `AssistantResponse` | `components/AssistantResponse.tsx` | Structured response card |
| `GitaReference` | `components/GitaReference.tsx` | Verse reference with status |
| `VerseDrawer` | `components/VerseDrawer.tsx` | Full verse exploration |
| `Composer` | `components/Composer.tsx` | Message input with quick intents |
| `DepthSelector` | `components/DepthSelector.tsx` | Response depth control |
| `MessageList` | `components/MessageList.tsx` | Conversation display |

## 🛠️ Customization

### Modify the AI Persona
Edit the system prompt in `lib/gita-therapist.ts`:
```typescript
const GITA_THERAPIST_SYSTEM_PROMPT = `...`
```

### Change Color Scheme
Edit design tokens in `tailwind.config.ts`:
```typescript
colors: {
  bg: { primary: '#FAF9F6', ... },
  accent: { primary: '#C47A2C', ... }
}
```

### Add New Quick Intents
Edit `components/Composer.tsx`:
```typescript
const QUICK_INTENTS = [
  "Your custom intent here",
  ...
];
```

## 📊 API Endpoints

### Internal API
- `POST /api/chat` - Send message, get AI guidance with verses

### External APIs
- Anthropic Claude: `claude-haiku-4-5-20251001`
- RapidAPI Gita: `https://bhagavad-gita3.p.rapidapi.com/v2`

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard:
- `ANTHROPIC_API_KEY`
- `RAPIDAPI_KEY`
- `RAPIDAPI_HOST`

### Other Platforms
Works on any Node.js hosting:
- Netlify
- Railway
- Render
- AWS Amplify

## 📝 Development Commands

```bash
npm run dev      # Start dev server (already running!)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Check for issues
```

## 🎯 Next Steps (Optional Enhancements)

1. **Conversation Memory**: Store chat history in localStorage
2. **Reflection Journal**: Save favorite insights
3. **Daily Verse**: Random verse of the day
4. **Audio**: Text-to-speech for verses
5. **Themes**: Dark mode option
6. **Analytics**: Track verse references
7. **Sharing**: Share guidance snippets

## 🐛 Troubleshooting

### Port 3000 in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### API Key Issues
Check `.env.local` exists and has valid keys

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Anthropic API](https://docs.anthropic.com)
- [Bhagavad Gita API](https://rapidapi.com/bhagavad-gita)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Built with wisdom** 🙏
