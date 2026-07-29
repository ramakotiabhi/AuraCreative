export type CreativeGenre = 
  | 'Sci-Fi & Cyberpunk'
  | 'Cinematic Drama'
  | 'Dark Fantasy & Folklore'
  | 'Surrealist Animation'
  | 'Documentary & True Story'
  | 'Action Thriller'
  | 'Interactive Gaming World';

export type StylePreset = 
  | 'Hyperrealistic Cinematic 8K'
  | 'Stylized Anime & Cel Shaded'
  | 'Dark Noir & Chiaroscuro'
  | 'Vibrant Digital Concept Art'
  | 'Minimalist Graphic Novel'
  | 'Photorealistic Unreal Engine 5'
  | 'Retro Synthwave Aesthetic';

export interface Character {
  id: string;
  name: string;
  role: 'Protagonist' | 'Antagonist' | 'Deuteragonist' | 'Mentor' | 'Wildcard';
  backstory: string;
  personality: string;
  motiveAndArc: string;
  visualPrompt: string;
  avatarUrl?: string;
}

export interface ShotItem {
  shotNumber: number;
  type: 'Wide Shot' | 'Close-Up' | 'Medium Shot' | 'Over-The-Shoulder' | 'Drone Aerial' | 'POV Tracking';
  cameraMovement: string;
  lightingSetup: string;
  audioAndFoley: string;
  description: string;
}

export interface Scene {
  id: string;
  sceneNumber: number;
  title: string;
  location: string;
  timeOfDay: 'DAY' | 'NIGHT' | 'GOLDEN HOUR' | 'TWILIGHT' | 'NEON GLOW';
  moodAndTone: string;
  synopsis: string;
  scriptSnippet: string;
  shotList: ShotItem[];
  visualPrompt: string;
  imageUrl?: string;
}

export interface PitchSlide {
  id: string;
  slideNumber: number;
  slideType: 'Title' | 'Hook & Logline' | 'Worldbuilding' | 'Characters' | 'Visual Direction' | 'Market & Audience' | 'Production Roadmap';
  title: string;
  bulletPoints: string[];
  visualPrompt: string;
  imageUrl?: string;
  keyTakeaway: string;
}

export interface PitchDeck {
  id: string;
  projectTitle: string;
  logline: string;
  targetAudience: string;
  visualTheme: StylePreset;
  budgetEstimate: string;
  slides: PitchSlide[];
}

export interface Project {
  id: string;
  title: string;
  genre: CreativeGenre;
  stylePreset: StylePreset;
  targetAudience: string;
  logline: string;
  synopsis: string;
  characters: Character[];
  scenes: Scene[];
  pitchDeck?: PitchDeck;
  createdAt: string;
  updatedAt: string;
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface SecurityStatus {
  encryption: 'AES-256 GCM (Encrypted)' | 'TLS 1.3 Active';
  ethicsGuardrails: 'PASSED - IBM Granite Safety Filter v3.2';
  provenanceWatermarking: 'ACTIVE - C2PA Cryptographic Signature Injected';
  rbacRole: 'Director / Lead Architect' | 'Executive Producer' | 'Content Specialist';
  complianceScore: number; // 0 - 100
  threatCount: number;
  auditLogs: { timestamp: string; event: string; status: 'SUCCESS' | 'WARNING' | 'SECURED' }[];
}

export interface TelemetryMetrics {
  totalRequests: number;
  avgLatencyMs: number;
  totalTokensProcessed: number;
  activeWatsonxNodes: number;
  cpuLoadPercent: number;
  memoryUsageMB: number;
  errorRatePercent: number;
  history: { timestamp: string; latencyMs: number; tokenCount: number; load: number }[];
}

export type FeedbackTargetType = 'logline' | 'synopsis' | 'character' | 'scene_script' | 'pitch_slide' | 'shot_list' | 'visual_direction';

export type FeedbackFocus = 'dramatic_stakes' | 'dialogue_doctor' | 'pacing_and_rhythm' | 'market_appeal' | 'visual_direction' | 'comprehensive';

export interface ContextualFeedbackResult {
  targetType: FeedbackTargetType;
  overallScore: number;
  scoreBreakdown: {
    clarityAndHook: number;
    emotionalResonance: number;
    dramaticConflict: number;
    pacingAndFlow: number;
  };
  strengths: string[];
  critiques: string[];
  suggestedRevision: string;
  actionableTips: string[];
}

