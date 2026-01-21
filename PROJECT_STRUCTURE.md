# Project Structure

## 📁 Complete File Tree

```
gita.ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint for AI chat
│   ├── layout.tsx                # Root layout with fonts
│   ├── page.tsx                  # Main chat interface
│   └── globals.css               # Global styles
│
├── components/
│   ├── AssistantResponse.tsx     # Structured AI response card
│   ├── Composer.tsx              # Message input with quick intents
│   ├── DepthSelector.tsx         # Short/Normal/Deep selector
│   ├── GitaReference.tsx         # Individual verse reference card
│   ├── MessageList.tsx           # Full conversation display
│   └── VerseDrawer.tsx           # Full verse exploration drawer
│
├── lib/
│   ├── gita-api.ts               # RapidAPI Bhagavad Gita integration
│   ├── gita-therapist.ts         # Anthropic AI with custom prompt
│   └── types.ts                  # TypeScript interfaces
│
├── .env.local                    # Environment variables (configured)
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS config
├── tailwind.config.ts            # Design system tokens
├── tsconfig.json                 # TypeScript config
├── README.md                     # Main documentation
├── QUICKSTART.md                 # This quick start guide
└── PROJECT_STRUCTURE.md          # This file
```

## 🎯 File Purposes

### Core Application Files

**`app/page.tsx`** (Main Interface)
- Manages conversation state
- Handles message sending
- Controls verse drawer
- Implements depth selector

**`app/api/chat/route.ts`** (Backend API)
- Receives user messages
- Calls Anthropic AI
- Extracts verse references
- Fetches verse data
- Returns structured response

### AI & Data Integration

**`lib/gita-therapist.ts`** (AI Brain)
- Anthropic Claude configuration
- Custom Gita therapist prompt
- Depth level logic
- Response parsing
- Verse reference extraction

**`lib/gita-api.ts`** (Verse Data)
- RapidAPI integration
- Chapter fetching
- Verse fetching
- Data formatting

**`lib/types.ts`** (TypeScript Types)
```typescript
Message           # Chat message structure
GitaReference     # Verse reference with status
GitaVerse         # Full verse data from API
MessageSection    # Structured response sections
DepthLevel        # 'short' | 'normal' | 'deep'
```

### UI Components (Reading-First Design)

**`AssistantResponse.tsx`**
- Displays structured AI guidance
- Collapsible sections
- Verse reference integration
- Clean card layout

**`GitaReference.tsx`**
- Verse citation card
- Verified/Conceptual status badge
- Click to open drawer
- Hover effects

**`VerseDrawer.tsx`**
- Full verse exploration
- Sanskrit + transliteration
- Multiple translations
- Word-by-word meanings
- Commentaries
- Interpretation tabs

**`Composer.tsx`**
- Auto-expanding textarea
- Quick intent chips
- Send button
- Loading states

**`DepthSelector.tsx`**
- Short/Normal/Deep options
- Minimal tab design
- Active state indicator

**`MessageList.tsx`**
- User messages (right-aligned)
- AI responses (full-width)
- Conversation flow

### Design System

**`tailwind.config.ts`**
```typescript
Colors:
  bg.primary     → #FAF9F6 (paper white)
  bg.secondary   → #F3F2EE
  bg.card        → #FFFFFF
  text.primary   → #1C1C1C
  accent.primary → #C47A2C (muted saffron)
  
Typography:
  Serif  → Source Serif 4 (content)
  Sans   → Inter (UI elements)
  
Spacing:
  micro   → 4px
  tight   → 8px
  compact → 12px
  default → 16px
  section → 24px
  major   → 32px
  screen  → 48px
```

**`app/globals.css`**
- Tailwind imports
- CSS custom properties
- Custom scrollbar styling
- Base reset

### Configuration Files

**`next.config.js`**
- React strict mode
- Next.js settings

