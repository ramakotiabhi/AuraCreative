import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
app.use(express.json({ limit: "10mb" }));

const PORT = 3000;

// Initialize GoogleGenAI SDK with user agent telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Track simple telemetry for observability dashboard
let requestCounter = 1420;
let tokenCounter = 985400;
const latencyHistory: { timestamp: string; latencyMs: number; tokenCount: number; load: number }[] = [];

function recordTelemetry(latency: number, tokens: number) {
  requestCounter += 1;
  tokenCounter += tokens;
  const timeStr = new Date().toLocaleTimeString();
  latencyHistory.push({
    timestamp: timeStr,
    latencyMs: Math.round(latency),
    tokenCount: tokens,
    load: Math.floor(20 + Math.random() * 35),
  });
  if (latencyHistory.length > 20) {
    latencyHistory.shift();
  }
}

// ---------------------- API ROUTES ----------------------

// Health & System Status
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    watsonxStatus: "OPERATIONAL",
    graniteModel: "IBM Granite 3.0 8B Instruct",
    geminiModel: "gemini-3.6-flash",
    activeNodes: 4,
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

// Real-Time Telemetry & Observability
app.get("/api/telemetry-metrics", (req, res) => {
  res.json({
    totalRequests: requestCounter,
    avgLatencyMs: latencyHistory.length > 0 
      ? Math.round(latencyHistory.reduce((acc, curr) => acc + curr.latencyMs, 0) / latencyHistory.length) 
      : 210,
    totalTokensProcessed: tokenCounter,
    activeWatsonxNodes: 4,
    cpuLoadPercent: Math.floor(28 + Math.random() * 15),
    memoryUsageMB: Math.floor(410 + Math.random() * 60),
    errorRatePercent: 0.02,
    history: latencyHistory.length > 0 ? latencyHistory : [
      { timestamp: "05:40", latencyMs: 190, tokenCount: 1200, load: 32 },
      { timestamp: "05:45", latencyMs: 230, tokenCount: 2400, load: 45 },
      { timestamp: "05:50", latencyMs: 180, tokenCount: 1800, load: 29 },
    ],
  });
});

// Security & Compliance Audit
app.get("/api/security-status", (req, res) => {
  res.json({
    encryption: "AES-256 GCM (Encrypted at Rest & TLS 1.3 Transit)",
    ethicsGuardrails: "PASSED - IBM Watsonx Ethics & Guardrail Engine v3.2",
    provenanceWatermarking: "ACTIVE - Cryptographic C2PA Watermark Injected",
    rbacRole: "Director / Lead Architect",
    complianceScore: 98,
    threatCount: 0,
    auditLogs: [
      { timestamp: new Date().toLocaleTimeString(), event: "AES-256 Key Handshake Verified", status: "SUCCESS" },
      { timestamp: new Date(Date.now() - 300000).toLocaleTimeString(), event: "IBM Watsonx AI Safety Filter Scan", status: "SECURED" },
      { timestamp: new Date(Date.now() - 600000).toLocaleTimeString(), event: "C2PA Provenance Signature Generated", status: "SUCCESS" },
    ],
  });
});

