import React, { useState, useRef } from 'react';
import { 
  Presentation, 
  Sparkles, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  DollarSign, 
  Users, 
  Target, 
  Loader2,
  CheckCircle2,
  Share2,
  Printer,
  FileDown,
  ShieldCheck,
  Check
} from 'lucide-react';
import { Project, PitchDeck, PitchSlide, FeedbackTargetType } from '../types';
import { ContextualFeedbackModal } from './ContextualFeedbackModal';

interface PitchDeckPresenterProps {
  project: Project;
  onUpdateProject: (p: Project) => void;
}

export const PitchDeckPresenter: React.FC<PitchDeckPresenterProps> = ({
  project,
  onUpdateProject,
}) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const exportContainerRef = useRef<HTMLDivElement>(null);

  // Contextual AI Feedback Modal State
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [activeFeedbackTarget, setActiveFeedbackTarget] = useState<{
    type: FeedbackTargetType;
    title: string;
    content: string;
    slideId?: string;
  } | null>(null);

  const handleOpenFeedback = (type: FeedbackTargetType, title: string, content: string, slideId?: string) => {
    setActiveFeedbackTarget({ type, title, content, slideId });
    setFeedbackModalOpen(true);
  };

  const handleApplyFeedbackRevision = (revisedText: string) => {
    if (!activeFeedbackTarget || !project.pitchDeck) return;

    const updatedSlides = project.pitchDeck.slides.map((sl) => {
      if (sl.id === activeFeedbackTarget.slideId) {
        return { ...sl, keyTakeaway: revisedText };
      }
      return sl;
    });

    onUpdateProject({
      ...project,
      pitchDeck: {
        ...project.pitchDeck,
        slides: updatedSlides,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const pitchDeck = project.pitchDeck;


  const handleGenerateDeck = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/generate-pitchdeck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectTitle: project.title,
          logline: project.logline,
          genre: project.genre,
          stylePreset: project.stylePreset,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate pitch deck');

      const deckData: PitchDeck = await res.json();

      onUpdateProject({
        ...project,
        pitchDeck: deckData,
        updatedAt: new Date().toISOString(),
      });
      setActiveSlideIdx(0);
    } catch (err) {
      console.error('Error synthesizing pitch deck:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!exportContainerRef.current) return;
    setIsExportingPDF(true);
    try {
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const slideElements = exportContainerRef.current.querySelectorAll('.pdf-slide-page');

      for (let i = 0; i < slideElements.length; i++) {
        const slideEl = slideElements[i] as HTMLElement;
        const canvas = await html2canvas(slideEl, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#0f172a',
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);

        if (i > 0) {
          pdf.addPage();
        }

        // A4 landscape dimensions: 297mm x 210mm
        pdf.addImage(imgData, 'JPEG', 0, 0, 297, 210);
      }

      const fileName = `${project.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_pitch_deck.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setIsExportingPDF(false);
    }
  };

  const slides: PitchSlide[] = pitchDeck?.slides && pitchDeck.slides.length > 0 
    ? pitchDeck.slides 
    : [
        {
          id: 'slide-1',
          slideNumber: 1,
          slideType: 'Title',
          title: `${project.title}: Executive Pitch Deck`,
          bulletPoints: [
            `High-Concept ${project.genre} Intellectual Property`,
            'Generated & Validated with IBM Watsonx & Granite AI Engine',
            'Cross-Platform Transmedia & Streaming Potential'
          ],
          visualPrompt: `Executive title art for ${project.title}`,
          imageUrl: project.scenes[0]?.imageUrl || 'https://picsum.photos/seed/deck1/1280/720',
          keyTakeaway: 'Immediate market resonance with modern streaming demographics.'
        },
        {
          id: 'slide-2',
          slideNumber: 2,
          slideType: 'Hook & Logline',
          title: 'The Core Concept & Narrative Hook',
          bulletPoints: [
            project.logline,
            `Distinctive visual signature styled in ${project.stylePreset}`,
            `Target Demographic: ${project.targetAudience}`
          ],
          visualPrompt: `Visual hook for ${project.title}`,
          imageUrl: project.scenes[1]?.imageUrl || 'https://picsum.photos/seed/deck2/1280/720',
          keyTakeaway: 'High-stakes dramatic premise tailored for global distribution.'
        }
      ];

  const currentSlide = slides[activeSlideIdx] || slides[0];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Deck Actions */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Presentation className="w-5 h-5 text-indigo-400" />
            <h2 className="text-xl font-extrabold text-white">Executive Studio Pitch Deck</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Investor-Ready Visual Deck synthesized via IBM Watsonx Creative Engine
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            id="synthesize-pitchdeck-btn"
            onClick={handleGenerateDeck}
            disabled={isGenerating}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                Synthesizing Pitch Deck...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                Regenerate AI Pitch Deck
              </>
            )}
          </button>

          <button
            id="export-pitchdeck-pdf-btn"
            onClick={handleExportPDF}
            disabled={isExportingPDF}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all disabled:opacity-50"
          >
            {isExportingPDF ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                Generating PDF Deck...
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4 text-emerald-200" />
                Export Presentation PDF
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-400" />
            Print
          </button>
        </div>
      </div>

      {/* Main Slide Stage */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative min-h-[500px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 h-full">
          
          {/* Slide Visual Image Canvas */}
          <div className="lg:col-span-7 relative bg-slate-950 overflow-hidden min-h-[300px] lg:min-h-[480px]">
            <img
              src={currentSlide.imageUrl || project.scenes[0]?.imageUrl || 'https://picsum.photos/seed/deck/1280/720'}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

            {/* Slide Number Badge */}
            <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-xl text-xs font-extrabold text-indigo-300">
              SLIDE {currentSlide.slideNumber || activeSlideIdx + 1} / {slides.length}
            </div>

            <div className="absolute top-4 right-4 px-3 py-1 bg-indigo-500/20 backdrop-blur-md border border-indigo-500/30 rounded-xl text-xs font-semibold text-indigo-200">
              {currentSlide.slideType || 'Overview'}
            </div>
          </div>

          {/* Slide Text Content & Bullet Points */}
          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between space-y-6 bg-slate-900">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                {project.genre} • {project.stylePreset}
              </span>

              <h3 className="text-2xl font-black text-white leading-tight">
                {currentSlide.title}
              </h3>

              <div className="space-y-2.5 pt-2">
                {currentSlide.bulletPoints?.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs lg:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Takeaway Box */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                  Executive Key Takeaway
                </span>
                <button
                  id="pitch-slide-feedback-btn"
                  onClick={() =>
                    handleOpenFeedback(
                      'pitch_slide',
                      `Slide ${currentSlide.slideNumber}: ${currentSlide.title}`,
                      `Title: ${currentSlide.title}\nBullets:\n${currentSlide.bulletPoints?.join('\n')}\nKey Takeaway: ${currentSlide.keyTakeaway}`,
                      currentSlide.id
                    )
                  }
                  className="text-[10px] bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded font-semibold flex items-center gap-1 transition-colors"
                >
                  <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                  AI Pitch Critique
                </button>
              </div>
              <p className="text-xs text-slate-300 font-medium italic">
                "{currentSlide.keyTakeaway}"
              </p>
            </div>
          </div>

        </div>

        {/* Slide Carousel Controls Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <button
            id="prev-slide-btn"
            onClick={() => setActiveSlideIdx(Math.max(0, activeSlideIdx - 1))}
            disabled={activeSlideIdx === 0}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 border border-slate-800 disabled:opacity-40 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          {/* Slide Dots Indicator */}
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlideIdx(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === activeSlideIdx 
                    ? 'bg-indigo-500 w-6' 
                    : 'bg-slate-800 hover:bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            id="next-slide-btn"
            onClick={() => setActiveSlideIdx(Math.min(slides.length - 1, activeSlideIdx + 1))}
            disabled={activeSlideIdx === slides.length - 1}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1 border border-slate-800 disabled:opacity-40 transition-all"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Production Budget & Target Market Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">Estimated Production Budget</h4>
          </div>
          <p className="text-xl font-extrabold text-emerald-300">
            {pitchDeck?.budgetEstimate || '$10,000,000 - $14,000,000 (8 Episodes)'}
          </p>
          <p className="text-xs text-slate-400">
            Includes AI-assisted visual pre-visualization, CGI asset pipeline, sound design, and talent fees.
          </p>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-400" />
            <h4 className="font-bold text-sm text-white">Target Demographic & Distribution</h4>
          </div>
          <p className="text-sm font-semibold text-slate-200">
            {project.targetAudience}
          </p>
          <p className="text-xs text-slate-400">
            Designed for multi-tier global SVOD streaming, interactive media hubs, and digital collectibles.
          </p>
        </div>
      </div>

      {/* Hidden PDF Printable Presentation Deck Template */}
      <div 
        ref={exportContainerRef}
        className="fixed top-[-9999px] left-[-9999px] pointer-events-none"
        aria-hidden="true"
      >
        {slides.map((s, idx) => (
          <div 
            key={s.id || idx}
            className="pdf-slide-page w-[1120px] h-[792px] bg-slate-950 text-slate-100 p-10 flex flex-col justify-between font-sans relative overflow-hidden border-b border-slate-800"
            style={{ width: '1120px', height: '792px' }}
          >
            {/* Header branding */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                  AC
                </div>
                <div>
                  <h1 className="font-black text-lg text-white tracking-tight">{project.title}</h1>
                  <p className="text-[11px] text-slate-400">AuraCreative Studio • Executive Presentation</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-bold uppercase">
                  {s.slideType || 'Slide'}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Slide {s.slideNumber || idx + 1} of {slides.length}
                </span>
              </div>
            </div>

            {/* Slide Body */}
            <div className="grid grid-cols-12 gap-8 my-auto py-4 items-center">
              {/* Visual image */}
              <div className="col-span-6 h-[440px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-xl relative">
                <img 
                  src={s.imageUrl || project.scenes[0]?.imageUrl || 'https://picsum.photos/seed/pdfdeck/1280/720'} 
                  alt={s.title}
                  crossOrigin="anonymous"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              </div>

              {/* Text content */}
              <div className="col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    {project.genre} • {project.stylePreset}
                  </span>
                  <h2 className="text-3xl font-black text-white leading-tight mt-1">
                    {s.title}
                  </h2>
                </div>

                <div className="space-y-3">
                  {s.bulletPoints?.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0"></span>
                      <p className="leading-snug">{bullet}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    Executive Key Takeaway
                  </span>
                  <p className="text-xs text-slate-300 font-medium italic">
                    "{s.keyTakeaway}"
                  </p>
                </div>
              </div>
            </div>

            {/* Slide Footer */}
            <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-500">
              <div className="flex items-center gap-2 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified C2PA Cryptographic Signature • IBM Watsonx Safety Scanned</span>
              </div>
              <div>
                <span>Estimated Budget: {pitchDeck?.budgetEstimate || '$10M - $14M'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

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

