import React, { useState, useEffect, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../../contexts/ThemeContext';
import { SUPPORTED_LANGUAGES } from '../../utils/constants';
import { detectLanguage } from '../../utils/languageDetector';
import { Save, Copy, Trash2, Check, Code, FileText } from 'lucide-react';


export default function EditorPanel({ snippet, onSave, onDelete }) {
  const { theme } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [saving, setSaving] = useState(false);
  const [showCopySuccess, setShowCopySuccess] = useState(false);

  useEffect(() => {
    if (snippet) {
      setTitle(snippet.title);
      setDescription(snippet.description || '');
      setCode(snippet.code);
      setLanguage(snippet.language);
    } else {
      // New snippet
      setTitle('');
      setDescription('');
      setCode('');
      setLanguage('javascript');
    }
  }, [snippet]);

  const handleCodeChange = (value) => {
    setCode(value || '');
    
    // Auto-detect language if code is being pasted and it's a new snippet
    if (!snippet && value && value.length > 50) {
      const detected = detectLanguage(value);
      if (detected !== 'plaintext') {
        setLanguage(detected);
      }
    }
  };

  const handleSave = async () => {
    if (!title.trim() || !code.trim()) {
      alert('Title and code are required');
      return;
    }

    setSaving(true);
    try {
      await onSave({ title, description, code, language });
      // Removed alert for cleaner UX
    } catch (error) {
      alert('Failed to save snippet');
    } finally {
      setSaving(false);
    }
  };

  // Auto-save debouncing hook
  useEffect(() => {
    if (!snippet) return; // Don't auto-save new snippets

    const timer = setTimeout(() => {
      if (title && code) {
        onSave({ title, description, code, language }).catch(console.error);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [title, description, code, language]);

  const handleDelete = async () => {
    if (!snippet) return;
    
    if (window.confirm('Are you sure you want to delete this snippet?')) {
      await onDelete(snippet.id);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setShowCopySuccess(true);
      setTimeout(() => setShowCopySuccess(false), 2000);
    } catch (error) {
      alert('Failed to copy to clipboard');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background overflow-hidden relative">
      {/* Editor Header / Toolbar */}
      <div className="flex items-start justify-between p-6 pb-2">
        <div className="flex-1 space-y-4 max-w-2xl">
          <input
            type="text"
            placeholder="Untitled Snippet"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent text-2xl font-bold text-white placeholder-zinc-600 focus:outline-none focus:placeholder-zinc-700 transition-colors"
          />
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Code className="absolute left-2.5 top-2 w-4 h-4 text-zinc-500" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none pl-9 pr-8 py-1.5 bg-surface/50 border border-white/10 rounded-md text-xs font-medium text-zinc-300 focus:outline-none focus:border-white/20 hover:bg-white/5 transition-colors cursor-pointer uppercase tracking-wider"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="relative flex-1 group">
              <input
                type="text"
                placeholder="Add a description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-transparent text-sm text-zinc-400 focus:outline-none hover:text-zinc-300 transition-colors placeholder-zinc-600"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleCopy} 
            className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all"
            title="Copy Code"
          >
            {showCopySuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline">{showCopySuccess ? 'Copied' : 'Copy'}</span>
          </button>
          
          <button 
            onClick={handleSave} 
            disabled={saving} 
            className="flex items-center gap-2 px-3 py-2 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary-hover shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">{saving ? 'Saving...' : 'Save'}</span>
          </button>
          
          {snippet && (
            <button 
              onClick={handleDelete} 
              className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
              title="Delete Snippet"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 w-full bg-transparent mt-4">
        {/* Editor Container with custom Monaco styling via props */}
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={handleCodeChange}
          theme={theme === 'dark' ? 'vs-dark' : 'light'}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            padding: { top: 20 },
            renderLineHighlight: 'all',
            lineDecorationsWidth: 20,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
          }}
        />
      </div>
    </div>
  );
}
