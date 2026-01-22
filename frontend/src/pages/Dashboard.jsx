import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import Sidebar from '../components/layout/Sidebar';
import MainPanel from '../components/layout/MainPanel';
import EditorPanel from '../components/layout/EditorPanel';
import { snippetsAPI, projectsAPI } from '../services/api';
import './Dashboard.css';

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
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>SaveSnip</h1>
        </div>
        <div className="header-right">
          <button onClick={toggleTheme} className="btn-icon" title="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <span className="user-name">{user?.name}</span>
          <button onClick={logout} className="btn-text">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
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
