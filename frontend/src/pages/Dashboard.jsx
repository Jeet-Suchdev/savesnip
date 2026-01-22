import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/layout/Sidebar';
import MainPanel from '../components/layout/MainPanel';
import EditorPanel from '../components/layout/EditorPanel';
import { snippetsAPI, projectsAPI } from '../services/api';
import { Moon, Sun, LogOut, Code2 } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { toggleTheme, theme } = useTheme();
  const [projects, setProjects] = useState([]);
  const [snippets, setSnippets] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSnippet, setSelectedSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    loadProjects();
    loadSnippets();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectsAPI.getAll();
      setProjects(response.data.data.projects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const loadSnippets = async (projectId = null) => {
    try {
      setLoading(true);
      const params = projectId ? { project_id: projectId } : {};
      const response = await snippetsAPI.getAll(params);
      setSnippets(response.data.data.snippets);
    } catch (error) {
      console.error('Failed to load snippets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectSelect = (project) => {
    if (project === null) {
      // Personal snippets
      setSelectedProject(null);
      loadSnippets();
    } else {
      setSelectedProject(project);
      loadSnippets(project.id);
    }
    setSelectedSnippet(null);
  };

  const handleSnippetSelect = (snippet) => {
    setSelectedSnippet(snippet);
  };

  const handleSnippetSave = async (snippetData) => {
    try {
      if (selectedSnippet) {
        // Update existing snippet
        await snippetsAPI.update(selectedSnippet.id, snippetData);
      } else {
        // Create new snippet
        const data = {
          ...snippetData,
          project_id: selectedProject?.id || null
        };
        await snippetsAPI.create(data);
      }
      // Reload snippets
      loadSnippets(selectedProject?.id);
    } catch (error) {
      console.error('Failed to save snippet:', error);
      throw error;
    }
  };

  const handleSnippetDelete = async (snippetId) => {
    try {
      await snippetsAPI.delete(snippetId);
      setSelectedSnippet(null);
      loadSnippets(selectedProject?.id);
    } catch (error) {
      console.error('Failed to delete snippet:', error);
    }
  };

  const handleNewSnippet = () => {
    setSelectedSnippet(null);
    setResetKey(prev => prev + 1); // Force EditorPanel to remount
  };

  return (
    <div className="h-screen flex flex-col bg-background text-zinc-100 overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-white/5 bg-surface/30 backdrop-blur-md flex items-center justify-between px-4 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold tracking-tight">SaveSnip</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-zinc-400">
            {user?.name}
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <button 
            onClick={toggleTheme} 
            className="p-2 hover:bg-white/5 rounded-lg transition-colors text-zinc-400 hover:text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button 
            onClick={logout} 
            className="p-2 hover:bg-white/5 rounded-lg transition-colors text-zinc-400 hover:text-white"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          projects={projects}
          selectedProject={selectedProject}
          onProjectSelect={handleProjectSelect}
          onProjectsChange={loadProjects}
        />
        <MainPanel
          snippets={snippets}
          selectedSnippet={selectedSnippet}
          onSnippetSelect={handleSnippetSelect}
          onNewSnippet={handleNewSnippet}
          loading={loading}
        />
        <EditorPanel
          key={resetKey}
          snippet={selectedSnippet}
          onSave={handleSnippetSave}
          onDelete={handleSnippetDelete}
        />
      </div>
    </div>
  );
}
