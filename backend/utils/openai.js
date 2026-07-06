
const OpenAI = require("openai");

let openai = null;
const geminiKey = process.env.GEMINI_API_KEY || process.env.gemini_api_key || process.env.GEMINI_API || process.env.gemini_api || process.env.gemini || process.env.GEMINI;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
} else if (geminiKey) {
  console.log("✅ GEMINI_API_KEY detected. AI Explainer will use Google Gemini API.");
} else {
  console.log("⚠️ No API Key defined. AI Explainer will fallback to offline heuristics engine.");
}

module.exports = openai;