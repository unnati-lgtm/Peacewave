import React, { useState, useEffect, useRef } from "react";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const getAIReply = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      return "🌿 Hello! How are you feeling today?";
    } else if (msg.includes("anxious") || msg.includes("nervous")) {
      return "🌿 Take a deep breath. You're not alone. Everything will be okay.";
    } else if (msg.includes("sad") || msg.includes("depressed")) {
      return "🌿 I’m here with you. It’s okay to feel sad sometimes. You are supported.";
    } else if (msg.includes("stress") || msg.includes("tired")) {
      return "🌿 Remember to pause, relax, and take care of yourself. Small steps help!";
    } else {
      return `🌿 PeaceWave says: I hear you! You said: "${userMessage}"`;
    }
  };

  const sendMessage = () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const botReply = getAIReply(userMessage);
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", padding: "20px" }}>
      <h2>🌿 PeaceWave AI Chatbot</h2>

      {/* Chat messages */}
      <div
        style={{
          minHeight: "300px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px",
          marginBottom: "10px",
          overflowY: "auto",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === "user" ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "12px",
                backgroundColor: msg.sender === "user" ? "#4caf50" : "#e0e0e0",
                color: msg.sender === "user" ? "white" : "black",
                maxWidth: "80%",
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
        {loading && (
          <p style={{ color: "#888", margin: "5px 0" }}>🌿 Bot is typing...</p>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input + button */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "6px",
            resize: "none",
          }}
          rows={2}
          disabled={loading}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || loading}
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            backgroundColor: loading ? "#9e9e9e" : "#4caf50",
            color: "white",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>

      {/* ChatGPT Link */}
      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Talk to more with{" "}
        <a
          href="https://chat.openai.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#10a37f", fontWeight: "bold" }}
        >
          PeaceWave AI & ChatGPT
        </a>
      </p>
    </div>
  );
}
