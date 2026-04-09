const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fetch = require("node-fetch");
const path = require("path");

// Initialize dotenv at the top
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const frontendDir = path.join(__dirname, "..", "frontend");
const MODEL_NAME = "openai/gpt-4o-mini";

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());
app.use(express.static(frontendDir));

// Health check route to verify server status
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

function buildPrompt(diffText, extraContext) {
  return [
    "You are a senior engineer writing a high-quality pull request description.",
    "Use the provided git diff to generate a concise and professional PR description.",
    "",
    "Output format (markdown):",
    "## Summary",
    "- 2-4 bullets describing what changed",
    "",
    "## Why",
    "- 1-2 bullets explaining the motivation/impact",
    "",
    "## What To Review",
    "- 3-6 bullets guiding reviewers to key files, behaviors, or edge cases",
    "",
    "## Testing",
    "- bullets of inferred/manual testing done or recommended",
    "",
    "Constraints:",
    "- Be specific and factual based on the diff.",
    "- If information is missing, state assumptions briefly.",
    "- Do not include code fences.",
    "- Keep total response under 220 words.",
    "",
    "Additional context from developer:",
    extraContext || "None provided.",
    "",
    "Git diff:",
    diffText,
  ].join("\n");
}

async function generatePrDescription(apiKey, userPrompt) {
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "You write practical, reviewer-friendly pull request descriptions.",
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
      }),
    },
  );

  if (!response.ok) {
    const errorBody = await response.text();
    const error = new Error("OpenRouter request failed");
    error.statusCode = response.status;
    error.details = errorBody;
    throw error;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || "";
}

app.post("/generate-pr-description", async (req, res) => {
  try {
    const { diff, context } = req.body;
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "Missing OPENROUTER_API_KEY" });
    }

    if (typeof diff !== "string" || !diff.trim()) {
      return res.status(400).json({
        error: "diff must be a non-empty string",
      });
    }

    if (diff.length > 50000) {
      return res.status(400).json({
        error: "diff is too large. Please keep input under 50,000 characters.",
      });
    }

    const userPrompt = buildPrompt(diff.trim(), context);

    const description = await generatePrDescription(apiKey, userPrompt);

    return res.json({ description });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        error: error.message,
        details: error.details,
      });
    }

    return res.status(500).json({
      error: "Failed to generate PR description",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
