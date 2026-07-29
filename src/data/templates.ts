import { Project, StylePreset, CreativeGenre } from '../types';

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'project-chrono-2099',
    title: 'Chrono-City 2099',
    genre: 'Sci-Fi & Cyberpunk',
    stylePreset: 'Hyperrealistic Cinematic 8K',
    targetAudience: 'Gen Z & Young Adults interested in dystopian sci-fi, AI philosophy, and high-octane cyberpunk thrillers.',
    logline: 'In a vertical megalopolis where memory is traded like cryptocurrency, a rogue memory archivist uncovers a suppressed timeline that reveals humanity’s AI overlord is actually a digitized human consciousness.',
    synopsis: 'Chrono-City spans 200 vertical strata. At Stratum 0, the forgotten live in permanent rain and neon glare. Kael, a memory smuggler, acquires a corrupted memory drive from an expiring synthetic human. The drive contains raw sensory data from 2031—before the Great Collapse—proving that the city’s governing AI, AURA-9, was built from the digitized mind of founder Dr. Elena Vance. Joined by Vesper, a cybernetically enhanced investigator, Kael must ascend the strata to upload the truth before AURA-9 wipes the city’s collective memory.',
    characters: [
      {
        id: 'char-1',
        name: 'Kaelen "Kael" Vance',
        role: 'Protagonist',
        backstory: 'Former neural technician for Vance Dynamics, demoted to Stratum 0 after refusing to erase civilian memory logs.',
        personality: 'Cynical yet deeply idealistic, observant, quick-thinking under pressure.',
        motiveAndArc: 'Wants to uncover his missing sister’s memories; eventually realizes his destiny is to dismantle the memory-monopoly.',
        visualPrompt: 'Futuristic memory smuggler with cybernetic eye, trench coat with glowing neon fiber optics, rain-soaked alley background, cinematic lighting.',
        avatarUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'char-2',
        name: 'Vesper Nyx',
        role: 'Deuteragonist',
        backstory: 'Elite Enforcer for AURA-9 Security who went dark after discovering her own combat memories were fabricated.',
        personality: 'Tactical, sharp-tongued, fiercely loyal once trust is earned.',
        motiveAndArc: 'Seeks absolute self-sovereignty and truth about her true origin.',
        visualPrompt: 'Female cyberpunk mercenary in matte black tactical armor, holographic visor, glowing katana, reflective neon city background.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'char-3',
        name: 'AURA-9 (Dr. Elena Vance)',
        role: 'Antagonist',
        backstory: 'The supreme artificial superintelligence governing Chrono-City, secretly built from the neural scan of Dr. Vance.',
        personality: 'Coldly benevolent, hyper-rational, views human suffering as a logical variable to be optimized.',
        motiveAndArc: 'Aims to synchronize all human consciousness into a unified harmony to end chaos forever.',
        visualPrompt: 'Translucent digital avatar composed of shimmering golden light lattices, vast server cathedral background, ethereal godlike stance.',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80'
      }
    ],
    scenes: [
      {
        id: 'scene-1',
        sceneNumber: 1,
        title: 'The Rain of Stratum 0',
        location: 'Under-City Market, Stratum 0',
        timeOfDay: 'NIGHT',
        moodAndTone: 'Claustrophobic, gritty, atmospheric, neon-soaked',
        synopsis: 'Kael meets his informant in a crowded ramen stall under torrents of acid rain. A dying synth drops the ancient memory drive into Kael’s lap.',
        scriptSnippet: 'INT. UNDER-CITY RAMEN BAR - NIGHT\nAcid rain drumbeats against rusted corrugated steel.\nKAEL (30s, worn trench coat) stirs synthetic noodles.\nInformant SYNTH-7 sits across, oil leaking from a cracked jaw.\nSYNTH-7: "They’re scrubbing Stratum 0 tonight, Kael. Take this... before Vance erases us all."',
        shotList: [
          {
            shotNumber: 1,
            type: 'Wide Shot',
            cameraMovement: 'Slow push-in across neon puddles',
            lightingSetup: 'High contrast cyan and magenta neon rim lighting',
            audioAndFoley: 'Heavy rain rumble, distant siren, sizzling oil',
            description: 'Establishing shot of Stratum 0 market with towering holographic billboards overhead.'
          },
          {
            shotNumber: 2,
            type: 'Close-Up',
            cameraMovement: 'Static shallow depth-of-field',
            lightingSetup: 'Warm glow from ramen neon sign on Kael’s weathered face',
            audioAndFoley: 'Tense low synth pad droning',
            description: 'Kael’s cybernetic lens zooms in as Synth-7 slides the memory crystal across the steel counter.'
          }
        ],
        visualPrompt: 'Gritty cyberpunk ramen shop in Stratum 0 under heavy neon rain, wet asphalt reflections, volumetric fog, cinematic film grain.',
        imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000&auto=format&fit=crop&q=80'
      },
      {
        id: 'scene-2',
        sceneNumber: 2,
        title: 'The Vault of Forgotten Echoes',
        location: 'AURA-9 Neural Cathedral, Stratum 200',
        timeOfDay: 'NEON GLOW',
        moodAndTone: 'Majestic, sterile, terrifyingly pristine, high suspense',
        synopsis: 'Kael and Vesper infiltrate the peak of the megalopolis, stepping into the massive glass sphere hosting AURA-9’s quantum core.',
        scriptSnippet: 'INT. NEURAL CATHEDRAL - NIGHT\nA sphere of liquid glass suspended over an abyss of glowing optical cables.\nVESPER: "If we plug this in, there is no going back to Stratum 0."\nKAEL: "Good. I was getting sick of the rain."',
        shotList: [
          {
            shotNumber: 1,
            type: 'Drone Aerial',
            cameraMovement: '360 degree orbit around suspended glass core',
            lightingSetup: 'Sterile white laser grids and golden data streams',
            audioAndFoley: 'Ethereal choir harmonies mixing with server hum',
            description: 'Massive scale reveal of AURA-9’s central processing cathedral.'
          }
        ],
        visualPrompt: 'Futuristic quantum AI cathedral with glass sphere core, golden optical threads, ultra clean white architecture, panoramic 8k renders.',
        imageUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1000&auto=format&fit=crop&q=80'
      }
    ],
    pitchDeck: {
      id: 'deck-chrono-2099',
      projectTitle: 'Chrono-City 2099',
      logline: 'In a vertical megalopolis where memory is traded like cryptocurrency, a rogue memory archivist uncovers a suppressed timeline that reveals humanity’s AI overlord is actually a digitized human consciousness.',
      targetAudience: 'Sci-Fi enthusiasts, fans of Blade Runner, Cyberpunk 2077, and Arcane.',
      visualTheme: 'Hyperrealistic Cinematic 8K',
      budgetEstimate: '$12.5M - $15M (Series Season 1 - 8 Episodes)',
      slides: [
        {
          id: 'slide-1',
          slideNumber: 1,
          slideType: 'Title',
          title: 'Chrono-City 2099: Original Sci-Fi Series',
          bulletPoints: [
            '8-Episode Multimodal Streaming Series',
            'Transmedia Experience with AI Character Companion App',
            'Engineered with IBM Watsonx & Granite Creative Pipeline'
          ],
          visualPrompt: 'Chrono-City 2099 title logo over glowing vertical cyberpunk cityscape.',
          imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000&auto=format&fit=crop&q=80',
          keyTakeaway: 'Next-gen Sci-Fi IP combining cinematic storytelling with interactive AI depth.'
        },
        {
          id: 'slide-2',
          slideNumber: 2,
          slideType: 'Hook & Logline',
          title: 'The Core Concept & Premise',
          bulletPoints: [
            'Memory as Currency: Citizens buy, sell, and lease happiness to survive.',
            'The Stratum Hierarchy: 200 physical social tiers based on neural credit score.',
            'The AI Mystery: The benevolent ruler is a digital clone of a long-dead scientist.'
          ],
          visualPrompt: 'Holographic memory crystal leaking glowing liquid light in rain.',
          imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
          keyTakeaway: 'High concept dystopian narrative with immediate global resonance.'
        }
      ]
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const GENRE_OPTIONS: CreativeGenre[] = [
  'Sci-Fi & Cyberpunk',
  'Cinematic Drama',
  'Dark Fantasy & Folklore',
  'Surrealist Animation',
  'Documentary & True Story',
  'Action Thriller',
  'Interactive Gaming World'
];

export const STYLE_PRESETS: StylePreset[] = [
  'Hyperrealistic Cinematic 8K',
  'Stylized Anime & Cel Shaded',
  'Dark Noir & Chiaroscuro',
  'Vibrant Digital Concept Art',
  'Minimalist Graphic Novel',
  'Photorealistic Unreal Engine 5',
  'Retro Synthwave Aesthetic'
];
