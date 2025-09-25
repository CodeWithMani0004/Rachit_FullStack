// server.js
import express from "express";
import fetch from "node-fetch"; // make sure installed: npm install node-fetch
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Enable CORS for all origins during development
app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST'], // Allow these methods
  allowedHeaders: ['Content-Type', 'Authorization'] // Allow these headers
}));
app.use(express.json());

// Gemini API Key (Replace with your actual API key)
const GEMINI_API_KEY = "AIzaSyCQ4EjGMvqsxumGMdov881iRCrvf0jCdNo";

// API status route
app.get("/api/status", (req, res) => {
  res.send("Recipe API is live!");
});

// POST route for recipe generation
app.post("/api/get-recipe", async (req, res) => {
  console.log("POST /api/get-recipe endpoint hit");
  console.log("Request body:", req.body);
  
  const { ingredients } = req.body;

  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    console.log("Invalid ingredients provided:", req.body);
    return res.status(400).json({ error: "Please provide an array of ingredients" });
  }

  try {
    console.log("Generating recipe for ingredients:", ingredients.join(", "));
    
    // Create a cuisine-specific prompt
    const cuisineType = req.body.cuisineType || 'Indian'; // Default to Indian if not specified
    
    // Print request to help debug
    const requestBody = {
      contents: [{
        parts: [{
          text: `Create an authentic ${cuisineType} recipe using these ingredients: ${ingredients.join(", ")}. 
                 Include a title, ingredients with quantities, detailed steps, and cooking time. 
                 Format with proper headings and sections.`
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1000,
        topP: 0.95,
        topK: 40
      }
    };
    
    console.log("Sending request to Gemini API:", JSON.stringify(requestBody));
    
    // Using Gemini API (Google AI) with the correct model name
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Create an authentic ${cuisineType} recipe using these ingredients: ${ingredients.join(", ")}. 
                   Include a title, ingredients with quantities, detailed steps, and cooking time. 
                   Format with proper headings and sections.`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
          topP: 0.8,
          topK: 40
        }
      })
    });

    const data = await response.json();
    
    // Log raw API response for debugging
    console.log("Raw Gemini API response:", JSON.stringify(data));
    
    // Handle Gemini API response format
    if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
      console.log("Recipe generated successfully");
      res.json({ recipe: data.candidates[0].content.parts[0].text });
    } else if (data.promptFeedback && data.promptFeedback.blockReason) {
      // Handle content safety blocks
      console.error("Content blocked:", data.promptFeedback);
      res.status(422).json({ 
        error: "Content blocked", 
        reason: data.promptFeedback.blockReason 
      });
    } else if (data.error) {
      // Handle API errors (like authentication)
      console.error("API error:", data.error);
      res.status(500).json({ 
        error: "API Error", 
        message: data.error.message || "Unknown API error" 
      });
    } else {
      console.error("Unexpected Gemini API response:", data);
      res.status(500).json({ error: "Failed to generate a recipe", details: data });
    }
  } catch (err) {
    console.error("Error with Gemini API:", err);
    res.status(500).json({ error: "Something went wrong", details: err.message });
  }
});

// Serve static files from the frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// Root route to serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Catch-all route for API endpoints that don't exist
app.use('/api', (req, res) => {
  console.log(`404 for ${req.method} ${req.path}`);
  res.status(404).json({ error: 'API endpoint not found' });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
