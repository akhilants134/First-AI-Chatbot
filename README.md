# AI Chatbot

## What I Built

A minimal AI chatbot with a Node.js Express backend and a vanilla JS frontend. The frontend stores full conversation history, sends it to the backend, and displays the model response in the chat window.

## API and Model

**API:** OpenRouter  
**Model:** openai/gpt-4o-mini

## Why Backend Only

The API call is made from the backend so the secret key stays in `.env` and never ships to the browser. If the key were placed in frontend JavaScript, anyone could open DevTools or inspect the network requests and copy it for unauthorized API usage.

## Fallback Provider

If OpenRouter runs out of credits, I would switch to Google Gemini API from Google AI Studio. The two code changes would be updating the base URL to `https://generativelanguage.googleapis.com/v1beta/openai/` and changing the model name to a Gemini model such as `gemini-1.5-flash`.

## Live Deployment

**Frontend:** Add your deployed frontend URL here  
**Backend:** Add your deployed backend URL here

## Local Setup

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Start the backend:

```bash
npm start
```

3. Open `frontend/index.html` in a browser or use Live Server.

## Notes

- The backend reads `OPENROUTER_API_KEY` from `backend/.env`.
- The frontend sends the full `messages` array on every request so the assistant can answer with context.
- `backend/.env.example` keeps placeholder values for both OpenRouter and Gemini.

## What to Submit

1. GitHub PR link
2. Google Drive video link
