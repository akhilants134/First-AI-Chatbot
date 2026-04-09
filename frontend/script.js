// Conversation history (full context)
const messages = [];
const CHAT_API_URL = window.__CHAT_API_URL__ || "http://localhost:3000/chat";

const chatDisplay = document.getElementById("chatDisplay");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

/**
 * Render a message bubble in the chat display
 */
function renderMessage(role, content) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("message", role);
  messageDiv.textContent = content;
  chatDisplay.appendChild(messageDiv);

  // Auto-scroll to bottom
  chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

/**
 * Handle sending the message
 */
async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  // 1. Add user message to state
  messages.push({ role: "user", content: text });

  // 2. Render user bubble
  renderMessage("user", text);

  // 3. Clear input
  messageInput.value = "";

  sendBtn.disabled = true;

  try {
    const response = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ messages }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to get a reply");
    }

    const reply = data.reply || "No reply returned.";
    messages.push({ role: "assistant", content: reply });
    renderMessage("assistant", reply);
  } catch (error) {
    renderMessage("assistant", `Error: ${error.message}`);
  } finally {
    sendBtn.disabled = false;
    messageInput.focus();
  }
}

// Event Listeners
sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
