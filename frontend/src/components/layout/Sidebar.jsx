import React, { useState } from 'react';
import { projectsAPI } from '../../services/api';
import './Sidebar.css';

export default function Sidebar({ projects, selectedProject, onProjectSelect, onProjectsChange }) {
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      await projectsAPI.create({ name: newProjectName });
      setNewProjectName('');
      setShowNewProject(false);
      onProjectsChange();
    } catch (error) {
      console.error('Failed to create project:', error);
      alert('Failed to create project');
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-section">
        <button
          className={`sidebar-item ${selectedProject === null ? 'active' : ''}`}
          onClick={() => onProjectSelect(null)}
        >
          <span className="icon">📝</span>
          <span>Personal Snippets</span>
        </button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-header">
          <span>Projects</span>
          <button
            className="btn-add"
            onClick={() => setShowNewProject(!showNewProject)}
            title="New Project"
          >
            +
          </button>
        </div>

        {showNewProject && (
          <form onSubmit={handleCreateProject} className="new-project-form">
            <input
              type="text"
              placeholder="Project name"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              autoFocus
            />
            <div className="form-actions">
              <button type="submit" className="btn-sm btn-primary">Create</button>
              <button
                type="button"
                className="btn-sm btn-secondary"
                onClick={() => {
                  setShowNewProject(false);
                  setNewProjectName('');
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {projects.map((project) => (
          <button
            key={project.id}
            className={`sidebar-item ${selectedProject?.id === project.id ? 'active' : ''}`}
            onClick={() => onProjectSelect(project)}
          >
            <span className="icon">📁</span>
            <span>{project.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
