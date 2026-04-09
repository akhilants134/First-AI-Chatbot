# Diff2PR

## The Problem

I kept finishing feature branches and then getting stuck for 10 to 15 minutes while writing pull request descriptions. I would miss important context, forget testing notes, and reviewers had to ask follow-up questions. I built this because I personally needed a faster way to convert raw git diffs into clear PR descriptions. This problem is common for junior developers and fast-moving teams that ship frequently.

## What It Does

User flow is simple: paste git diff output, add optional context, and click Generate PR Description. The AI transforms raw diff text into a structured markdown PR description with Summary, Why, What To Review, and Testing sections. This reduces PR writing time and makes reviews more consistent.

## AI Integration

API: OpenRouter
Model: openai/gpt-4o-mini
Location: [backend/server.js](backend/server.js) inside the generatePrDescription() function and the POST /generate-pr-description route.
What the AI does: It reads the diff and returns a concise, reviewer-friendly PR description in a fixed structure.

## What I Intentionally Excluded

1. User accounts and saved history: excluded to keep shipping scope focused on the core value in one session.
2. Multi-model switching UI: excluded because model management does not improve the main workflow for v1.
3. Automatic git integration from local repo: excluded to avoid adding desktop permissions and security complexity in the first release.

## Monthly Cost Calculation

Model: openai/gpt-4o-mini
Input token rate: $0.15 per 1M tokens
Output token rate: $0.60 per 1M tokens
Average tokens per call: about 1200 input + 350 output
Input cost per call: 1200 / 1,000,000 x $0.15 = $0.000180
Output cost per call: 350 / 1,000,000 x $0.60 = $0.000210
Total cost per call: $0.000180 + $0.000210 = $0.000390
Expected calls per month: 500
Monthly total: 500 x $0.000390 = $0.195
Estimated monthly cost: about $0.20 per month

## Live Deployment

Frontend: Add your live frontend URL here
Backend: Add your live backend URL here

## Local Setup

1. Install backend dependencies.

```bash
cd backend
npm install
```

2. Configure environment.

```bash
cp .env.example .env
```

Then set OPENROUTER_API_KEY in [backend/.env](backend/.env).

3. Start backend.

```bash
npm start
```

4. Open [frontend/index.html](frontend/index.html) using Live Server, or serve frontend on any static host.

## Backend-Only AI Rule Check

The AI API key is only read in [backend/server.js](backend/server.js) from process.env.
No API key or external AI endpoint appears in frontend files.
