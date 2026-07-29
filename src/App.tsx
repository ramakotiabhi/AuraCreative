import React, { useState, useEffect } from 'react';
import { Navbar, ActiveTab } from './components/Navbar';
import { ProjectOverview } from './components/ProjectOverview';
import { StoryboardCanvas } from './components/StoryboardCanvas';
import { PitchDeckPresenter } from './components/PitchDeckPresenter';
import { CopilotChatDrawer } from './components/CopilotChatDrawer';
import { CloudObservabilityDashboard } from './components/CloudObservabilityDashboard';
import { SecurityCompliancePanel } from './components/SecurityCompliancePanel';
import { NewProjectModal } from './components/NewProjectModal';
import { Project } from './types';
import { loadProjects, saveProjects } from './utils/storage';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [copilotInitialPrompt, setCopilotInitialPrompt] = useState<string | undefined>(undefined);
  const [watsonxStatus, setWatsonxStatus] = useState<string>('ONLINE (Granite 3.0)');

  // Initialize projects on mount
  useEffect(() => {
    const loaded = loadProjects();
    setProjects(loaded);
    if (loaded.length > 0) {
      setActiveProject(loaded[0]);
    }
  }, []);

  // Save projects whenever they change
  const handleUpdateProject = (updated: Project) => {
    const updatedList = projects.map((p) => (p.id === updated.id ? updated : p));
    setProjects(updatedList);
    setActiveProject(updated);
    saveProjects(updatedList);
  };

  const handleCreatedProject = (newProject: Project) => {
    const updatedList = [newProject, ...projects];
    setProjects(updatedList);
    setActiveProject(newProject);
    saveProjects(updatedList);
    setActiveTab('overview');
  };

  const handleOpenCopilotWithPrompt = (promptText: string) => {
    setCopilotInitialPrompt(promptText);
    setActiveTab('copilot');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        projects={projects}
        activeProject={activeProject}
        onSelectProject={setActiveProject}
        onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
        watsonxStatus={watsonxStatus}
      />

      {/* Main Workspace Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        {activeProject ? (
          <>
            {activeTab === 'overview' && (
              <ProjectOverview
                project={activeProject}
                onUpdateProject={handleUpdateProject}
                onOpenCopilotWithPrompt={handleOpenCopilotWithPrompt}
              />
            )}

            {activeTab === 'storyboard' && (
              <StoryboardCanvas
                project={activeProject}
                onUpdateProject={handleUpdateProject}
              />
            )}

            {activeTab === 'pitchdeck' && (
              <PitchDeckPresenter
                project={activeProject}
                onUpdateProject={handleUpdateProject}
              />
            )}

            {activeTab === 'copilot' && (
              <CopilotChatDrawer
                project={activeProject}
                initialPrompt={copilotInitialPrompt}
              />
            )}

            {activeTab === 'telemetry' && <CloudObservabilityDashboard />}

            {activeTab === 'security' && <SecurityCompliancePanel />}
          </>
        ) : (
          <div className="text-center py-20 space-y-4">
            <h2 className="text-2xl font-bold text-white">No Creative Projects Loaded</h2>
            <p className="text-xs text-slate-400">Create a new project using IBM Bob AI Generator.</p>
            <button
              onClick={() => setIsNewProjectModalOpen(true)}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold"
            >
              Start New Creative Project
            </button>
          </div>
        )}
      </main>

      {/* New Project AI Generator Modal */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreated={handleCreatedProject}
      />

      {/* Footer / Status Bar */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 px-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>AuraCreative Studio v1.0 • Built with IBM Bob, Watsonx, Granite & Gemini Multimodal Pipeline</span>
        </div>
        <div>
          <span>July Challenge Submission • IBM Cloud Engine Ready</span>
        </div>
      </footer>
    </div>
  );
}
