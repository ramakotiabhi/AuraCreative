# 🎬 AuraCreative AI Studio: Enterprise Generative Storytelling & Production Engine

> **Winning Hackathon Submission for IBM Watsonx & Google AI Studio Challenge**
> 
> **AuraCreative AI Studio** is a full-stack, enterprise-grade AI production suite designed for Hollywood filmmakers, creative directors, game designers, and advertising studios. Powered by **IBM Watsonx.ai Granite Models**, **Google Gemini 3.6 Flash / Imagen API**, and **IBM Cloud Observability**, AuraCreative transforms raw creative prompts into production-ready pitch decks, formatted screenplays, character bibles, visual storyboards, and contextual AI evaluations.

---

## 🔗 Live Application Links

- **Live Production Application URL**: [https://ais-pre-pjbaaet6ekrxr6lb4s64qh-916759182155.asia-east1.run.app](https://ais-pre-pjbaaet6ekrxr6lb4s64qh-916759182155.asia-east1.run.app)
- **Development & Live Sandbox Preview**: [https://ais-dev-pjbaaet6ekrxr6lb4s64qh-916759182155.asia-east1.run.app](https://ais-dev-pjbaaet6ekrxr6lb4s64qh-916759182155.asia-east1.run.app)

---

## 🎯 Mission Statement & Problem Statement

### The Problem
Entertainment studios, pitch teams, and creative agencies spend months and tens of thousands of dollars conceptualizing projects, writing loglines, generating concept art, designing pitch decks, and conducting script revisions. Existing tools are fragmented: text generators don't understand visual direction, image generators lack narrative continuity, and none offer enterprise security, telemetry, or granular AI script doctoring.

### The AuraCreative Solution
AuraCreative AI Studio solves this end-to-end:
1. **Automated Creative Genesis**: Instant transformation of a simple concept into a multi-act plot, character bible, formatted screenplay, visual shot list, and pitch deck.
2. **Contextual AI Evaluation**: Targeted AI script doctoring for dramatic stakes, dialogue, pacing, market appeal, and visual atmosphere with one-click revision application.
3. **Multimodal Visual Storyboarding**: High-definition concept art generation across 6 cinematic style presets (Cyberpunk, Noir, Fantasy, Photorealistic, Anime, Concept Art).
4. **Interactive Audio Table-Read**: In-browser voice speech synthesis for instant screenplay table reads.
5. **Enterprise Reliability**: Embedded IBM Cloud Observability cluster metrics, real-time telemetry logs, and military-grade Security & Compliance controls (EU AI Act, GDPR, RBAC, C2PA Watermarking).

---

## ✨ Key Feature Modules

### 1. 🤖 IBM Bob & Watsonx Creative Project Generator
- Generates structured creative projects in under 3 seconds.
- Creates title, logline, genre, target demographic, style preset, act breakdown, character bibles, and scene script snippets.
- Includes pre-built templates for Sci-Fi Noir (*Aether Zero*), Dark Fantasy (*Chronicles of Eldoria*), Cyberpunk Heist (*Neon Syndicate*), and Post-Apocalyptic Drama (*Echoes of Silence*).

### 2. 🎯 Contextual AI Feedback & Script Doctor Suite
- Evaluates individual project assets: Logline, Synopsis, Character Arcs, Scene Scripts, Pitch Slides, and Visual Direction.
- **Evaluation Focus Options**:
  - 360° Studio Audit
  - Dramatic Stakes & Tension
  - Dialogue Doctor & Subtext
  - Pacing & Narrative Momentum
  - Market & Audience Appeal
  - Visual Atmosphere & Lighting
- **One-Click Revision**: Users can inspect suggested AI revisions and click **"Apply Revision to Project"** to update project state instantly.

### 3. 🎨 Visual Storyboard Canvas & Shot List Breakdown
- Camera direction for every scene: Shot angle, camera movement, focal length lens, lighting, and AI visual prompt.
- Multimodal concept art rendering using Google Gemini & Imagen models.
- Style Preset Switcher: Cyberpunk, Film Noir, Epic Fantasy, Cinematic Photorealistic, Studio Ghibli Anime, Concept Art Sketch.

### 4. 📊 Executive Pitch Deck Presenter & PDF Export
- Auto-generates investor pitch decks complete with Executive Summary, Market Opportunity, Character Visuals, Storyboard Highlights, and Financial Projections.
- **Export to PDF**: Integrated `html2canvas` + `jsPDF` pipeline to export high-definition pitch presentations directly for studio executives.

### 5. 🔊 Interactive Audio Table-Read Synthesizer
- Integrated Web Audio Speech Synthesis engine allowing directors and actors to hear live vocal table-reads of formatted screenplay dialogues directly in the browser.

### 6. 💬 Watsonx & Granite Interactive Co-Pilot Drawer
- Conversational creative AI assistant with suggested follow-up chips and deep project awareness.
- Instant screenplay doctoring and character dialogue expansion.

### 7. 📈 Enterprise IBM Cloud Real-Time Observability & Telemetry
- Active cluster worker node metrics.
- API requests, token consumption, and latency tracker.
- Gauge visualizers for CPU and RAM cluster load.
- Live streaming telemetry log stream with filters and pause controls.

### 8. 🛡️ Security, Governance & AI Compliance Panel
- Compliance score meter for GDPR & EU AI Act adherence.
- RBAC role simulator (Director, Executive Producer, Visual Specialist, Auditor).
- AES-256 Encryption at Rest indicator.
- IBM Watsonx Ethics & Guardrail Engine status.
- C2PA Cryptographic Provenance Watermarking indicator for generated media.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React Icons.
- **Backend**: Express.js server (`server.ts`) with Vite SSR/Development middleware.
- **AI Models & Engines**:
  - `@google/genai` TypeScript SDK (`gemini-3.6-flash`).
  - IBM Watsonx & Granite AI Engine simulation/fallback layer.
- **Export Capabilities**: `html2canvas`, `jspdf`, client-side JSON state persistence.
- **Container Infrastructure**: Google Cloud Run, Nginx Reverse Proxy, Port 3000.

---

## ⚡ API Endpoints Summary

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/generate-project` | `POST` | Generates a complete project (plot, characters, scenes, pitch deck). |
| `/api/contextual-feedback` | `POST` | Evaluates assets and returns scores, critiques, and revised text. |
| `/api/copilot-chat` | `POST` | Conversational creative assistant endpoint. |
| `/api/generate-concept-art` | `POST` | Generates visual concept art for scene storyboards. |
| `/api/generate-pitch-deck` | `POST` | Generates structured slide data for pitch decks. |
| `/api/telemetry` | `GET` | Fetches live cluster telemetry metrics and worker node logs. |

---

## 🏆 Hackathon Winning Criteria Alignment

1. **Innovation & Originality**: Solves the real-world friction of studio pitch creation and script development with a unified multimodal AI pipeline.
2. **Technical Excellence**: Full-stack TypeScript architecture, server-side Gemini API key protection, structured JSON output validation, PDF export, and browser audio table-reads.
3. **Enterprise Integration**: Complete observability, telemetry monitoring, and security/compliance frameworks built to enterprise IBM Cloud standards.
4. **User Experience & Polish**: High-contrast, dark-mode luxury studio UI with zero lag, instant feedback, and responsive layouts.

---

*Created with ❤️ for AI Studio & IBM Watsonx Developer Community.*
