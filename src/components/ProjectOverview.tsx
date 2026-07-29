import React, { useState } from 'react';
import { 
  Film, 
  Users, 
  Clapperboard, 
  Sparkles, 
  Download, 
  Edit3, 
  Plus, 
  Trash2, 
  Bot, 
  Zap, 
  ShieldCheck,
  CheckCircle2,
  Wand2,
  Volume2,
  Square,
  Play
} from 'lucide-react';
import { Project, Character, Scene, FeedbackTargetType } from '../types';
import { exportProjectAsJSON } from '../utils/storage';
import { ContextualFeedbackModal } from './ContextualFeedbackModal';
import { AuraCreativeHero3D } from './AuraCreativeHero3D';

interface ProjectOverviewProps {
  project: Project;
  onUpdateProject: (p: Project) => void;
  onOpenCopilotWithPrompt: (prompt: string) => void;
}

export const ProjectOverview: React.FC<ProjectOverviewProps> = ({
  project,
  onUpdateProject,
  onOpenCopilotWithPrompt,
}) => {
  const [editingLogline, setEditingLogline] = useState(false);
  const [loglineText, setLoglineText] = useState(project.logline);
  const [isDoctoring, setIsDoctoring] = useState(false);

  // Contextual AI Feedback Modal state
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [speakingSceneId, setSpeakingSceneId] = useState<string | null>(null);
  const [activeFeedbackTarget, setActiveFeedbackTarget] = useState<{
    type: FeedbackTargetType;
    title: string;
    content: string;
    charId?: string;
    sceneId?: string;
  } | null>(null);

  const handleSpeakScene = (sceneId: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (speakingSceneId === sceneId) {
        window.speechSynthesis.cancel();
        setSpeakingSceneId(null);
      } else {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.onend = () => setSpeakingSceneId(null);
        utterance.onerror = () => setSpeakingSceneId(null);
        setSpeakingSceneId(sceneId);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleOpenFeedback = (
    type: FeedbackTargetType, 
    title: string, 
    content: string, 
    charId?: string, 
    sceneId?: string
  ) => {
    setActiveFeedbackTarget({ type, title, content, charId, sceneId });
    setFeedbackModalOpen(true);
  };

  const handleApplyFeedbackRevision = (revisedText: string) => {
    if (!activeFeedbackTarget) return;

    if (activeFeedbackTarget.type === 'logline') {
      onUpdateProject({
        ...project,
        logline: revisedText,
        updatedAt: new Date().toISOString(),
      });
      setLoglineText(revisedText);
    } else if (activeFeedbackTarget.type === 'synopsis') {
      onUpdateProject({
        ...project,
        synopsis: revisedText,
        updatedAt: new Date().toISOString(),
      });
    } else if (activeFeedbackTarget.type === 'character' && activeFeedbackTarget.charId) {
      const updatedChars = project.characters.map((c) =>
        c.id === activeFeedbackTarget.charId ? { ...c, motiveAndArc: revisedText } : c
      );
      onUpdateProject({
        ...project,
        characters: updatedChars,
        updatedAt: new Date().toISOString(),
      });
    } else if (activeFeedbackTarget.type === 'scene_script' && activeFeedbackTarget.sceneId) {
      const updatedScenes = project.scenes.map((s) =>
        s.id === activeFeedbackTarget.sceneId ? { ...s, scriptSnippet: revisedText } : s
      );
      onUpdateProject({
        ...project,
        scenes: updatedScenes,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handleSaveLogline = () => {
    onUpdateProject({
      ...project,
      logline: loglineText,
      updatedAt: new Date().toISOString(),
    });
    setEditingLogline(false);
  };

  const handleScriptDoctor = async () => {
    setIsDoctoring(true);
    try {
      const res = await fetch('/api/copilot-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              sender: 'user',
              content: `Please doctor and enhance this logline and synopsis for maximum cinematic tension: Logline: "${project.logline}".`,
            },
          ],
          projectContext: project,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        onOpenCopilotWithPrompt(`Reviewing script doctor suggestions: ${data.content.slice(0, 100)}...`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsDoctoring(false);
    }
  };

  const handleAddCharacter = () => {
    const newChar: Character = {
      id: `char-${Date.now()}`,
      name: 'New Character',
      role: 'Protagonist',
      backstory: 'Origin story details...',
      personality: 'Driven, complex.',
      motiveAndArc: 'Internal motivation and personal growth.',
      visualPrompt: `Character portrait in ${project.stylePreset} style.`,
      avatarUrl: `https://picsum.photos/seed/char-${Date.now()}/400/400`,
    };

    onUpdateProject({
      ...project,
      characters: [...project.characters, newChar],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleDeleteCharacter = (id: string) => {
    onUpdateProject({
      ...project,
      characters: project.characters.filter((c) => c.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* AuraCreative 3D Interactive Hero Canvas */}
      <AuraCreativeHero3D 
        genre={project.genre}
        stylePreset={project.stylePreset}
        onRunAudit={() => handleOpenFeedback('logline', 'Project Script Doctor Audit', project.logline)}
      />

      {/* Project Banner & Metadata Header */}
      <div className="p-6 lg:p-8 bg-slate-900 border border-slate-800 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-semibold uppercase tracking-wider">
                {project.genre}
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full text-xs font-semibold uppercase tracking-wider">
                {project.stylePreset}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                IBM AI C2PA Watermarked
              </span>
            </div>

            <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {project.title}
            </h1>

            {/* Logline Box */}
            <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-indigo-400" />
                  Hook Logline
                </span>

                <div className="flex items-center gap-2">
                  <button
                    id="logline-contextual-feedback-btn"
                    onClick={() => handleOpenFeedback('logline', 'Hook Logline', project.logline)}
                    className="text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-cyan-300" />
                    AI Feedback
                  </button>

                  {!editingLogline ? (
                    <button
                      onClick={() => setEditingLogline(true)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                  ) : (
                    <button
                      onClick={handleSaveLogline}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium"
                    >
                      Save Changes
                    </button>
                  )}
                </div>
              </div>

              {!editingLogline ? (
                <p className="text-sm lg:text-base text-slate-200 leading-relaxed italic">
                  "{project.logline}"
                </p>
              ) : (
                <textarea
                  value={loglineText}
                  onChange={(e) => setLoglineText(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              )}
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              id="script-doctor-copilot-btn"
              onClick={handleScriptDoctor}
              disabled={isDoctoring}
              className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-50"
            >
              <Bot className="w-4 h-4 text-cyan-300" />
              {isDoctoring ? 'Doctoring Script...' : 'AI Script Doctor'}
            </button>

            <button
              id="export-blueprint-json-btn"
              onClick={() => exportProjectAsJSON(project)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <Download className="w-4 h-4 text-slate-400" />
              Export IP Blueprint JSON
            </button>
          </div>
        </div>
      </div>

      {/* Act Plot Narrative / Synopsis */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Clapperboard className="w-4 h-4 text-cyan-400" />
            Narrative Plot Synopsis & Act Arc
          </h3>

          <button
            id="synopsis-contextual-feedback-btn"
            onClick={() => handleOpenFeedback('synopsis', 'Plot Synopsis', project.synopsis)}
            className="text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-cyan-300" />
            AI Plot Critique
          </button>
        </div>

        <p className="text-xs lg:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {project.synopsis}
        </p>
      </div>

      {/* Character Bible Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Character Bible & Motivations</h2>
          </div>
          <button
            id="add-character-btn"
            onClick={handleAddCharacter}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Character
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.characters.map((char) => (
            <div
              key={char.id}
              className="p-5 bg-slate-900/90 border border-slate-800 hover:border-indigo-500/50 rounded-2xl space-y-3 transition-all group relative"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={char.avatarUrl || 'https://picsum.photos/400/400'}
                    alt={char.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700 shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors">
                      {char.name}
                    </h4>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {char.role}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteCharacter(char.id)}
                  className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                  title="Remove Character"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div>
                  <span className="font-semibold text-slate-400">Backstory: </span>
                  {char.backstory}
                </div>
                <div>
                  <span className="font-semibold text-slate-400">Arc & Motivation: </span>
                  <span className="text-indigo-200">{char.motiveAndArc}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() =>
                    handleOpenFeedback(
                      'character',
                      `Character Arc: ${char.name}`,
                      `Name: ${char.name} (${char.role})\nBackstory: ${char.backstory}\nArc & Motivation: ${char.motiveAndArc}`,
                      char.id
                    )
                  }
                  className="py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-cyan-300 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  AI Feedback
                </button>

                <button
                  onClick={() =>
                    onOpenCopilotWithPrompt(
                      `Develop a deeper monologue and conflict for character: ${char.name} (${char.role}).`
                    )
                  }
                  className="py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-indigo-300 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                >
                  <Bot className="w-3 h-3 text-indigo-400" />
                  Ask Co-Pilot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Screenplay & Dialogue Snippets View */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Film className="w-4 h-4 text-indigo-400" />
            Key Screenplay & Dialogue Scenes ({project.scenes.length})
          </h3>
          <span className="text-xs text-slate-400">Formatted Screenplay Telemetry</span>
        </div>

        <div className="space-y-4">
          {project.scenes.map((sc) => (
            <div
              key={sc.id}
              className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600/30 text-indigo-300 text-xs font-bold flex items-center justify-center border border-indigo-500/30">
                    {sc.sceneNumber}
                  </span>
                  <h4 className="font-bold text-sm text-white">{sc.title}</h4>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{sc.location}</span>
                  <span>•</span>
                  <span className="text-amber-400 font-semibold">{sc.timeOfDay}</span>
                  
                  {sc.scriptSnippet && (
                    <button
                      onClick={() => handleSpeakScene(sc.id, `${sc.title}. ${sc.scriptSnippet}`)}
                      className={`text-xs px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors border ${
                        speakingSceneId === sc.id
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                      }`}
                    >
                      {speakingSceneId === sc.id ? (
                        <>
                          <Square className="w-3 h-3 text-amber-400 fill-amber-400" />
                          Stop Table-Read
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3 h-3 text-cyan-400" />
                          Listen Table-Read
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() =>
                      handleOpenFeedback(
                        'scene_script',
                        `Scene ${sc.sceneNumber}: ${sc.title}`,
                        `Title: ${sc.title}\nSynopsis: ${sc.synopsis}\nScript:\n${sc.scriptSnippet}`,
                        undefined,
                        sc.id
                      )
                    }
                    className="ml-1 text-xs bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-cyan-300" />
                    AI Script Feedback
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300">{sc.synopsis}</p>

              {/* Formatted Script Block */}
              {sc.scriptSnippet && (
                <div className="p-4 bg-slate-900 border border-slate-800/90 rounded-xl font-mono text-xs text-emerald-300/90 leading-relaxed whitespace-pre-wrap">
                  {sc.scriptSnippet}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Contextual Feedback Modal */}
      {activeFeedbackTarget && (
        <ContextualFeedbackModal
          isOpen={feedbackModalOpen}
          onClose={() => setFeedbackModalOpen(false)}
          targetType={activeFeedbackTarget.type}
          targetTitle={activeFeedbackTarget.title}
          targetContent={activeFeedbackTarget.content}
          project={project}
          onApplyRevision={handleApplyFeedbackRevision}
        />
      )}
    </div>
  );
};

