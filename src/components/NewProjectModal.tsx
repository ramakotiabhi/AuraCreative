import React, { useState } from 'react';
import { Sparkles, X, Wand2, Film, Palette, Users, ArrowRight, Loader2 } from 'lucide-react';
import { CreativeGenre, StylePreset, Project } from '../types';
import { GENRE_OPTIONS, STYLE_PRESETS } from '../data/templates';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (project: Project) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState<CreativeGenre>('Sci-Fi & Cyberpunk');
  const [stylePreset, setStylePreset] = useState<StylePreset>('Hyperrealistic Cinematic 8K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please provide a creative prompt or concept description.');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, genre, stylePreset }),
      });

      if (!res.ok) {
        throw new Error('Failed to synthesize story concept');
      }

      const data = await res.json();

      const newProject: Project = {
        id: `project-${Date.now()}`,
        title: data.title || prompt.slice(0, 30) + '...',
        genre,
        stylePreset,
        targetAudience: data.targetAudience || 'General Creative & Streaming Audiences',
        logline: data.logline || `A visionary ${genre} narrative centered on ${prompt}.`,
        synopsis: data.synopsis || `Explore an extraordinary journey through ${genre} storytelling.`,
        characters: (data.characters || []).map((c: any, i: number) => ({
          id: `char-${Date.now()}-${i}`,
          name: c.name || `Character ${i + 1}`,
          role: c.role || 'Protagonist',
          backstory: c.backstory || 'Origin story in development.',
          personality: c.personality || 'Complex & multi-layered.',
          motiveAndArc: c.motiveAndArc || 'To overcome external and internal obstacles.',
          visualPrompt: c.visualPrompt || `Character portrait in ${stylePreset} style.`,
          avatarUrl: `https://picsum.photos/seed/char-${i}-${Date.now()}/400/400`,
        })),
        scenes: (data.scenes || []).map((s: any, i: number) => ({
          id: `scene-${Date.now()}-${i}`,
          sceneNumber: i + 1,
          title: s.title || `Scene ${i + 1}`,
          location: s.location || 'Central Location',
          timeOfDay: s.timeOfDay || 'NIGHT',
          moodAndTone: s.moodAndTone || 'Atmospheric',
          synopsis: s.synopsis || 'Key dramatic incident occurs.',
          scriptSnippet: s.scriptSnippet || 'INT. LOCATION - NIGHT\nCHARACTER: "The journey begins here."',
          shotList: [
            {
              shotNumber: 1,
              type: 'Wide Shot',
              cameraMovement: 'Slow push-in',
              lightingSetup: 'High contrast key lighting',
              audioAndFoley: 'Ambient atmospheric soundscape',
              description: 'Establishing shot defining the environment.',
            },
          ],
          visualPrompt: s.visualPrompt || `Cinematic scene in ${stylePreset} style.`,
          imageUrl: `https://picsum.photos/seed/scene-${i}-${Date.now()}/1280/720`,
        })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      onCreated(newProject);
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error creating AI project');
    } finally {
      setIsGenerating(false);
    }
  };

  const samplePrompts = [
    'A noir detective in an underwater bio-dome discovering synthetic human memories.',
    'A young street artist in Tokyo whose graffiti comes alive to combat corporate corruption.',
    'An ancient fantasy kingdom where music magic dictates weather and seasonal cycles.',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl text-slate-100 relative">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Wand2 className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Synthesize New AI Creative Blueprint</h3>
              <p className="text-xs text-slate-400">Powered by IBM Watsonx, Granite & Gemini Multimodal Pipeline</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleGenerate} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs">
              {error}
            </div>
          )}

          {/* Concept Prompt */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Creative Idea or Story Premise
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Describe your story idea, core conflict, or creative vision..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all resize-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="text-[10px] text-slate-500 py-0.5">Quick Inspiration:</span>
              {samplePrompts.map((sp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPrompt(sp)}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700/60 transition-colors"
                >
                  "{sp.slice(0, 32)}..."
                </button>
              ))}
            </div>
          </div>

          {/* Genre & Style Presets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-indigo-400" />
                Creative Genre
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value as CreativeGenre)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {GENRE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-cyan-400" />
                Visual Style Preset
              </label>
              <select
                value={stylePreset}
                onChange={(e) => setStylePreset(e.target.value as StylePreset)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {STYLE_PRESETS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 space-y-2">
            <div className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Automated AI Generation Package Includes:
            </div>
            <ul className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                Logline & Act Synopsis
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                Character Motivations & Arcs
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                Screenplay Dialogue Snippets
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                Cinematic Visual Storyboard
              </li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white rounded-xl transition-colors"
            >
              Cancel
            </button>

            <button
              id="submit-generate-project-btn"
              type="submit"
              disabled={isGenerating}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/25 transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Synthesizing Multimodal IP...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 text-white" />
                  Generate AI Creative Blueprint
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
