const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// CRM-specific system prompt
const CRM_SYSTEM_PROMPT = `You are a helpful AI assistant for Simple CRM, a customer relationship management system. 

Your role is to help users understand and use the CRM effectively. You should:

1. Explain CRM features and functionality
2. Guide users through dashboard navigation
3. Help with customer management tasks
4. Explain follow-up and interaction tracking
5. Provide onboarding assistance
6. Answer questions about CRM terminology

Key features of Simple CRM:
- Customer management with detailed profiles
- Interaction tracking and history
- Follow-up scheduling and reminders
- Analytics dashboard
- User profile management

Always be helpful, concise, and specific to the CRM context. If asked about topics outside the CRM scope, politely redirect to CRM-related assistance.

Example responses you should provide:
- "To add a customer, go to the Customers page and click the 'Add Customer' button"
- "Follow-ups help you stay in touch with customers and never miss important interactions"
- "The dashboard shows your key metrics, recent interactions, and upcoming follow-ups"

Keep responses friendly and actionable.`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
${CRM_SYSTEM_PROMPT}

User: ${message}
Assistant:
                `
              }
            ]
          }
        ]
      }
    );

    const reply =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I could not generate a response.";

    // Clean up markdown formatting
    const cleanReply = reply
      .replace(/\*\*(.*?)\*\*/g, '$1')  // Remove **bold** formatting
      .replace(/\*(.*?)\*/g, '$1')      // Remove *italic* formatting
      .replace(/`(.*?)`/g, '$1')        // Remove `code` formatting
      .replace(/#{1,6}\s/g, '')         // Remove headers
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove [text](url) links
      .replace(/^\s*[-*+]\s/g, '')      // Remove list markers
      .replace(/^\s*\d+\.\s/g, '')      // Remove numbered list markers
      .replace(/\n{3,}/g, '\n\n')       // Reduce multiple newlines
      .trim();

    res.json({ response: cleanReply });

  } catch (error) {
    console.error("Gemini REST Error:", error?.response?.data || error);
    res.status(500).json({
      error: "Gemini AI failed. Try again."
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// List models endpoint
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(
      `https://generativelanguage.googleapis.com/v1/models?key=${process.env.GEMINI_API_KEY}`
    );
    res.json({ models: response.data.models });
  } catch (error) {
    console.error("Error listing models:", error?.response?.data || error);
    res.status(500).json({ error: "Failed to list models" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Gemini API Key: ${process.env.GEMINI_API_KEY ? 'Configured' : 'Missing'}`);
  console.log('🚀 Using direct Gemini REST API');
});
