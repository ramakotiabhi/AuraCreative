import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Zap, 
  Wand2, 
  Check, 
  RotateCcw, 
  Bot, 
  Loader2,
  Lightbulb,
  MessageSquare,
  BarChart2
} from 'lucide-react';
import { 
  Project, 
  FeedbackTargetType, 
  FeedbackFocus, 
  ContextualFeedbackResult 
} from '../types';

interface ContextualFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: FeedbackTargetType;
  targetTitle: string;
  targetContent: string | object;
  project: Project;
  onApplyRevision?: (revisedText: string) => void;
}

export const ContextualFeedbackModal: React.FC<ContextualFeedbackModalProps> = ({
  isOpen,
  onClose,
  targetType,
  targetTitle,
  targetContent,
  project,
  onApplyRevision,
}) => {
  const [selectedFocus, setSelectedFocus] = useState<FeedbackFocus>('comprehensive');
  const [isLoading, setIsLoading] = useState(false);
  const [feedbackResult, setFeedbackResult] = useState<ContextualFeedbackResult | null>(null);
  const [isApplied, setIsApplied] = useState(false);

  if (!isOpen) return null;

  const contentString = typeof targetContent === 'string' 
    ? targetContent 
    : JSON.stringify(targetContent, null, 2);

  const handleFetchFeedback = async () => {
    setIsLoading(true);
    setIsApplied(false);
    try {
      const res = await fetch('/api/contextual-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType,
          targetContent: contentString,
          projectTitle: project.title,
          genre: project.genre,
          stylePreset: project.stylePreset,
          focus: selectedFocus,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate feedback');

      const data: ContextualFeedbackResult = await res.json();
      setFeedbackResult(data);
    } catch (e) {
      console.error('Error fetching contextual feedback:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (feedbackResult?.suggestedRevision && onApplyRevision) {
      onApplyRevision(feedbackResult.suggestedRevision);
      setIsApplied(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  const focusOptions: { id: FeedbackFocus; label: string; desc: string }[] = [
    { id: 'comprehensive', label: '360° Studio Audit', desc: 'Overall story arc, emotional resonance & structural clarity' },
    { id: 'dramatic_stakes', label: 'Dramatic Stakes', desc: 'Sharpen conflicts, internal dilemmas & tension' },
    { id: 'dialogue_doctor', label: 'Dialogue Doctor', desc: 'Enhance subtext, natural cadence & voice distinction' },
    { id: 'pacing_and_rhythm', label: 'Pacing & Rhythm', desc: 'Optimize narrative momentum & scene transitions' },
    { id: 'market_appeal', label: 'Market & Demographic', desc: 'Target streaming platform fit & audience resonance' },
    { id: 'visual_direction', label: 'Visual Atmosphere', desc: 'Cinematography, color mood & spatial depth' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {targetType.replace('_', ' ')}
                </span>
                <span className="text-xs text-slate-400">• {project.genre}</span>
              </div>
              <h2 className="text-lg font-extrabold text-white">
                Contextual AI Feedback: {targetTitle}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 scrollbar-thin scrollbar-thumb-slate-800">
          
          {/* Target Content Snippet Preview */}
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
              Target Element Selected
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap max-h-32 overflow-y-auto pr-1">
              {contentString}
            </p>
          </div>

          {/* Focus Selection Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Select AI Evaluation Focus
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {focusOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedFocus(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedFocus === opt.id
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-600/10'
                      : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <p className="text-xs font-bold">{opt.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Trigger Analysis Button */}
          {!feedbackResult && (
            <div className="pt-2">
              <button
                id="run-contextual-analysis-btn"
                onClick={handleFetchFeedback}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/20 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing Asset with Watsonx & Granite Engine...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-cyan-300" />
                    <span>Run Contextual AI Analysis</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Analysis Feedback Results View */}
          {feedbackResult && (
            <div className="space-y-6 pt-2 animate-fadeIn">
              
              {/* Overall Score Banner */}
              <div className="p-5 bg-gradient-to-r from-slate-950 via-indigo-950/60 to-slate-950 border border-indigo-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex flex-col items-center justify-center text-indigo-300 font-black text-2xl shadow-inner">
                    <span>{feedbackResult.overallScore}</span>
                    <span className="text-[9px] font-bold text-indigo-400 uppercase">/ 100</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      Studio Executive Index Score
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] rounded font-extrabold uppercase">
                        High Potential
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Contextual AI evaluation based on {selectedFocus.replace('_', ' ')} metrics.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleFetchFeedback}
                  disabled={isLoading}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
                  Re-analyze
                </button>
              </div>

              {/* Sub-Score Breakdown Meters */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />
                  Performance Metrics
                </span>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="flex items-center justify-between text-slate-300 font-semibold mb-1">
                      <span>Clarity & Hook</span>
                      <span className="text-indigo-300">{feedbackResult.scoreBreakdown?.clarityAndHook || 90}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${feedbackResult.scoreBreakdown?.clarityAndHook || 90}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-slate-300 font-semibold mb-1">
                      <span>Emotional Impact</span>
                      <span className="text-cyan-300">{feedbackResult.scoreBreakdown?.emotionalResonance || 85}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${feedbackResult.scoreBreakdown?.emotionalResonance || 85}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-slate-300 font-semibold mb-1">
                      <span>Dramatic Conflict</span>
                      <span className="text-amber-300">{feedbackResult.scoreBreakdown?.dramaticConflict || 88}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${feedbackResult.scoreBreakdown?.dramaticConflict || 88}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-slate-300 font-semibold mb-1">
                      <span>Pacing & Rhythm</span>
                      <span className="text-emerald-300">{feedbackResult.scoreBreakdown?.pacingAndFlow || 89}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${feedbackResult.scoreBreakdown?.pacingAndFlow || 89}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Strengths & Constructive Critiques */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Key Strengths
                  </span>
                  <div className="space-y-2 pt-1">
                    {feedbackResult.strengths?.map((s, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5"></span>
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Critiques */}
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Areas for Elevation
                  </span>
                  <div className="space-y-2 pt-1">
                    {feedbackResult.critiques?.map((c, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5"></span>
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Suggested AI Revision Box with Apply Button */}
              {feedbackResult.suggestedRevision && (
                <div className="p-5 bg-indigo-950/30 border border-indigo-500/40 rounded-2xl space-y-3 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                      <Wand2 className="w-4 h-4 text-cyan-300" />
                      Suggested AI Revised Version
                    </span>

                    {onApplyRevision && (
                      <button
                        id="apply-ai-revision-btn"
                        onClick={handleApply}
                        disabled={isApplied}
                        className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
                          isApplied 
                            ? 'bg-emerald-600 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Revision Applied!
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                            Apply Revision to Project
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <p className="text-xs lg:text-sm text-slate-100 font-medium leading-relaxed bg-slate-950/90 p-4 rounded-xl border border-slate-800">
                    "{feedbackResult.suggestedRevision}"
                  </p>
                </div>
              )}

              {/* Actionable Tips */}
              {feedbackResult.actionableTips && (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                    Actionable Creative Recommendations
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {feedbackResult.actionableTips.map((tip, idx) => (
                      <div key={idx} className="p-2.5 bg-slate-900 border border-slate-800/80 rounded-xl text-xs text-slate-300">
                        {tip}
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
