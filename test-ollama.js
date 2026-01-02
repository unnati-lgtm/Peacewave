import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

async function testOllama() {
  try {
    const res = await axios.post(
      "https://api.ollama.com/v1/generate",
      {
        model: "llama2", // replace with your exact Ollama model name
        prompt: "You are PeaceWave AI. Say a calm, supportive message to the user.",
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OLLAMA_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Ollama response:", res.data);
  } catch (err) {
    console.error("❌ Ollama ERROR:", err.response?.data || err.message);
  }
}

testOllama();
