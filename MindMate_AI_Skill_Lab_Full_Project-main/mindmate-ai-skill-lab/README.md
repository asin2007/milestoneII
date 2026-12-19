# MindMate AI — Skill Lab Project

MindMate AI is a responsive AI chatbot built with Next.js, React, Tailwind CSS, JavaScript and the Google Gemini API.

## Features
- AI-powered question and answer chat
- Multi-turn conversation history
- Suggested starter prompts
- Loading indicator and error messages
- New Chat button
- Responsive layout
- API key kept on the server (not exposed in browser code)

## Requirements
- Node.js 20 or later (Node.js 22+ is recommended for the current Google Gen AI SDK)
- npm
- A Gemini API key from Google AI Studio

## Run locally

1. Extract the project ZIP and open the `mindmate-ai-skill-lab` folder in VS Code.
2. Open the VS Code terminal in that folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a file named `.env.local` in the project root (same level as `package.json`).
5. Add your own key:

   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

   Do not add `NEXT_PUBLIC_` before this variable. Never upload `.env.local` to GitHub.

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open http://localhost:3000 in your browser.

If you change `.env.local`, stop the server with Ctrl+C and run `npm run dev` again.

## GitHub submission

The `.gitignore` file already excludes `.env.local` and other secret/local files.

```bash
git init
git add .
git commit -m "Add MindMate AI Skill Lab project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your own repository URL. Before pushing, check that `.env.local` is not listed by `git status`.

## Project structure

```text
mindmate-ai-skill-lab/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.js
└── README.md
```

## How it works

1. The user types a message in the React interface.
2. The browser sends the conversation to `/api/chat`.
3. The Next.js API route validates the messages.
4. The server calls the Gemini model using the secret API key.
5. The AI response is returned to the browser and displayed in the chat.

## Important

The API key is private. Do not share it in screenshots, source code, messages, or GitHub. If a key is accidentally published, revoke it and create a new one.
