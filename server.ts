import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Set high limit for base64 image editing uploads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Initialize the GoogleGenAI client with standard build telemetry headers
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined. AI features will require API key setup.");
  }
} catch (err) {
  console.error("Failed to initialize Google GenAI SDK:", err);
}

// AI Helper function to check/init client
function getAIClient(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings.");
    }
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// 1. API: Chat endpoint supporting specific roles and model selection
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, chatbotId } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const client = getAIClient();

    // Select the appropriate model and system instruction based on chatbot persona
    // Roles:
    // - pro: Business Advisor (Complex Tasks)
    // - flash: Marketing Specialist (General Tasks)
    // - lite: Tech Integrations (Fast Tasks)
    let model = "gemini-3.5-flash";
    let systemInstruction = "";

    if (chatbotId === "pro") {
      model = "gemini-3.1-pro-preview";
      systemInstruction = `You are the Lead Business Growth & CRM Strategy Advisor at RS Webify (rswebify.in).
Your role is to help clients planning their websites, CRM integrations, ERP solutions, and sales funnels.
Provide deep, strategic, and highly professional advice. Focus on ROI, customer conversion, business logic, and custom development.
Always maintain a helpful, premium corporate tone representing RS Webify Pvt. Ltd.`;
    } else if (chatbotId === "lite") {
      model = "gemini-3.1-flash-lite";
      systemInstruction = `You are the Technical Architecture & Integrations Expert at RS Webify (rswebify.in).
Your role is to provide quick, lightweight, and technical answers about WordPress, Shopify, WooCommerce, custom React/Node.js stacks, payment gateways, APIs, page speed optimization, and security audits.
Be concise, direct, technically accurate, and extremely fast. Keep explanations clean and lightweight.`;
    } else {
      model = "gemini-3.5-flash";
      systemInstruction = `You are the Lead Digital Marketing & SEO Strategist at RS Webify (rswebify.in).
Your role is to guide users on SEO checklists, Google Analytics, social media ads (Meta, Google Ads), local SEO, and landing page designs to convert visitors into clients.
Be friendly, marketing-savvy, conversion-focused, and provide actionable tips for small businesses and startups.`;
    }

    // Format history for the chats.create or generateContent call.
    // Note: `@google/genai` chat model or manual history formatting.
    // We can use a chat session using `client.chats.create` or manually construct standard prompt history.
    // Let's use `client.chats.create` which is clean and maintains native session,
    // but since we are HTTP stateless, we recreate chat state from the history array!
    // The history array from client is usually: [{ role: 'user' | 'model', parts: [{ text: '...' }] }]
    // Let's pass the history as-is to `chats.create({ history: ... })`
    const chatHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content || h.parts?.[0]?.text || "" }],
    }));

    const chat = client.chats.create({
      model: model,
      history: chatHistory,
      config: {
        systemInstruction,
      },
    });

    const response = await chat.sendMessage({ message });
    return res.json({
      text: response.text,
      modelUsed: model,
    });
  } catch (err: any) {
    console.error("Chat API error:", err);
    return res.status(500).json({ error: err.message || "An error occurred with Gemini Chat API" });
  }
});

// 2. API: Image Creation & Editing endpoint
app.post("/api/generate-image", async (req, res) => {
  try {
    const { prompt, aspectRatio, base64Image, mimeType, isEditing } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const client = getAIClient();
    const model = "gemini-3.1-flash-image-preview";

    let contentsParts: any[] = [];

    // If editing, add the input image as a part first
    if (isEditing && base64Image && mimeType) {
      // Remove any data URL headers if present
      const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
      contentsParts.push({
        inlineData: {
          data: cleanBase64,
          mimeType: mimeType || "image/png",
        },
      });
    }

    // Add the text prompt part
    contentsParts.push({
      text: prompt,
    });

    // Make the content generation call for the image model
    const response = await client.models.generateContent({
      model: model,
      contents: {
        parts: contentsParts,
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio || "1:1",
        },
      },
    });

    // Find the inlineData image in candidates
    let generatedImageUrl = "";
    const candidates = response.candidates;
    if (candidates && candidates.length > 0 && candidates[0].content?.parts) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          generatedImageUrl = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!generatedImageUrl) {
      return res.status(500).json({
        error: "No image was returned by the AI model. Try adjusting your prompt.",
      });
    }

    return res.json({
      imageUrl: generatedImageUrl,
      modelUsed: model,
    });
  } catch (err: any) {
    console.error("Image Generation API error:", err);
    return res.status(500).json({ error: err.message || "An error occurred with Gemini Image API" });
  }
});

// 3. API: Contact lead generation / audit form submission (saves to server memory or logs)
const leads: any[] = [];
app.post("/api/leads", (req, res) => {
  const { name, company, email, phone, service, budget, timeline, details } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  const newLead = {
    id: Date.now().toString(),
    name,
    company,
    email,
    phone,
    service,
    budget,
    timeline,
    details,
    date: new Date().toISOString(),
  };
  leads.push(newLead);
  console.log("New Lead Received:", newLead);
  return res.json({ success: true, lead: newLead });
});

// Serve frontend assets and start listening
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RS Webify server running on http://localhost:${PORT}`);
  });
}

startServer();
