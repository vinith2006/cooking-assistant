# AI Cooking Chatbot

A full-stack example of a real-time cooking assistant powered by Google’s Gemini API. The backend is a Node.js + Express API (`server.js`) and the frontend is a lightweight HTML/CSS/JS page (`public/index.html`).

## Features

- Friendly chef persona that remembers to share recipes, ingredient lists, step-by-step instructions, and dietary swaps.
- Answers “What can I cook with these ingredients?” questions.
- Simplifies instructions for beginners and highlights timers, prep, and cook time.
- Offers gluten-free, vegan, keto, and dairy-free substitutions.
- Meal-prep mode covering 3-day and 5-day plans.
- Quick kitchen tips: storage, seasoning, temperature safety.

## Prerequisites

- Node.js 18+
- A Google Generative Language (Gemini) API key.

## Setup

```bash
git clone <this-repo>
cd ai-cooking-chatbot
npm install
```

Populate `.env`:

```
GOOGLE_API_KEY=AIza...
PORT=3000
```

## Run

```bash
# Development with auto-reload
npm run dev

# or production mode
npm start
```

Visit `http://localhost:3000` and start chatting with Chef Lumi.

## Example Prompts

- “What can I cook with chickpeas, spinach, and feta?”
- “Give me a vegan meal-prep plan for 3 days with prep times.”
- “I have chicken thighs and need a keto dinner with dairy-free options.”
- “Teach me beginner-friendly ramen with timers and storage tips.”
- “I’m meal-prepping for 5 days. Include breakfast, lunch, dinner.”

## Project Structure

```
.
├── package.json
├── server.js          # Express API with /chat endpoint powered by Gemini
└── public/
    └── index.html     # Frontend UI for the chatbot
```

Feel free to expand this starter with authentication, persistent chat history, or a richer UI. Happy cooking!

