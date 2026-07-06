const axios = require("c:/Users/91738/Desktop/Ai-code-explainer/backend/node_modules/axios");
const dotenv = require("c:/Users/91738/Desktop/Ai-code-explainer/backend/node_modules/dotenv");
dotenv.config();

console.log("Direct Gemini Key Test with gemini-flash-lite-latest...");
console.log("Loaded Key:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(0, 15) + "..." : "undefined");

async function run() {
  const geminiKey = process.env.GEMINI_API_KEY || process.env.gemini_api_key;
  
  // Test gemini-flash-lite-latest
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${geminiKey}`;
  
  try {
    const res = await axios.post(url, {
      contents: [
        {
          role: "user",
          parts: [{ text: "Hello, reply with 'Success' if you can read this." }]
        }
      ]
    });
    console.log("✅ Success with gemini-flash-lite-latest!");
    console.log("Response:", JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.error("❌ Failed!");
    if (err.response) {
      console.error("Status:", err.response.status);
      console.error("Data:", JSON.stringify(err.response.data, null, 2));
    } else {
      console.error("Message:", err.message);
    }
  }
}

run();
