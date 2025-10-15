import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs/promises';
import { createTravelChain } from './langchain/chains.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Weekend Travel Planner API Running!' });
});

// Get all destinations
app.get('/api/destinations', async (req, res) => {
  try {
    const data = await fs.readFile(join(__dirname, 'data', 'destinations.json'), 'utf-8');
    res.json({ success: true, destinations: JSON.parse(data) });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, formData } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, error: 'Message required' });
    }

    console.log('Chat request:', { message, formData });

    const chain = await createTravelChain();
    let input = message;
    
    if (formData) {
      input = `User preferences:
- From: ${formData.from || 'Not specified'}
- Vibe: ${formData.vibe || 'Not specified'}
- Budget: ₹${formData.budget || 'Not specified'}
- Date: ${formData.date || 'Not specified'}

Query: ${message}`;
    }

    const response = await chain.invoke({ input });
    res.json({ success: true, response: response.text || response });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`📍 Health: http://localhost:${PORT}/api/health`);
});
