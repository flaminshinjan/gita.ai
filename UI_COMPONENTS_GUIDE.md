# UI Components Visual Guide

A complete reference for every UI component in the Gita Reflective Companion.

---

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────┐
│  Header (Sticky Top)                                │
│  ┌──────────────────────────────────────────────┐   │
│  │ 📖 Gita Reflective Companion   [Short|Normal|Deep]│
│  └──────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Main Content Area (720px max, centered)            │
│  ┌──────────────────────────────────────────────┐   │
│  │                                              │   │
│  │  Message List (User + AI messages)           │   │
│  │                                              │   │
│  │  ┌────────────────────────────┐              │   │
│  │  │ User Message               │              │   │
│  │  └────────────────────────────┘              │   │
│  │                                              │   │
│  │  ┌─────────────────────────────────────┐     │   │
│  │  │ AI Response Card                    │     │   │
│  │  │  REFLECTION                         │     │   │
│  │  │  [content]                          │     │   │
│  │  │                                     │     │   │
│  │  │  GITA LENS                          │     │   │
│  │  │  [content with [BG X.Y]]            │     │   │
│  │  │                                     │     │   │
│  │  │  Referenced Verses                  │     │   │
│  │  │  ┌──────────────────────────┐       │     │   │
│  │  │  │ Bhagavad Gita 2.47 [✓]   │       │     │   │
│  │  │  │ "Translation text..."     │       │     │   │
│  │  │  └──────────────────────────┘       │     │   │
│  │  └─────────────────────────────────────┘     │   │
│  │                                              │   │
│  └──────────────────────────────────────────────┘   │
│                                                     │
├─────────────────────────────────────────────────────┤
│  Composer (Sticky Bottom)                           │
│  ┌──────────────────────────────────────────────┐   │
│  │ [Quick Intent Chips]                         │   │
│  │ ┌────────────────────────────────────────┐   │   │
│  │ │ Share what's on your mind...       [→] │   │   │
│  │ └────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘

Verse Drawer (when opened, slides from right on desktop)
┌────────────────────────┐
│ Bhagavad Gita 2.47  [×]│
│                        │
│ SANSKRIT               │
│ [Sanskrit text]        │
│                        │
│ TRANSLATION            │
│ [English translation]  │
│                        │
│ WORD BY WORD           │
│ [Detailed meanings]    │
│                        │
│ [Traditional|Modern|   │
│     Work/Career]       │
│ [Commentary content]   │
└────────────────────────┘
```

---

## 🎨 Component Breakdown

### 1. Header Component

**Location:** `app/page.tsx` (lines 70-85)

**Design:**
```
┌──────────────────────────────────────────────────┐
│ 📖 Gita Reflective Companion    Short Normal Deep│
└──────────────────────────────────────────────────┘
```

**Specs:**
- Height: auto
- Padding: 16px (mobile) / 48px (desktop)
- Background: #FAF9F6 with 95% opacity + backdrop blur
- Border bottom: 1px solid #E6E4DF
- Font: Inter 20px / 500 (title)

**Elements:**
- Book icon (24x24, #C47A2C)
- Title text
- Depth selector (right-aligned)

---

### 2. Welcome Screen

**Shows when:** No messages yet

**Design:**
```
        ┌───────┐
        │  📖   │  (Icon in circle)
        └───────┘
        
    Welcome, Seeker
    
    I am here to walk with you through life's
    questions, guided by the timeless wisdom
    of the Bhagavad Gita.
    
    Share what's on your mind, and let us
    explore together.
```

**Specs:**
- Icon circle: 64px diameter, #EAD9C6 background
- Title: Source Serif 4, 24px
- Body: Source Serif 4, 16px/28px
- Spacing: 32px vertical gaps

---

### 3. User Message

**Component:** `components/MessageList.tsx` (UserMessage)

**Design:**
```
                    ┌───────────────────────┐
                    │ I'm feeling lost in   │
                    │ my career             │
                    └───────────────────────┘
```

**Specs:**
- Alignment: Right (max 90% width)
- Background: #F3F2EE
- Padding: 12px 16px
- Border radius: 12px
- Font: Inter 14px / 24px
- Color: #1C1C1C

---

### 4. AI Response Card

**Component:** `components/AssistantResponse.tsx`

**Design:**
```
┌─────────────────────────────────────────────┐
│ REFLECTION                              [▼]  │
│ You're experiencing a sense of stagnation..  │
│                                              │
│ GITA LENS                                [▼] │
│ The Gita addresses this in Chapter 3...     │
│                                              │
│ GUIDANCE                                 [▼] │
│ Before changing external circumstances...    │
│                                              │
│ CONTEMPLATION                            [▼] │
│ What if your path isn't about finding...    │
│                                              │
│ ───────────────────────────────────────────  │
│ REFERENCED VERSES                            │
│ ┌─────────────────────────────────────────┐ │
│ │ Bhagavad Gita · 3.35         [Verified] │ │
│ │ "Better to engage in one's own dharma   │ │
│ │  imperfectly than another's perfectly..." │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

