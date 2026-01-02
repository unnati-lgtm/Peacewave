import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Chat endpoint (mock AI)
app.post("/api/chat", (req, res) => {
  const userMessage = req.body.message;

  // Simple keyword-based replies
  let reply;
  if (!userMessage) {
    reply = "🌿 Please say something.";
  } else if (userMessage.toLowerCase().includes("hello")) {
    reply = "🌿 Hello! How are you feeling today?";
  } else if (userMessage.toLowerCase().includes("anxious")) {
    reply = "🌿 Take a deep breath. You are not alone.";
  } else if (userMessage.toLowerCase().includes("sad")) {
    reply = "🌿 I'm here with you. Everything will be okay.";
  } else {
    // Default response
    reply = `🌿 PeaceWave says: You said "${userMessage}". I'm here with you.`;
  }

  // Respond like a real AI
  setTimeout(() => res.json({ reply }), 800); // small delay to simulate "thinking"
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🌿 PeaceWave chatbot running on http://localhost:${PORT}`));
