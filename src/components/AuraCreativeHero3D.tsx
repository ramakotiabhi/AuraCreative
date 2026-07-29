import React, { useRef, useEffect, useState } from 'react';
import { 
  Sparkles, 
  Box, 
  Layers, 
  Wand2, 
  Play, 
  Cpu, 
  Film, 
  Zap, 
  Shield, 
  Activity,
  Maximize2,
  X,
  RotateCcw,
  Volume2,
  VolumeX,
  Camera
} from 'lucide-react';

interface AuraCreativeHero3DProps {
  onStartProject?: () => void;
  onRunAudit?: () => void;
  genre?: string;
  stylePreset?: string;
}

export const AuraCreativeHero3D: React.FC<AuraCreativeHero3DProps> = ({
  onStartProject,
  onRunAudit,
  genre = 'Sci-Fi Cyberpunk',
  stylePreset = 'Cinematic Photorealistic'
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theaterCanvasRef = useRef<HTMLCanvasElement>(null);

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showTheaterModal, setShowTheaterModal] = useState(false);
  const [cameraZoom, setCameraZoom] = useState(1.0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Mouse tilt effect for 3D card perspective
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -12; // Max 12deg tilt
    const rY = ((x - centerX) / centerX) * 12;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  // Reusable 3D Motion Graphics Cinematic Engine Renderer
  const setup3DCinematicEngine = (targetCanvas: HTMLCanvasElement, isTheaterMode = false) => {
    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return () => {};

    let animationFrameId: number;
    let width = (targetCanvas.width = targetCanvas.parentElement?.clientWidth || 800);
    let height = (targetCanvas.height = targetCanvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!targetCanvas || !targetCanvas.parentElement) return;
      width = targetCanvas.width = targetCanvas.parentElement.clientWidth;
      height = targetCanvas.height = targetCanvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Volumetric fog & crystal particles
    const fogParticles = Array.from({ length: 65 }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 600 + 50,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      vz: (Math.random() - 0.5) * 1.2,
      radius: Math.random() * 3 + 1,
      color: Math.random() > 0.4 ? '#a855f7' : Math.random() > 0.5 ? '#22d3ee' : '#818cf8',
    }));

    // Neural light tendril nodes around AI core
    const neuralNodes = Array.from({ length: 18 }).map((_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      radius: Math.random() * 60 + 70,
      speed: (Math.random() - 0.5) * 0.02 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }));

    // Floating UI Glass Panels
    const panels = [
      { x: -180, y: -90, z: 120, rotY: -0.2, title: 'ACT I: VECTOR WIREFRAME', subtitle: 'Cyberpunk Narrative Structure' },
      { x: 180, y: 80, z: 180, rotY: 0.25, title: 'ACT II: STORYBOARD ART', subtitle: 'Neon Atmospheric Cinematics' },
      { x: -210, y: 100, z: 220, rotY: -0.15, title: 'CHARACTER BIBLE', subtitle: 'IBM Watsonx Psych Metrics' },
    ];

    let time = 0;
    let cameraZPush = 0;

    const project3D = (x: number, y: number, z: number, localZoom = 1.0) => {
      const fov = 400;
      const totalZ = z + 350 + cameraZPush;
      const scale = (fov / Math.max(1, totalZ)) * localZoom;
      return {
        x: x * scale + width / 2,
        y: y * scale + height / 2,
        scale,
      };
    };

    const render = () => {
      time += 0.015;
      cameraZPush = Math.sin(time * 0.4) * 25; // Slow smooth camera push-in

      ctx.clearRect(0, 0, width, height);

      // Deep navy background with subtle radial glow
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(0.6, '#090d16');
      bgGrad.addColorStop(1, '#030712');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Volumetric Fog & Crystal Particles
      fogParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        if (p.z < 50 || p.z > 800) p.vz *= -1;

        const proj = project3D(p.x - width / 2, p.y - height / 2, p.z);
        const alpha = Math.max(0.05, (1 - p.z / 800) * 0.7);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, p.radius * proj.scale * 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Center Luminous AI Crystal Core with Pulsing Violet Neural Light Tendrils
      const coreX = 0;
      const coreY = -10;
      const coreZ = 100;
      const coreProj = project3D(coreX, coreY, coreZ);

      // Outer Pulsing Glow
      const pulseRadius = (Math.sin(time * 2) * 8 + 45) * coreProj.scale;
      const coreGrad = ctx.createRadialGradient(coreProj.x, coreProj.y, 5, coreProj.x, coreProj.y, pulseRadius * 2);
      coreGrad.addColorStop(0, 'rgba(168, 85, 247, 0.9)');
      coreGrad.addColorStop(0.4, 'rgba(99, 102, 241, 0.5)');
      coreGrad.addColorStop(0.8, 'rgba(34, 211, 238, 0.2)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(coreProj.x, coreProj.y, pulseRadius * 2, 0, Math.PI * 2);
      ctx.fill();

      // Neural Light Tendrils radiating from Core
      ctx.lineWidth = 1.8 * coreProj.scale;
      neuralNodes.forEach((node) => {
        node.angle += node.speed;
        const radius = node.radius + Math.sin(time * 3 + node.phase) * 15;
        const tx = coreX + Math.cos(node.angle) * radius;
        const ty = coreY + Math.sin(node.angle) * radius;
        const nodeProj = project3D(tx, ty, coreZ);

        ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
        ctx.beginPath();
        ctx.moveTo(coreProj.x, coreProj.y);
        ctx.bezierCurveTo(
          coreProj.x + Math.cos(node.angle + 0.5) * radius * 0.5,
          coreProj.y + Math.sin(node.angle + 0.5) * radius * 0.5,
          nodeProj.x - 10,
          nodeProj.y - 10,
          nodeProj.x,
          nodeProj.y
        );
        ctx.stroke();

        // Node Crystal Sparkle
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(nodeProj.x, nodeProj.y, 3 * coreProj.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Levitating Sleek Glass UI Panels with Vector Wireframes
      panels.forEach((panel, idx) => {
        const floatY = panel.y + Math.sin(time * 1.5 + idx) * 12;
        const proj = project3D(panel.x, floatY, panel.z);

        const pWidth = 140 * proj.scale;
        const pHeight = 85 * proj.scale;

        // Glass Panel Box
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.roundRect(proj.x - pWidth / 2, proj.y - pHeight / 2, pWidth, pHeight, 10 * proj.scale);
        ctx.fill();
        ctx.stroke();

        // Abstract Vector Wireframe Morphing into Cyberpunk Art
        ctx.strokeStyle = idx % 2 === 0 ? 'rgba(99, 102, 241, 0.7)' : 'rgba(34, 211, 238, 0.7)';
        ctx.lineWidth = 1;

        const gridStep = 12 * proj.scale;
        for (let gx = -pWidth / 2 + 10; gx < pWidth / 2 - 10; gx += gridStep) {
          ctx.beginPath();
          ctx.moveTo(proj.x + gx, proj.y - pHeight / 2 + 10);
          ctx.lineTo(proj.x + gx + Math.sin(time * 2 + gx) * 4, proj.y + pHeight / 2 - 25);
          ctx.stroke();
        }

        // Panel Title Text
        ctx.fillStyle = '#e2e8f0';
        ctx.font = `bold ${Math.max(8, 9 * proj.scale)}px sans-serif`;
        ctx.fillText(panel.title, proj.x - pWidth / 2 + 8 * proj.scale, proj.y + pHeight / 2 - 10 * proj.scale);
      });

      // 4. Floating 3D Typography: "AURA CREATIVE"
      const titleProj = project3D(0, isTheaterMode ? -70 : -45, 80);
      ctx.textAlign = 'center';
      ctx.font = `black ${Math.max(16, (isTheaterMode ? 28 : 20) * titleProj.scale)}px sans-serif`;

      // Electric Cyan Neon Edge Lighting & Shadow Glow
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ffffff';
      ctx.fillText('AURA CREATIVE', titleProj.x, titleProj.y);

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2 * titleProj.scale;
      ctx.strokeText('AURA CREATIVE', titleProj.x, titleProj.y);
      ctx.shadowBlur = 0; // Reset shadow

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  };

  // Setup inline card background engine
  useEffect(() => {
    if (canvasRef.current) {
      return setup3DCinematicEngine(canvasRef.current, false);
    }
  }, []);

  // Setup fullscreen theater mode engine when opened
  useEffect(() => {
    if (showTheaterModal && theaterCanvasRef.current) {
      return setup3DCinematicEngine(theaterCanvasRef.current, true);
    }
  }, [showTheaterModal]);

  return (
    <div className="w-full relative py-2 my-2">
      {/* Main Hero Container with 3D Spatial Perspective */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="relative bg-slate-950/90 border border-slate-800 rounded-3xl p-6 lg:p-8 overflow-hidden shadow-[0_20px_50px_rgba(79,70,229,0.25)] group"
      >
        {/* Animated 3D HTML5 Canvas Layer */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 pointer-events-none z-0 opacity-80"
        />

        {/* Dynamic Light Flares */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

        {/* Content Container with 3D Depth Layering */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Text Block */}
          <div 
            style={{ transform: 'translateZ(40px)', transformStyle: 'preserve-3d' }}
            className="space-y-4 max-w-2xl text-left"
          >
            {/* 3D Animated Branding Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-indigo-600/30 via-blue-600/30 to-cyan-500/30 border border-indigo-500/40 rounded-full shadow-lg shadow-indigo-600/20">
                <Box className="w-4 h-4 text-cyan-300 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-200 to-purple-300 uppercase">
                  AuraCreative 3D Engine
                </span>
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                Watsonx Granite Active
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-none">
              <span className="block text-slate-100">Next-Gen Multimodal</span>
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(99,102,241,0.4)]">
                AI Storytelling Studio
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              Transform raw narrative ideas into full Hollywood pitch bibles, 3D concept art, formatted screenplays, and real-time audio table reads powered by IBM Watsonx and Google Gemini models.
            </p>

            {/* Quick Interactive Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-start-3d-project-btn"
                onClick={onStartProject}
                className="px-5 py-3 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-2xl text-xs font-black flex items-center gap-2 shadow-xl shadow-indigo-600/30 transition-all transform hover:scale-105"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Launch New AI Project</span>
              </button>

              <button
                id="hero-play-3d-title-sequence-btn"
                onClick={() => setShowTheaterModal(true)}
                className="px-4 py-3 bg-cyan-950/80 hover:bg-cyan-900/90 text-cyan-300 border border-cyan-500/40 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/10"
              >
                <Play className="w-4 h-4 text-cyan-300 fill-cyan-300" />
                <span>Play 3D Title Sequence</span>
              </button>

              <button
                id="hero-run-3d-audit-btn"
                onClick={onRunAudit}
                className="px-4 py-3 bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all transform hover:scale-105"
              >
                <Wand2 className="w-4 h-4 text-amber-400" />
                <span>Script Doctor</span>
              </button>
            </div>
          </div>

          {/* Right Floating 3D Matrix Card */}
          <div 
            style={{ transform: 'translateZ(70px)', transformStyle: 'preserve-3d' }}
            className="w-full lg:w-72 shrink-0 bg-slate-900/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-4 shadow-2xl relative space-y-3"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Aura Studio Matrix</span>
              </div>
              <button
                onClick={() => setShowTheaterModal(true)}
                className="p-1 text-slate-400 hover:text-cyan-300 transition-colors"
                title="Expand 3D Theater Mode"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Status Hologram Indicators */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 bg-slate-950/80 rounded-xl border border-slate-800">
                <span className="text-slate-400 text-[11px]">3D Motion Engine</span>
                <span className="text-cyan-300 font-mono font-bold text-[11px]">Octane Particle</span>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-950/80 rounded-xl border border-slate-800">
                <span className="text-slate-400 text-[11px]">Render Engine</span>
                <span className="text-indigo-300 font-mono font-bold text-[11px]">Gemini 3.6 Flash</span>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-950/80 rounded-xl border border-slate-800">
                <span className="text-slate-400 text-[11px]">Security Provenance</span>
                <span className="text-emerald-400 font-mono font-bold text-[11px]">C2PA Encrypted</span>
              </div>
            </div>

            <div className="p-2.5 bg-gradient-to-r from-indigo-950/60 to-purple-950/60 border border-indigo-500/20 rounded-xl text-[11px] text-indigo-200 flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Hover canvas to interact with 3D spatial perspective</span>
            </div>
          </div>

        </div>
      </div>

      {/* Fullscreen 3D Motion Title Sequence Modal */}
      {showTheaterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl animate-fadeIn">
          <div className="relative w-full max-w-6xl h-[85vh] bg-slate-950 border border-indigo-500/40 rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            
            {/* Modal Canvas Title Bar */}
            <div className="absolute top-0 left-0 right-0 z-20 p-6 flex items-center justify-between bg-gradient-to-b from-slate-950 via-slate-950/80 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/20">
                  <Film className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                    AURA CREATIVE: 3D Motion Title Sequence
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-mono">
                      OCTANE RENDER
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Luminous AI Core • Levitating Glass UI Panels • Neon Electric Cyan 3D Typography
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowTheaterModal(false)}
                  className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 3D Motion Graphics Canvas Stage */}
            <div className="relative w-full h-full flex-1">
              <canvas 
                ref={theaterCanvasRef} 
                className="w-full h-full block"
              />
            </div>

            {/* Bottom Controls Bar */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 z-20">
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                  <Camera className="w-4 h-4 text-cyan-400" />
                  Camera Push-In Mode
                </span>
                <span>•</span>
                <span className="text-slate-400">Deep Navy Volumetric Fog</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowTheaterModal(false)}
                  className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 transition-all"
                >
                  Enter Studio Workspace
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