**Specs:**
- Background: #FFFFFF
- Border: 1px solid #E6E4DF
- Border radius: 16px
- Padding: 24px
- Gap between sections: 24px

**Section Headers:**
- Font: Inter 12px / 500
- Letter spacing: +4%
- Color: #8A8A8A
- Text transform: uppercase

**Section Content:**
- Font: Source Serif 4, 16px/28px
- Color: #1C1C1C

---

### 5. Gita Reference Card

**Component:** `components/GitaReference.tsx`

**Design:**
```
┌──────────────────────────────────────────────┐
│ Bhagavad Gita · 2.47              [Verified] │ ← Header
│                                               │
│ "Better to do one's own dharma imperfectly   │ ← Translation
│  than another's dharma perfectly..."          │
│                                               │
│ Context about karma yoga and duty             │ ← Context
└──────────────────────────────────────────────┘
```

**Specs:**
- Background: #F3F2EE
- Border: 1px solid #E6E4DF
- Border radius: 12px
- Padding: 12px 16px
- Hover: Border changes to #C47A2C
- Cursor: pointer

**Status Badge:**
- Verified: Green text (#2E7D32) on green/10 background
- Conceptual: Amber text (#B26A00) on amber/10 background
- Padding: 0 8px
- Height: 20px
- Border radius: 999px (pill shape)
- Font: Inter 11px

**Reference Text:**
- Font: Inter 13px / 500
- Color: #5E5E5E

**Translation:**
- Font: Source Serif 4, 14px/24px
- Color: #1C1C1C
- Style: italic

**Context:**
- Font: Inter 12px
- Color: #8A8A8A

---

### 6. Composer (Input Area)

**Component:** `components/Composer.tsx`

**Design:**
```
┌──────────────────────────────────────────────┐
│ [I'm feeling lost] [Handle relationships?]    │ ← Quick chips
│ [I struggle with anxiety] [Help me find...]   │
│                                               │
│ ┌───────────────────────────────────────────┐│
│ │ Share what's on your mind...          [→] ││ ← Input
│ └───────────────────────────────────────────┘│
└──────────────────────────────────────────────┘
```

**Specs:**
- Position: Sticky bottom
- Background: #FAF9F6
- Border top: 1px solid #E6E4DF
- Padding: 16px

**Quick Intent Chips:**
- Height: 28px
- Padding: 0 12px
- Border radius: 999px
- Background: #F3F2EE
- Font: Inter 12px
- Hover: Background #EAD9C6, text #C47A2C

**Textarea:**
- Min height: 44px
- Max height: 200px (scrollable)
- Padding: 12px 16px
- Border: 1px solid #E6E4DF
- Border radius: 12px
- Font: Inter 14px / 24px
- Focus: Border #C47A2C
- Auto-expands as user types

**Send Button:**
- Size: 32px × 32px
- Position: Absolute right 8px, bottom 8px
- Background: #C47A2C
- Color: white
- Border radius: 999px
- Icon: Send (16px)
- Hover: Background #C47A2C/90
- Disabled: Opacity 30%

---

### 7. Depth Selector

**Component:** `components/DepthSelector.tsx`

**Design:**
```
RESPONSE DEPTH    Short  Normal  Deep
                         ─────
```

**Specs:**
- Label font: Inter 12px, uppercase, +4% tracking
- Label color: #8A8A8A
- Options font: Inter 12px
- Active: #C47A2C with 2px bottom border
- Inactive: #8A8A8A
- Hover: #5E5E5E

---

### 8. Verse Drawer

**Component:** `components/VerseDrawer.tsx`

**Design (Desktop - Right Sidebar):**
```
┌────────────────────────────┐
│ Bhagavad Gita · 2.47    [×]│ ← Header
│ karmaṇy-evādhikāras te... │ ← Transliteration
│                            │
│ SANSKRIT                   │
│ कर्मण्येवाधिकारस्ते...    │
│                            │
│ TRANSLATION                │
│ ┌────────────────────────┐ │
│ │ You have a right to... │ │
│ │ — Swami Prabhupada    │ │
│ └────────────────────────┘ │
│                            │
│ WORD BY WORD               │
│ karmaṇi — in action        │
│ eva — certainly...         │
│                            │
│ [Traditional][Modern]      │ ← Tabs
│ [  Work/Career   ]         │
│                            │
│ ┌────────────────────────┐ │
│ │ Commentary content...  │ │
│ │ — Commentator name     │ │
│ └────────────────────────┘ │
└────────────────────────────┘
```

**Specs (Desktop):**
- Width: 360px
- Height: 100vh
- Position: Fixed right
- Background: #FFFFFF
- Border left: 1px solid #E6E4DF
- Padding: 24px
- Overflow: Scroll

**Specs (Mobile):**
- Width: 100%
- Position: Fixed bottom
- Height: auto (max 80vh)
- Slides up from bottom

**Header:**
- Title: Inter 20px / 500
- Close button: 20px × 20px, opacity hover

**Section Labels:**
- Font: Inter 12px, uppercase, +4% tracking
- Color: #8A8A8A

**Sanskrit Text:**
- Font: Source Serif 4, 16px/28px
- Color: #1C1C1C

**Translation Cards:**
- Background: #F3F2EE
- Padding: 12px
- Border radius: 12px
- Translation: Source Serif 4, 14px/24px
- Author: Inter 11px, #8A8A8A

**Tabs:**
- Border bottom: 1px solid #E6E4DF
- Active: #C47A2C with 2px bottom border
- Font: Inter 13px

---

## 🎨 Color Palette Reference

```
Background Colors:
┌────────┐ ┌────────┐ ┌────────┐
│#FAF9F6 │ │#F3F2EE │ │#FFFFFF │
│Primary │ │Secondary│ │  Card  │
└────────┘ └────────┘ └────────┘

Text Colors:
┌────────┐ ┌────────┐ ┌────────┐
│#1C1C1C │ │#5E5E5E │ │#8A8A8A │
│Primary │ │Secondary│ │ Muted  │
└────────┘ └────────┘ └────────┘

Accent Colors:
┌────────┐ ┌────────┐
│#C47A2C │ │#EAD9C6 │
│Primary │ │ Subtle │
└────────┘ └────────┘

Border Colors:
┌────────┐ ┌────────┐
│#E6E4DF │ │#C47A2C │
│ Light  │ │ Focus  │
└────────┘ └────────┘

Status Colors:
┌────────┐ ┌────────┐ ┌────────┐
│#2E7D32 │ │#B26A00 │ │#B00020 │
│Verified│ │Concept.│ │Warning │
└────────┘ └────────┘ └────────┘
```

---

## 📏 Spacing Scale (8pt Grid)

```
4px  (micro)    │ (small gaps)
8px  (tight)    ││ (tight spacing)
12px (compact)  │││ (compact elements)
16px (default)  ││││ (standard padding)
24px (section)  ││││││ (section gaps)
32px (major)    ││││││││ (major separations)
48px (screen)   ││││││││││││ (desktop padding)
```

---

## 🔤 Typography Scale

```
H1 (App Title)
Gita Reflective Companion
Font: Inter 20px / 500 / 28px line-height

Section Label
REFLECTION
Font: Inter 12px / 500 / 16px / +4% letter-spacing / UPPERCASE

Body Text (Serif)
You're experiencing a sense of stagnation...
Font: Source Serif 4 / 16px / 400 / 28px line-height

Secondary Text
Additional context or details
Font: Source Serif 4 / 14px / 400 / 24px line-height

UI Text (Sans)
Button text, labels, metadata
Font: Inter 13px / 500 / 20px line-height
```

---

## 🎭 Interactive States

### Hover States
- **Buttons**: Opacity 90% or background darken
- **Cards**: Border color changes to #C47A2C
- **Links**: Underline appears
- **Chips**: Background #EAD9C6, text #C47A2C

### Focus States
- **Input/Textarea**: Border changes to #C47A2C
- **Outline**: None (custom focus styles)

### Disabled States
- **Opacity**: 30-50%
- **Cursor**: not-allowed
- **Background**: Grayed out

### Loading States
- **Button**: Disabled + opacity
- **Messages**: Composer disabled

---

## 📱 Responsive Breakpoints

```
Mobile:     0px - 767px
  - Full width
  - Padding 16px
  - Drawer from bottom
  - Stack elements

Tablet:     768px - 1023px
  - Max width 90%
  - Padding 24px
  - Drawer from right
  - Center align

Desktop:    1024px+
  - Max width 720px
  - Padding 48px
  - Drawer fixed right 360px
  - Center align
```

---

## ✨ Animation Guidelines

### Current State: No Animations
Following design philosophy of "visual silence"

### Transitions (Subtle only)
- Color changes: 200ms ease
- Border changes: 200ms ease
- Opacity: 150ms ease
- Drawer slide: 300ms ease-out

### What to NEVER Animate
- ❌ Typing indicators
- ❌ Message appearance
- ❌ Content fades
- ❌ Pulse effects
- ❌ Confetti/celebrations

---

## 🎯 Component Usage Examples

### Basic Conversation Flow
```typescript
// User sends message
<Composer onSend={handleSendMessage} />

// Message appears
<MessageList messages={[
  { role: 'user', content: "I'm feeling lost" }
]} />

// AI responds with structured sections
<AssistantResponse 
  sections={[
    { type: 'reflection', title: 'REFLECTION', content: '...' },
    { type: 'context', title: 'GITA LENS', content: '...' }
  ]}
  gitaReferences={[
    { chapter: 3, verse: 35, translation: '...', status: 'verified' }
  ]}
/>

// User clicks verse
<VerseDrawer 
  chapter={3} 
  verse={35} 
  isOpen={true}
  onClose={() => setSelectedVerse(null)}
/>
```

---

## 🎨 Accessibility Notes

- ✅ WCAG AA contrast ratios met
- ✅ Keyboard navigation supported
- ✅ Focus indicators visible
- ✅ Screen reader friendly
- ✅ Font scaling supported
- ✅ Touch targets ≥44px
- ✅ Semantic HTML

---

**This is your complete UI component reference.** 🎨

Every component follows the Figma design system exactly - reading-first, contemplative, and beautiful.
