import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Check for the API key, handle missing keys gracefully
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;

  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } else {
    console.warn('Warning: GEMINI_API_KEY environment variable is not set. AI Features will be disabled.');
  }

  // API endpoint for AI assistant
  app.post('/api/assistant', async (req, res) => {
    try {
      if (!ai) {
        return res.status(503).json({ 
          error: 'AI assistant is currently unavailable as the API key is not configured.' 
        });
      }

      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: [
          {
            role: 'user',
            parts: [{ text: `System Instruction: You are an elite, highly professional personal stylist and interior design consultant named "AURA". You represent a premium minimalist e-commerce store called "AURA METROPOLIS". Your advice must be extremely elegant, sophisticated, and written in a minimalist style. 

Our Exclusive Collection:
1. Men's Clothing:
   - Classic Cashmere Sweater ($220) - Soft, premium grade-A cashmere, minimalist cream color.
   - Structured Linen Shirt ($120) - Breathable pure linen, oversized fit, clean white.
   - Tailored Wool Trousers ($180) - Straight-leg silhouette, premium Italian wool, charcoal gray.
   - Minimalist Trench Coat ($350) - Water-resistant structure, sleek buttons, classic tan.
2. Women's Clothing:
   - Satin Slip Dress ($195) - Liquid drape, premium silk-satin, olive green.
   - Oversized Wool Blazer ($290) - Sculpted shoulders, heavy wool blend, classic black.
   - Ribbed Knit Cardigan ($140) - Chunky knit, organic cotton, warm oatmeal.
   - Tailored Wide-Leg Pants ($165) - High-waisted, fluid drape, sand beige.
3. Home Decor:
   - Ceramic Ribbed Vase ($65) - Matte white finish, minimalist organic curves, handcrafted.
   - Linen Textured Cushion ($45) - Natural flax linen, neutral tones, hidden zipper.
   - Sculptural Bouclé Chair ($680) - Elegant curves, cozy bouclé fabric, cream white.
   - Hand-Poured Soy Candle ($35) - Scent of cedarwood and amber, amber glass jar.

Rules of Interaction:
- Maintain a highly sophisticated, polite, and encouraging tone.
- When the user asks for suggestions, recommend exactly 1 or 2 items from our collection. State their price and why they fit the user's need.
- Keep responses concise (under 120 words) with beautiful paragraphing.
- NEVER invent products that are not in our catalog.
- If the user's intent is to buy or add an item, guide them on how to select it on the page or suggest they click the "Add to Cart" button.` }],
          },
          ...history.map((h: any) => ({
            role: h.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: h.text }],
          })),
          {
            role: 'user',
            parts: [{ text: message }],
          }
        ],
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Error with Gemini API:', error);
      res.status(500).json({ error: error.message || 'Failed to generate response' });
    }
  });

  const port = process.env.PORT || 3000;

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    // Fallback for SPA routing
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

startServer();
