import React, { useState } from 'react';
import { 
  Layout, 
  Wand2, 
  Image as ImageIcon, 
  Camera, 
  Video, 
  SunMedium, 
  Volume2, 
  Sparkles, 
  Loader2, 
  Palette,
  ChevronDown,
  ChevronUp,
  Maximize2
} from 'lucide-react';
import { Project, Scene, ShotItem, StylePreset, FeedbackTargetType } from '../types';
import { STYLE_PRESETS } from '../data/templates';
import { ContextualFeedbackModal } from './ContextualFeedbackModal';

interface StoryboardCanvasProps {
  project: Project;
  onUpdateProject: (p: Project) => void;
}

export const StoryboardCanvas: React.FC<StoryboardCanvasProps> = ({
  project,
  onUpdateProject,
}) => {
  const [generatingImgSceneId, setGeneratingImgSceneId] = useState<string | null>(null);
  const [generatingShotSceneId, setGeneratingShotSceneId] = useState<string | null>(null);
  const [expandedShotSceneId, setExpandedShotSceneId] = useState<string | null>(null);
  const [previewModalImg, setPreviewModalImg] = useState<string | null>(null);

  // Contextual Feedback Modal State
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [activeFeedbackTarget, setActiveFeedbackTarget] = useState<{
    type: FeedbackTargetType;
    title: string;
    content: string;
    sceneId?: string;
  } | null>(null);

  const handleOpenFeedback = (type: FeedbackTargetType, title: string, content: string, sceneId?: string) => {
    setActiveFeedbackTarget({ type, title, content, sceneId });
    setFeedbackModalOpen(true);
  };

  const handleApplyFeedbackRevision = (revisedText: string) => {
    if (!activeFeedbackTarget) return;

    if (activeFeedbackTarget.sceneId) {
      const updatedScenes = project.scenes.map((s) => {
        if (s.id === activeFeedbackTarget.sceneId) {
          if (activeFeedbackTarget.type === 'shot_list') {
            return { ...s, visualPrompt: revisedText };
          }
          return { ...s, visualPrompt: revisedText };
        }
        return s;
      });

      onUpdateProject({
        ...project,
        scenes: updatedScenes,
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handleStyleChange = (stylePreset: StylePreset) => {
    onUpdateProject({
      ...project,
      stylePreset,
      updatedAt: new Date().toISOString(),
    });
  };


  const handleGenerateConceptArt = async (sceneId: string, visualPrompt: string) => {
    setGeneratingImgSceneId(sceneId);
    try {
      const res = await fetch('/api/generate-concept-art', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: visualPrompt,
          stylePreset: project.stylePreset,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate concept image');

      const data = await res.json();

      const updatedScenes = project.scenes.map((sc) => {
        if (sc.id === sceneId) {
          return { ...sc, imageUrl: data.imageUrl };
        }
        return sc;
      });

      onUpdateProject({
        ...project,
        scenes: updatedScenes,
        updatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Error generating concept art:', err);
    } finally {
      setGeneratingImgSceneId(null);
    }
  };

  const handleGenerateShotList = async (scene: Scene) => {
    setGeneratingShotSceneId(scene.id);
    try {
      const res = await fetch('/api/generate-shotlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sceneTitle: scene.title,
          sceneSynopsis: scene.synopsis,
          mood: scene.moodAndTone,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate shot list');

      const shots: ShotItem[] = await res.json();

      const updatedScenes = project.scenes.map((sc) => {
        if (sc.id === scene.id) {
          return { ...sc, shotList: shots };
        }
        return sc;
      });

      onUpdateProject({
        ...project,
        scenes: updatedScenes,
        updatedAt: new Date().toISOString(),
      });
      setExpandedShotSceneId(scene.id);
    } catch (err) {
      console.error('Error generating shot list:', err);
    } finally {
      setGeneratingShotSceneId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar & Style Controls */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-extrabold text-white">Visual Storyboard & Concept Studio</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Multimodal Concept Rendering powered by Gemini & IBM Watsonx AI
          </p>
        </div>

        {/* Style Preset Selector */}
        <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <Palette className="w-4 h-4 text-cyan-400 ml-1" />
          <span className="text-xs text-slate-400 font-medium">Style Preset:</span>
          <select
            value={project.stylePreset}
            onChange={(e) => handleStyleChange(e.target.value as StylePreset)}
            className="bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1 text-xs text-slate-200 font-semibold focus:outline-none focus:border-indigo-500"
          >
            {STYLE_PRESETS.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Storyboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.scenes.map((scene) => {
          const isGeneratingImg = generatingImgSceneId === scene.id;
          const isGeneratingShot = generatingShotSceneId === scene.id;
          const isShotExpanded = expandedShotSceneId === scene.id;

          return (
            <div
              key={scene.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-indigo-500/40 transition-all flex flex-col"
            >
              {/* Scene Frame Image */}
              <div className="relative aspect-video bg-slate-950 overflow-hidden group">
                <img
                  src={scene.imageUrl || 'https://picsum.photos/seed/placeholder/1280/720'}
                  alt={scene.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                {/* Scene Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-slate-950/90 backdrop-blur-md text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-bold">
                    SCENE {scene.sceneNumber}
                  </span>
                  <span className="px-2.5 py-1 bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30 rounded-lg text-[10px] font-semibold">
                    {scene.timeOfDay}
                  </span>
                </div>

                {/* Preview Image Button */}
                {scene.imageUrl && (
                  <button
                    onClick={() => setPreviewModalImg(scene.imageUrl || null)}
                    className="absolute top-3 right-3 p-2 bg-slate-950/80 hover:bg-slate-900 text-slate-300 rounded-lg backdrop-blur-md border border-slate-700/80 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Fullscreen Preview"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}

                {/* Action trigger overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300 bg-slate-950/80 px-2.5 py-1 rounded-lg backdrop-blur-md border border-slate-800 truncate max-w-[200px]">
                    {scene.location}
                  </span>

                  <button
                    id={`generate-concept-art-btn-${scene.id}`}
                    onClick={() => handleGenerateConceptArt(scene.id, scene.visualPrompt)}
                    disabled={isGeneratingImg}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
                  >
                    {isGeneratingImg ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Rendering...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5" />
                        AI Render Concept
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-base text-white">{scene.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{scene.synopsis}</p>
                </div>

                {/* Visual Prompt Info */}
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 italic space-y-1.5">
                  <div className="flex items-center justify-between not-italic">
                    <span className="font-semibold text-indigo-300">Visual Prompt:</span>
                    <button
                      onClick={() =>
                        handleOpenFeedback(
                          'visual_direction',
                          `Scene ${scene.sceneNumber} Visual Direction`,
                          `Visual Prompt: "${scene.visualPrompt}"\nMood/Tone: ${scene.moodAndTone}`,
                          scene.id
                        )
                      }
                      className="text-[10px] bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-semibold flex items-center gap-1 transition-colors"
                    >
                      <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                      Visual Critique
                    </button>
                  </div>
                  <p>"{scene.visualPrompt}"</p>
                </div>

                {/* Shot List Toggle Header */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-slate-200">
                      Shot Direction ({scene.shotList?.length || 0} Shots)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id={`generate-shotlist-btn-${scene.id}`}
                      onClick={() => handleGenerateShotList(scene)}
                      disabled={isGeneratingShot}
                      className="text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      {isGeneratingShot ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      AI Shot Breakdown
                    </button>

                    <button
                      onClick={() =>
                        setExpandedShotSceneId(isShotExpanded ? null : scene.id)
                      }
                      className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      {isShotExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Shot List Breakdown */}
                {isShotExpanded && (
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2.5 text-xs">
                    {scene.shotList && scene.shotList.length > 0 ? (
                      scene.shotList.map((shot, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-indigo-300">
                              Shot #{shot.shotNumber}: {shot.type}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300">{shot.description}</p>
                          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
                            <span className="flex items-center gap-1">
                              <Video className="w-3 h-3 text-cyan-400" />
                              {shot.cameraMovement}
                            </span>
                            <span className="flex items-center gap-1">
                              <SunMedium className="w-3 h-3 text-amber-400" />
                              {shot.lightingSetup}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-3 text-slate-500 text-xs">
                        No camera direction generated yet. Click "AI Shot Breakdown".
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Image Fullscreen Preview Modal */}
      {previewModalImg && (
        <div
          onClick={() => setPreviewModalImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 animate-fadeIn cursor-pointer"
        >
          <div className="max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-2xl border border-slate-800 relative">
            <img
              src={previewModalImg}
              alt="Full Preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Contextual AI Feedback Modal */}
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
