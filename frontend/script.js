const API_URL =
  window.__PR_API_URL__ ||
  (window.location.protocol === "file:"
    ? "http://localhost:3000/generate-pr-description"
    : `${window.location.origin}/generate-pr-description`);

const diffInput = document.getElementById("diffInput");
const contextInput = document.getElementById("contextInput");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const outputText = document.getElementById("outputText");
const statusText = document.getElementById("statusText");

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.classList.toggle("error", isError);
}

async function generateDescription() {
  const diff = diffInput.value.trim();
  const context = contextInput.value.trim();

  if (!diff) {
    setStatus("Please paste a git diff before generating.", true);
    diffInput.focus();
    return;
  }

  generateBtn.disabled = true;
  setStatus("Generating PR description...");
  outputText.textContent = "Working on it...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ diff, context }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed");
    }

    outputText.textContent = data.description || "No output returned.";
    setStatus("PR description generated successfully.");
  } catch (error) {
    outputText.textContent = "Unable to generate description right now.";
    setStatus(`Error: ${error.message}`, true);
  } finally {
    generateBtn.disabled = false;
  }
}

function clearAll() {
  diffInput.value = "";
  contextInput.value = "";
  outputText.textContent = "Your generated PR description appears here.";
  setStatus("");
  diffInput.focus();
}

async function copyOutput() {
  const text = outputText.textContent.trim();
  if (!text || text === "Your generated PR description appears here.") {
    setStatus("Generate content before copying.", true);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    setStatus("Copied to clipboard.");
  } catch (error) {
    setStatus("Clipboard copy failed. Please copy manually.", true);
  }
}

generateBtn.addEventListener("click", generateDescription);
clearBtn.addEventListener("click", clearAll);
copyBtn.addEventListener("click", copyOutput);
