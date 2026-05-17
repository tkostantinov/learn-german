# 🇩🇪 Deutsch mit Fritz — German Tutor App

An AI-powered German tutor with Fritz, your animated lederhosen-wearing companion. Built with React + Vite, powered by Google Gemini (free tier).

## Features
- 📰 Daily news conversation in German
- 📖 Vocabulary drills (A2→B2)
- 📐 Grammar exercises
- ✏️ Text correction
- 🎯 Quiz mode
- Animated Fritz character with moods

## Deploy to Vercel (free, recommended — 2 minutes)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create german-tutor --public --push
   ```

2. **Deploy on Vercel**
   - Go to https://vercel.com and sign in with GitHub
   - Click "Add New Project" → import your repo
   - In "Environment Variables", add:
     - Name: `VITE_GEMINI_API_KEY`
     - Value: your Gemini API key (get one free at https://aistudio.google.com)
   - Click Deploy → done! You get a free URL like `german-tutor.vercel.app`

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env
# Edit .env and add your Gemini API key

# 3. Run dev server
npm run dev
```

## Get a free Gemini API key
1. Go to https://aistudio.google.com
2. Sign in with Google (no credit card needed)
3. Click "Get API key" → Create API key
4. Copy and paste into Vercel environment variables

## Tech stack
- React 18 + Vite
- Google Gemini 2.0 Flash API (free tier: 1500 req/day)
- Pure CSS animations (no external UI libraries)
