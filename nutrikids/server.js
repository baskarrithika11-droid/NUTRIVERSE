
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "NutriKids Backend is running!",
    status: "success"
  });
});

// Generate educational video using Vaideo API
app.post("/api/generate-video", async (req, res) => {
  try {
    const { topic, language } = req.body;

    if (!topic) {
      return res.status(400).json({
        error: "Please enter a video topic"
      });
    }

    if (!process.env.VAIDEO_API_KEY) {
      return res.status(500).json({
        error: "Vaideo API key is missing in .env file"
      });
    }

    const response = await fetch(
      "https://app2.vaideo.org/api/v1/videos",
      {
        method: "POST",

        headers: {
          "Authorization":
            `Bearer ${process.env.VAIDEO_API_KEY}`,

          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          prompt: `Create a colorful, fun, kid-friendly educational nutrition video about ${topic}. Explain using simple words, examples, and an engaging tone.`,
          duration_sec: 30,
          aspect_ratio: "16:9",
          language: language || "en"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Video generation failed",
        details: data
      });
    }

    res.json({
      message: "Video generation started!",
      videoId: data.id,
      status: data.status,
      videoUrl: data.video_url || null
    });

  } catch (error) {
    console.error("Video Error:", error);

    res.status(500).json({
      error: "Server error while generating video"
    });
  }
});

// Check video status
app.get("/api/videos/:id", async (req, res) => {
  try {
    const response = await fetch(
      `https://app2.vaideo.org/api/v1/videos/${req.params.id}`,
      {
        headers: {
          "Authorization":
            `Bearer ${process.env.VAIDEO_API_KEY}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json({
      status: data.status,
      videoUrl: data.video_url || null,
      progress: data.progress
    });

  } catch (error) {
    console.error("Status Error:", error);

    res.status(500).json({
      error: "Unable to check video status"
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`NutriKids Backend running at http://localhost:${PORT}`);
});