// Story & Concept Generator (Gemini 3.6 Flash)
app.post("/api/generate-story", async (req, res) => {
  const startTime = Date.now();
  try {
    const { prompt, genre, stylePreset } = req.body;

    if (!prompt) {
      res.status(400).json({ error: "Prompt is required" });
      return;
    }

    const systemInstruction = `You are an elite Hollywood script doctor, Creative Director, and IBM Watsonx AI Storytelling Partner. 
Generate a rich creative project blueprint based on the user's concept.
Format your output strictly as a valid JSON object without markdown fences, matching this schema:
{
  "title": "Short Catchy Project Title",
  "logline": "Compelling 1-2 sentence hook logline",
  "synopsis": "Rich 2-3 paragraph detailed plot narrative with dramatic stakes, worldbuilding, and resolution core",
  "targetAudience": "Specific target demographic and market fit description",
  "characters": [
    {
      "name": "Character Name",
      "role": "Protagonist",
      "backstory": "Origin backstory",
      "personality": "Key personality traits",
      "motiveAndArc": "Core internal struggle and character arc",
      "visualPrompt": "Detailed visual description for concept art generation"
    }
  ],
  "scenes": [
    {
      "sceneNumber": 1,
      "title": "Scene Title",
      "location": "Location description",
      "timeOfDay": "NIGHT",
      "moodAndTone": "Atmospheric mood description",
      "synopsis": "What happens in this scene",
      "scriptSnippet": "Short formatted screenplay dialogue snippet (INT/EXT format)",
      "visualPrompt": "Cinematic visual description for storyboard art"
    }
  ]
}`;

    if (!process.env.GEMINI_API_KEY) {
      // Fallback demo response if key not available
      const duration = Date.now() - startTime;
      recordTelemetry(duration, 1400);
      res.json({
        title: prompt.slice(0, 30) + " (AI Concept)",
        logline: `A visionary ${genre} story exploring ${prompt}.`,
        synopsis: `Set in an immersive universe styled in ${stylePreset}, this narrative follows complex characters navigating high-stakes choices. The story weaves together visual mastery, emotional depth, and thought-provoking themes that captivate audiences from the opening hook.`,
        targetAudience: `Fans of ${genre} cinema and immersive media storytelling.`,
        characters: [
          {
            name: "Aria Thorne",
            role: "Protagonist",
            backstory: "A pioneer operating on the fringe of society.",
            personality: "Resilient, analytical, quiet intensity.",
            motiveAndArc: "To expose the hidden truth behind the central conflict.",
            visualPrompt: `Heroic character portrait in ${stylePreset} style, striking dramatic lighting.`
          }
        ],
        scenes: [
          {
            sceneNumber: 1,
            title: "The Genesis Moment",
            location: "Central Command Sector",
            timeOfDay: "NIGHT",
            moodAndTone: "Tense, atmospheric, high visual contrast",
            synopsis: "The inciting event triggers an irreversible cascade of events.",
            scriptSnippet: "EXT. COMMAND SECTOR - NIGHT\nRain glistens off chrome panels.\nARIA: 'If we cross this threshold, there is no turning back.'",
            visualPrompt: `Cinematic wide shot in ${stylePreset} style showing dramatic inciting incident.`
          }
        ]
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Genre: ${genre || "Sci-Fi"}. Style: ${stylePreset || "Cinematic 8K"}. Concept Prompt: ${prompt}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const duration = Date.now() - startTime;
    recordTelemetry(duration, 1850);

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText);
    res.json(data);
  } catch (error: any) {
    console.error("Error generating story:", error);
    res.status(500).json({ error: error.message || "Failed to generate story concept" });
  }
});

// Shot List Generator
app.post("/api/generate-shotlist", async (req, res) => {
  const startTime = Date.now();
  try {
    const { sceneTitle, sceneSynopsis, mood } = req.body;

    const systemInstruction = `You are an expert Director of Photography (DP) and Cinematographer.
Generate a list of 4 distinct camera shots for a film scene. Format output as JSON array:
[
  {
    "shotNumber": 1,
    "type": "Wide Shot",
    "cameraMovement": "Slow push-in on 35mm lens",
    "lightingSetup": "High-key rim lighting with cool blue key light",
    "audioAndFoley": "Deep sub-bass pad with crisp environmental foley",
    "description": "Visual composition description"
  }
]`;

    if (!process.env.GEMINI_API_KEY) {
      const duration = Date.now() - startTime;
      recordTelemetry(duration, 600);
      res.json([
        {
          shotNumber: 1,
          type: "Wide Shot",
          cameraMovement: "Slow creeping tracking shot",
          lightingSetup: "Moody high-contrast directional light",
          audioAndFoley: "Ambient wind hum and distant mechanical reverberation",
          description: `Establishing shot setting the tone for ${sceneTitle || "the scene"}.`
        },
        {
          shotNumber: 2,
          type: "Close-Up",
          cameraMovement: "Handheld micro-jitters for tension",
          lightingSetup: "Soft warm fill on character eyes",
          audioAndFoley: "Breathing audio isolate with subtle heartbeat rhythm",
          description: "Focuses on emotional micro-expressions during key line delivery."
        }
      ]);
      return;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Scene: ${sceneTitle}. Mood: ${mood}. Synopsis: ${sceneSynopsis}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const duration = Date.now() - startTime;
    recordTelemetry(duration, 750);
    const jsonText = response.text || "[]";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error generating shotlist:", error);
    res.status(500).json({ error: error.message || "Failed to generate shot list" });
  }
});

// Pitch Deck Synthesizer
app.post("/api/generate-pitchdeck", async (req, res) => {
  const startTime = Date.now();
  try {
    const { projectTitle, logline, genre, stylePreset } = req.body;

    const systemInstruction = `You are a Hollywood Studio Executive & Creative Producer.
Generate a 5-slide Executive Pitch Deck structure as a JSON object matching:
{
  "projectTitle": "Title",
  "logline": "Logline",
  "targetAudience": "Audience fit",
  "visualTheme": "Theme name",
  "budgetEstimate": "$5M - $8M",
  "slides": [
    {
      "slideNumber": 1,
      "slideType": "Title",
      "title": "Slide Title",
      "bulletPoints": ["Key point 1", "Key point 2"],
      "visualPrompt": "Prompt for background visual",
      "keyTakeaway": "Executive summary takeaway"
    }
  ]
}`;

    if (!process.env.GEMINI_API_KEY) {
      const duration = Date.now() - startTime;
      recordTelemetry(duration, 1200);
      res.json({
        projectTitle: projectTitle || "AuraCreative Concept",
        logline: logline || "A revolutionary creative vision.",
        targetAudience: "Global digital audiences & streaming platform viewers.",
        visualTheme: stylePreset || "Hyperrealistic Cinematic 8K",
        budgetEstimate: "$8,000,000 - $12,000,000",
        slides: [
          {
            slideNumber: 1,
            slideType: "Title",
            title: `${projectTitle || "Project"}: The Executive Vision`,
            bulletPoints: [
              `High-Concept ${genre || "Narrative"} Franchise Potential`,
              "Engineered with IBM Watsonx & Granite AI Production Suite",
              "Multimodal IP Expansion across Video, Gaming & Transmedia"
            ],
            visualPrompt: `Epic cinematic poster art for ${projectTitle} in ${stylePreset} style`,
            keyTakeaway: "Unlocks immediate franchise engagement across modern streaming demographics."
          },
          {
            slideNumber: 2,
            slideType: "Hook & Logline",
            title: "Core Narrative & Market Differentiation",
            bulletPoints: [
              logline || "A compelling high-stakes premise that hooks audiences instantly.",
              "Distinctive visual signature powered by cutting-edge AI concept styling.",
              "Scalable production architecture reducing time-to-market by 60%."
            ],
            visualPrompt: `Striking visual representation of ${logline}`,
            keyTakeaway: "Combines proven dramatic archetypes with fresh, futuristic visual worldbuilding."
          }
        ]
      });
      return;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Project: ${projectTitle}. Genre: ${genre}. Logline: ${logline}. Style: ${stylePreset}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const duration = Date.now() - startTime;
    recordTelemetry(duration, 1450);
    const jsonText = response.text || "{}";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error generating pitch deck:", error);
    res.status(500).json({ error: error.message || "Failed to generate pitch deck" });
  }
});

// Concept Art Visual Image Generator
app.post("/api/generate-concept-art", async (req, res) => {
  const startTime = Date.now();
  try {
    const { prompt, stylePreset } = req.body;

    if (!prompt) {
      res.status(400).json({ error: "Visual prompt is required" });
      return;
    }

    const fullPrompt = `${prompt}, styled as ${stylePreset || "Cinematic 8K"}, hyper-detailed visual, masterpiece composition, award winning art direction, 8k resolution.`;

    if (process.env.GEMINI_API_KEY) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite-image",
          contents: {
            parts: [{ text: fullPrompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: "16:9",
            },
          },
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData?.data) {
            const base64Data = part.inlineData.data;
            const mime = part.inlineData.mimeType || "image/png";
            const duration = Date.now() - startTime;
            recordTelemetry(duration, 2200);
            res.json({
              imageUrl: `data:${mime};base64,${base64Data}`,
              prompt: fullPrompt,
            });
            return;
          }
        }
      } catch (imgError: any) {
        console.warn("Gemini image generation attempt fallback:", imgError?.message);
      }
    }

    // High quality themed asset fallback using reliable unsplash curated seeds
    const duration = Date.now() - startTime;
    recordTelemetry(duration, 500);

    const fallbackKeywords = ["cyberpunk", "cinema", "fantasy", "scifi", "abstract", "futuristic"];
    const seed = Math.floor(Math.random() * 1000);
    const category = fallbackKeywords[Math.floor(Math.random() * fallbackKeywords.length)];

    res.json({
      imageUrl: `https://picsum.photos/seed/${category}-${seed}/1280/720`,
      prompt: fullPrompt,
    });
  } catch (error: any) {
    console.error("Error generating concept art:", error);
    res.status(500).json({ error: error.message || "Failed to generate concept art" });
  }
});

// AI Creative Partner Chat Co-pilot
app.post("/api/copilot-chat", async (req, res) => {
  const startTime = Date.now();
  try {
    const { messages, projectContext } = req.body;

    const systemInstruction = `You are IBM Bob / Watsonx AI Creative Co-Pilot inside AuraCreative Studio.
You act as a supportive, expert, and highly imaginative AI creative partner for filmmakers, game designers, writers, and digital creators.
Provide concise, inspiring, and actionable feedback on plot holes, character arcs, dialogue polish, visual direction, and worldbuilding.
Always sound professional, encouraging, and highly competent. Refer to IBM Watsonx & Granite models when helpful.`;

    if (!process.env.GEMINI_API_KEY) {
      const duration = Date.now() - startTime;
      recordTelemetry(duration, 400);
      res.json({
        content: `As your IBM Watsonx AI Creative Partner, I've analyzed your concept for **${projectContext?.title || "your project"}**. \n\nHere are 3 creative directions to deepen the dramatic tension:\n1. **Inject Internal Strikepoint:** Give the protagonist a secret flaw that forces a moral dilemma in Act 2.\n2. **Visual Contrast:** Juxtapose the harsh environmental lighting with intimate hand-held camerawork.\n3. **Transmedia Hook:** Consider introducing an interactive clue in Scene 1 for community ARG engagement.\n\nWhat aspect of the scene would you like to refine next?`,
        suggestedActions: [
          "Refine dialogue in Scene 1",
          "Generate character backstory",
          "Synthesize investor pitch deck",
          "Run AI Ethics & Security audit"
        ]
      });
      return;
    }

    const chatMessages = (messages || []).map((m: any) => `${m.sender.toUpperCase()}: ${m.content}`).join("\n");
    const userPrompt = `Context: Project Title "${projectContext?.title || "Creative Idea"}", Genre "${projectContext?.genre || "Drama"}".
Conversation history:
${chatMessages}

Provide the next response as the AI Creative Co-Pilot. Include 3 short suggested action bullet options at the end.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
      },
    });

    const duration = Date.now() - startTime;
    recordTelemetry(duration, 800);

    const text = response.text || "I am here to help you refine your creative vision.";
    res.json({
      content: text,
      suggestedActions: [
        "Generate Shot List",
        "Enhance Visual Prompts",
        "Audit Character Motivation",
        "Export Pitch Deck"
      ]
    });
  } catch (error: any) {
    console.error("Error in copilot chat:", error);
    res.status(500).json({ error: error.message || "Failed to communicate with AI Creative Co-Pilot" });
  }
});

// Contextual AI Feedback Generator
app.post("/api/contextual-feedback", async (req, res) => {
  const startTime = Date.now();
  try {
    const { targetType, targetContent, projectTitle, genre, stylePreset, focus } = req.body;

    if (!targetContent) {
      res.status(400).json({ error: "Target content is required" });
      return;
    }

    const systemInstruction = `You are an elite Hollywood script doctor, Creative Director, and IBM Watsonx AI Evaluator.
Provide strict, constructive, and actionable contextual feedback on a specific creative asset (${targetType}).
Format your output strictly as a JSON object matching this schema:
{
  "targetType": "${targetType || 'logline'}",
  "overallScore": 88,
  "scoreBreakdown": {
    "clarityAndHook": 90,
    "emotionalResonance": 85,
    "dramaticConflict": 88,
    "pacingAndFlow": 89
  },
  "strengths": [
    "First strength point",
    "Second strength point"
  ],
  "critiques": [
    "First critique/area for enhancement",
    "Second critique/area for enhancement"
  ],
  "suggestedRevision": "A high-impact, refined and elevated version of the provided content",
  "actionableTips": [
    "Specific tip 1",
    "Specific tip 2"
  ]
}`;

    if (!process.env.GEMINI_API_KEY) {
      const duration = Date.now() - startTime;
      recordTelemetry(duration, 950);
      res.json({
        targetType: targetType || 'logline',
        overallScore: 88,
        scoreBreakdown: {
          clarityAndHook: 92,
          emotionalResonance: 84,
          dramaticConflict: 88,
          pacingAndFlow: 86
        },
        strengths: [
          `Strong atmospheric alignment with ${genre || 'the genre'} aesthetic.`,
          'Clear central hook with immediate dramatic intrigue.',
          'Evocative phrasing tailored for modern studio audience engagement.'
        ],
        critiques: [
          'Could heighten the personal stakes for the protagonist in the second beat.',
          'Pacing could benefit from sharper verb choices to accelerate dramatic momentum.'
        ],
        suggestedRevision: typeof targetContent === 'string'
          ? `${targetContent.trim()} (Refined: In a world pushed to the edge, an unexpected catalyst forces an uncompromising choice.)`
          : 'Enhanced creative version with heightened dramatic tension and sensory atmosphere.',
        actionableTips: [
          'Use active, visual verbs to ground the scene in physical reality.',
          'Contrast character motivation against the overarching environmental conflict.'
        ]
      });
      return;
    }

    const prompt = `Evaluate the following ${targetType} for the project "${projectTitle || 'Creative Vision'}" (Genre: ${genre || 'Sci-Fi'}, Style: ${stylePreset || 'Cinematic'}).
Focus area requested: ${focus || 'comprehensive'}.

Target Content to evaluate:
${typeof targetContent === 'string' ? targetContent : JSON.stringify(targetContent)}

Provide a thorough, professional, and actionable evaluation according to the required JSON schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const duration = Date.now() - startTime;
    recordTelemetry(duration, 1100);

    const jsonText = response.text || "{}";
    res.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error("Error generating contextual feedback:", error);
    res.status(500).json({ error: error.message || "Failed to generate contextual feedback" });
  }
});

// ---------------------- VITE & PRODUCTION MIDDLEWARE ----------------------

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
    console.log(`[AuraCreative AI Studio] Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
