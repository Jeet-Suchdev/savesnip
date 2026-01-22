import React, { useState } from 'react';
import { projectsAPI } from '../../services/api';
import { Folder, Plus, FileText, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
    }
  };

  return (
    <div className="w-64 bg-surface/30 border-r border-white/5 flex flex-col h-full backdrop-blur-xl">
      <div className="p-4 space-y-6">
        {/* Personal Section */}
        <div>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-2">Library</h3>
          <button
            onClick={() => onProjectSelect(null)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedProject === null 
                ? 'bg-primary/10 text-primary' 
                : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            Personal Snippets
          </button>
        </div>

        {/* Projects Layout */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Projects</h3>
            <button 
              onClick={() => setShowNewProject(!showNewProject)}
              className="p-1 hover:bg-white/5 rounded text-zinc-500 hover:text-white transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1">
            <AnimatePresence>
              {showNewProject && (
                <motion.form 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleCreateProject} 
                  className="px-2 mb-2 overflow-hidden"
                >
                  <div className="relative">
                    <input
                      type="text"
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      placeholder="Project name..."
                      className="w-full bg-background border border-white/10 rounded px-2 py-1.5 text-xs text-white focus:border-primary focus:outline-none placeholder-zinc-600"
                      autoFocus
                    />
                    <div className="flex gap-1 mt-1 justify-end">
                      <button 
                        type="button" 
                        onClick={() => setShowNewProject(false)}
                        className="text-[10px] text-zinc-500 hover:text-white px-1"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="text-[10px] text-primary hover:text-primary-hover font-medium px-1"
                      >
                        Create
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => onProjectSelect(project)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  selectedProject?.id === project.id 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                }`}
              >
                <Folder className={`w-4 h-4 ${selectedProject?.id === project.id ? 'text-primary' : 'text-zinc-500 group-hover:text-zinc-400'}`} />
                <span className="truncate">{project.name}</span>
              </button>
            ))}
            
            {projects.length === 0 && !showNewProject && (
              <p className="px-3 text-xs text-zinc-600 italic">No projects yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