**`tsconfig.json`**
- TypeScript compiler options
- Path aliases (@/*)
- Strict mode enabled

**`package.json`**
Dependencies:
- `next` - Framework
- `react` - UI library
- `@langchain/anthropic` - AI integration
- `@anthropic-ai/sdk` - Anthropic SDK
- `tailwindcss` - Styling
- `lucide-react` - Icons
- `typescript` - Type safety

## 🔄 Data Flow

### User Sends Message
```
User types in Composer
    ↓
Composer.onSend()
    ↓
page.tsx handleSendMessage()
    ↓
POST /api/chat
    ↓
route.ts processes request
    ↓
├─→ gita-therapist.ts (AI guidance)
│   └─→ Anthropic Claude API
└─→ gita-api.ts (verse verification)
    └─→ RapidAPI Bhagavad Gita
    ↓
Returns structured response
    ↓
page.tsx adds to messages[]
    ↓
MessageList renders
    ↓
AssistantResponse displays sections
    ↓
GitaReference cards appear
```

### User Clicks Verse
```
Click GitaReference
    ↓
onViewVerse callback
    ↓
setSelectedVerse({chapter, verse})
    ↓
VerseDrawer opens
    ↓
getVerse(chapter, verse)
    ↓
Fetch from RapidAPI
    ↓
Display full verse data:
  - Sanskrit text
  - Transliteration
  - Translations
  - Word meanings
  - Commentaries
```

## 🎨 Design Philosophy Implementation

### Reading-First
- ✅ Serif font for all content
- ✅ Generous line-height (28px)
- ✅ Max width 720px
- ✅ Clean, uncluttered layout

### Visual Silence
- ✅ No animations
- ✅ No avatars
- ✅ No emojis
- ✅ Minimal color palette

### Hierarchy Through Spacing
- ✅ 8pt grid system
- ✅ Consistent section gaps (24px)
- ✅ Major separations (32px)
- ✅ Generous screen padding (48px)

### Calm & Contemplative
- ✅ Warm paper tones
- ✅ Muted saffron accents
- ✅ Subtle hover states
- ✅ No aggressive interactions

## 🔧 Environment Variables

**`.env.local`** (Configured)
```bash
ANTHROPIC_API_KEY=your_anthropic_api_key_here
RAPIDAPI_KEY=your_rapidapi_key_here
RAPIDAPI_HOST=bhagavad-gita3.p.rapidapi.com
```

## 📊 Component Relationships

```
page.tsx (Root)
    │
    ├─→ DepthSelector
    │   └─→ Controls response depth
    │
    ├─→ MessageList
    │   ├─→ UserMessage (simple)
    │   └─→ AssistantResponse
    │       ├─→ Section (collapsible)
    │       └─→ GitaReference[]
    │           └─→ onClick → setSelectedVerse
    │
    ├─→ Composer
    │   ├─→ Quick Intent Chips
    │   └─→ Textarea + Send
    │
    └─→ VerseDrawer
        └─→ Opens when verse clicked
```

## 🚀 Performance Notes

- **Server Components**: Layout uses React Server Components
- **Client Components**: Interactive parts marked 'use client'
- **API Routes**: Edge-compatible (can deploy to edge runtime)
- **Font Loading**: Next.js optimized Google Fonts
- **Image Optimization**: Next.js Image component ready (if needed)

## 📱 Responsive Breakpoints

```css
Mobile:    < 768px   → Full width, padding 16px
Desktop:   ≥ 1024px  → Max 720px, padding 48px
Drawer:    < 768px   → Full width bottom sheet
           ≥ 768px   → 360px right sidebar
```

## 🎯 Key Features Map

| Feature | Files Involved |
|---------|---------------|
| Chat Interface | `page.tsx`, `MessageList.tsx`, `Composer.tsx` |
| AI Guidance | `route.ts`, `gita-therapist.ts` |
| Verse References | `GitaReference.tsx`, `gita-api.ts` |
| Verse Explorer | `VerseDrawer.tsx`, `gita-api.ts` |
| Depth Control | `DepthSelector.tsx`, `gita-therapist.ts` |
| Design System | `tailwind.config.ts`, `globals.css` |
| Type Safety | `types.ts` (all interfaces) |

---

**Everything you need to understand and extend your Gita Reflective Companion** 🙏
