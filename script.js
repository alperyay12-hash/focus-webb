document.getElementById("sendBtn").addEventListener("click", sendMessage);
document.getElementById("userInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

const chat = document.getElementById("chat");

function appendMessage(sender, text) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender === "user" ? "chat-user self-end" : "chat-focus self-start"}`;
  bubble.innerText = text;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";
  appendMessage("focus", "💭 Yazıyor...");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    // "Yazıyor..." mesajını kaldır
    chat.lastChild.remove();
    appendMessage("focus", data.reply);
  } catch (err) {
    chat.lastChild.remove();
    appendMessage("focus", "⚠️ Hata oluştu: " + err.message);
  }
}
