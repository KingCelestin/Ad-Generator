# Ad Generator 🎯

AI-powered ad copy generator for businesses using Claude AI.

## Features

- **Password Protected**: Access with password `admaster2024`
- **Multiple Ad Formats**: Generate Short, Long, and CTA-focused ad variations
- **Smart Targeting**: Customize by business type, audience, platform, and tone
- **Dark Theme**: Modern, responsive UI optimized for all devices
- **Copy to Clipboard**: Easy copy functionality with iOS fallback support

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your Anthropic API key:
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Deployment

Deploy to Vercel:
1. Push to GitHub
2. Connect repository to Vercel
3. Add `VITE_ANTHROPIC_API_KEY` environment variable in Vercel settings
4. Deploy

## Tech Stack

- React 18
- Vite
- Anthropic Claude API
- Pure CSS (no external UI libraries)
