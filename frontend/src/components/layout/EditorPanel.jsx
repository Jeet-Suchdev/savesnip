import React, { useState, useEffect, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../../contexts/ThemeContext';
import { SUPPORTED_LANGUAGES } from '../../utils/constants';
import { detectLanguage } from '../../utils/languageDetector';
import './EditorPanel.css';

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
      alert('Snippet saved successfully!');
    } catch (error) {
      alert('Failed to save snippet');
    } finally {
      setSaving(false);
    }
  };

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

  return (
    <div className="editor-panel">
      <div className="editor-header">
        <div className="editor-meta">
          <input
            type="text"
            placeholder="Snippet title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="title-input"
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="description-input"
          />
          <div className="editor-controls">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <button onClick={handleCopy} className="btn-secondary btn-sm">
              {showCopySuccess ? '✓ Copied!' : '📋 Copy'}
            </button>
            <button onClick={handleSave} disabled={saving} className="btn-primary btn-sm">
              {saving ? 'Saving...' : '💾 Save'}
            </button>
            {snippet && (
              <button onClick={handleDelete} className="btn-danger btn-sm">
                🗑️ Delete
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="editor-container">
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
            tabSize: 2
          }}
        />
      </div>
    </div>
  );
}
