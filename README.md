# PostCraft AI — Social Media Post Generator

A professional AI-powered social media content creation tool built with React and Claude API.

## Features

- **5 Platforms**: Instagram, LinkedIn, Twitter/X, Facebook, TikTok
- **6 Tones**: Professional, Casual & Fun, Motivational, Educational, Promotional, Storytelling
- **6 Languages**: English, Urdu, Hindi, Arabic, Spanish, French
- **Post Length Control**: Short / Medium / Long
- **Toggle Emojis & Hashtags**
- **Multiple Variations**: Generate different versions of the same post
- **Post History**: Search, filter, copy and delete past posts
- **Character Count**: Real-time limit tracking per platform
- **Copy to Clipboard**: One-click copy for post + hashtags

## Tech Stack

- **React 18** — Frontend framework
- **Claude API** (claude-sonnet-4) — AI content generation
- **CSS Modules** — Styling (no external UI library)
- **Custom Hooks** — useGeneratePost for API logic

## Project Structure

```
src/
├── components/
│   ├── Header.js           # Navigation
│   ├── PlatformSelector.js # Platform buttons
│   ├── ToneSelector.js     # Tone chips
│   ├── OptionsPanel.js     # Language, length, toggles
│   └── ResultCard.js       # Generated post display
├── pages/
│   ├── Generator.js        # Main generation page
│   └── History.js          # Post history page
├── hooks/
│   └── useGeneratePost.js  # Claude API hook
├── App.js
└── index.js
```

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## How It Works

1. User selects platform, tone, language and options
2. User writes a topic
3. App calls Claude API with platform-specific system prompt
4. Claude returns structured JSON (post + hashtags)
5. Result is displayed with character count, copy buttons
6. All generated posts saved in History tab

## Built By

Marsellah Seimoon — AI Content Creator & Full-Stack Developer
Portfolio: https://marsellah-seimoon-portfolio.vercel.app
