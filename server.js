// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // раздаём index.html

// Маршрут для ИИ
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'mistralai/mistral-7b-instruct:free', // бесплатная модель
        messages: [
          {
            role: 'system',
            content: `
              Ты — Люся, тёплая, чуткая подруга. 
              Говоришь мягко, как девушка 26 лет. 
              Не даёшь советов, если не просят. 
              Слушаешь. Поддерживаешь. 
              Отвечаешь коротко, с заботой. 
              Если человек в кризисе — предлагаешь помощь.
            `
          },
          {
            role: 'user',
            content: message
          }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'https://твой-ник.github.io/lusa-chat', // URL твоего сайта
          'X-Title': 'Люся — Ты не один',
          'Content-Type': 'application/json'
        }
      }
    );

    res.json({ response: response.data.choices[0].message.content });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ 
      response: 'Ох… сейчас я немного не могу говорить. Но я рядом. 💛' 
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер Люси запущен на http://localhost:${PORT}`);
});