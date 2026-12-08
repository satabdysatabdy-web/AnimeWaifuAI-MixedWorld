

import express from "express";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5
});

app.get("/", (req, res) => {
  res.send("AnimeWaifu AI Server is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "AnimeWaifu AI",
    imageConfigured: Boolean(process.env.OPENAI_API_KEY)
  });
});

app.post("/api/generate", limiter, async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "OPENAI_API_KEY is missing."
      });
    }

    const { character, outfit, setting } = req.body || {};

    if (!character) {
      return res.status(400).json({
        error: "Character description is required."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const prompt = `
      Create an original, fictional anime character.
      The character must be an adult aged 25 or older.
      Fully clothed, non-explicit character design.
      Character: ${String(character).slice(0, 200)}
      Outfit: ${String(outfit || "fantasy adventure outfit").slice(0, 150)}
      Setting: ${String(setting || "magical mixed world").slice(0, 150)}
    `;

    const result = await client.images.generate({
      model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1",
      prompt,
      size: "1024x1024"
    });

    const image = result.data?.[0]?.b64_json;

    if (!image) {
      throw new Error("No image returned.");
    }

    res.json({
      image: `data:image/png;base64,${image}`
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      error: "Image generation failed. Check API key and billing."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AnimeWaifu AI running on ${PORT}`);
});
