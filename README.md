# Gita Reflective Companion

A contemplative guide inspired by the wisdom of the Bhagavad Gita. This application provides thoughtful, therapeutic guidance rooted in timeless wisdom while maintaining a modern, minimal interface.

## Features

- **Gita-Inspired Guidance**: Receive thoughtful reflections and practical guidance inspired by the Bhagavad Gita
- **Verse References**: All guidance is grounded in specific verses from the Gita with verified references
- **Depth Control**: Choose between short, normal, or deep responses based on your needs
- **Verse Explorer**: Click on any referenced verse to see the full Sanskrit text, translations, and commentaries
- **Contemplative Design**: A reading-first interface designed for reflection, not distraction

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **AI**: Anthropic Claude (Haiku 4.5) via LangChain
- **API**: RapidAPI Bhagavad Gita v2

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file with:
```
ANTHROPIC_API_KEY=your_anthropic_key
RAPIDAPI_KEY=your_rapidapi_key
RAPIDAPI_HOST=bhagavad-gita3.p.rapidapi.com
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Design Philosophy

This application follows a strict design system focused on:

- **Reading-first**: Calm, literary, contemplative interface
- **Visual silence**: Minimal decoration, hierarchy through spacing
- **Typography**: Serif for reflective content, sans-serif for UI
- **No animations**: Static, peaceful experience
- **Accessibility**: WCAG AA compliant

## Usage

1. Share what's on your mind in the composer
2. Receive structured guidance with:
   - **Reflection**: Understanding of your situation
   - **Gita Lens**: How ancient wisdom applies
   - **Guidance**: Practical steps forward
   - **Contemplation**: Questions for deeper reflection
3. Explore referenced verses for deeper context
4. Adjust response depth based on your needs

## License

MIT
