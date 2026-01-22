import React from 'react';
import { Search, Plus, FileCode, Clock } from 'lucide-react';


export default function MainPanel({ snippets, selectedSnippet, onSnippetSelect, onNewSnippet, loading }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="w-80 bg-surface/20 border-r border-white/5 flex flex-col h-full backdrop-blur-lg">
      <div className="p-4 border-b border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider">Snippets</h2>
          <button 
            onClick={onNewSnippet} 
            className="p-1.5 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors shadow-lg shadow-indigo-500/20"
            title="New Snippet"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search snippets..." 
            className="w-full bg-background/50 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-primary/50 transition-colors placeholder-zinc-600"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-40 text-zinc-500 gap-2">
            <div className="w-5 h-5 border-2 border-zinc-600 border-t-zinc-400 rounded-full animate-spin" />
            <span className="text-xs">Loading...</span>
          </div>
        ) : snippets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-zinc-500 px-6 text-center">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <FileCode className="w-6 h-6 text-zinc-600" />
            </div>
            <p className="text-sm font-medium text-zinc-400">No snippets found</p>
            <p className="text-xs text-zinc-600 mt-1">Create a new snippet to get started</p>
          </div>
        ) : (
          snippets.map((snippet) => (
            <div
              key={snippet.id}
              onClick={() => onSnippetSelect(snippet)}
              className={`p-3 rounded-lg cursor-pointer border transition-all duration-200 group ${
                selectedSnippet?.id === snippet.id
                  ? 'bg-surface border-white/10 shadow-lg'
                  : 'bg-transparent border-transparent hover:bg-white/5'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <h3 className={`text-sm font-medium truncate flex-1 ${
                  selectedSnippet?.id === snippet.id ? 'text-white' : 'text-zinc-300 group-hover:text-zinc-200'
                }`}>
                  {snippet.title || 'Untitled Snippet'}
                </h3>
                <span className="shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5 uppercase">
                  {snippet.language}
                </span>
              </div>
              
              {snippet.description && (
                <p className="text-xs text-zinc-500 line-clamp-2 mb-2 leading-relaxed">
                  {snippet.description}
                </p>
              )}
              
              <div className="flex items-center gap-1 text-[10px] text-zinc-600">
                <Clock className="w-3 h-3" />
                <span>{formatDate(snippet.updated_at)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
