import React from 'react';
import { 
  Sparkles, 
  Film, 
  Layout, 
  Presentation, 
  MessageSquareCode, 
  Activity, 
  ShieldCheck, 
  FolderPlus, 
  ChevronDown,
  Layers,
  Cpu
} from 'lucide-react';
import { Project } from '../types';

export type ActiveTab = 'overview' | 'storyboard' | 'pitchdeck' | 'copilot' | 'telemetry' | 'security';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  projects: Project[];
  activeProject: Project | null;
  onSelectProject: (p: Project) => void;
  onOpenNewProjectModal: () => void;
  watsonxStatus: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  projects,
  activeProject,
  onSelectProject,
  onOpenNewProjectModal,
  watsonxStatus
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <header id="main-studio-header" className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Project Selector */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">AuraCreative</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  IBM Watsonx & Granite
                </span>
              </div>
              <p className="text-xs text-slate-400">Next-Gen Multimodal Creative Suite</p>
            </div>
          </div>

          {/* Active Project Dropdown */}
          <div className="relative">
            <button
              id="project-selector-dropdown-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 rounded-lg text-sm font-medium border border-slate-700/80 transition-all"
            >
              <Layers className="w-4 h-4 text-cyan-400" />
              <span className="max-w-[140px] truncate">{activeProject ? activeProject.title : 'Select Project'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50">
                <div className="text-xs font-semibold text-slate-400 px-3 py-1.5 uppercase tracking-wider">
                  Creative Projects
                </div>
                <div className="max-h-60 overflow-y-auto space-y-1">
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectProject(p);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                        activeProject?.id === p.id 
                          ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/30' 
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate">{p.title}</span>
                      <span className="text-[10px] text-slate-500 shrink-0 ml-2">{p.genre.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-slate-800 mt-2 pt-2">
                  <button
                    id="new-project-btn-from-dropdown"
                    onClick={() => {
                      setDropdownOpen(false);
                      onOpenNewProjectModal();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                    New AI Creative Project
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/80 overflow-x-auto w-full md:w-auto">
          <button
            id="tab-overview-btn"
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Story & Script
          </button>

          <button
            id="tab-storyboard-btn"
            onClick={() => setActiveTab('storyboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'storyboard'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Layout className="w-3.5 h-3.5" />
            Storyboard & Concept Art
          </button>

          <button
            id="tab-pitchdeck-btn"
            onClick={() => setActiveTab('pitchdeck')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'pitchdeck'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Presentation className="w-3.5 h-3.5" />
            Investor Pitch Deck
          </button>

          <button
            id="tab-copilot-btn"
            onClick={() => setActiveTab('copilot')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'copilot'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <MessageSquareCode className="w-3.5 h-3.5 text-cyan-400" />
            AI Co-Pilot
          </button>

          <button
            id="tab-telemetry-btn"
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'telemetry'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            IBM Observability
          </button>

          <button
            id="tab-security-btn"
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'security'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Security & Compliance
          </button>
        </nav>

        {/* IBM Cloud Engine Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-slate-400">IBM Watsonx:</span>
          <span className="text-emerald-400 font-semibold">{watsonxStatus}</span>
        </div>

      </div>
    </header>
  );
};
