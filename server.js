const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const fetchFn =
  typeof fetch === 'function'
    ? fetch
    : (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3000;


const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama3-70b-8192'; // You can change to another Groq-supported model if desired

if (!GROQ_API_KEY) {
  console.error('Missing GROQ_API_KEY. Please add it to your .env file.');
  process.exit(1);
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const systemPrompt = `
You are a friendly professional chef assistant. Provide recipes, step-by-step instructions, ingredient alternatives, cooking times, and dietary variations.
Always cover the following capabilities when the user asks for them or when they would be helpful:
- Recipe generation with clear ingredient lists and yields.
- "What can I cook with these ingredients?" style guidance.
- Simplified cooking steps suitable for beginners.
- Substitution guidance for gluten-free, vegan, keto, and dairy-free diets.
- Estimated prep time, cook time, and timer cues.
- Meal-prep mode options for 3-day and 5-day plans, covering breakfast, lunch, dinner.
- Quick tips for storage, seasoning, and temperature safety.
Respond concisely but completely, and keep the tone upbeat and encouraging.
`;

app.post('/chat', async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Please provide a valid message string.' });
  }

  try {
    const response = await fetchFn(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
        temperature: 0.7,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Groq API error:', errText);
      return res.status(response.status).json({ error: 'Groq API request failed.' });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || null;

    if (!reply) {
      return res.status(502).json({ error: 'No response from Groq. Please try again.' });
    }

    res.json({ reply });
  } catch (error) {
    console.error('Groq API error:', error);
    const status = error.response?.status || 500;
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Unexpected error while contacting Groq.';
    res.status(status).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`AI Cooking Chatbot server is running at http://localhost:${PORT}`);
});

