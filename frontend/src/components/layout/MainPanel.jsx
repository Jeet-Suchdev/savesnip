import React from 'react';
import './MainPanel.css';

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
    <div className="main-panel">
      <div className="main-panel-header">
        <h2>Snippets</h2>
        <button onClick={onNewSnippet} className="btn-new">
          + New
        </button>
      </div>

      <div className="snippets-list">
        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : snippets.length === 0 ? (
          <div className="empty-state">
            <p>No snippets yet</p>
            <p className="empty-subtitle">Create your first snippet</p>
          </div>
        ) : (
          snippets.map((snippet) => (
            <div
              key={snippet.id}
              className={`snippet-card ${selectedSnippet?.id === snippet.id ? 'active' : ''}`}
              onClick={() => onSnippetSelect(snippet)}
            >
              <div className="snippet-header">
                <h3>{snippet.title}</h3>
                <span className="language-badge">{snippet.language}</span>
              </div>
              {snippet.description && (
                <p className="snippet-description">{snippet.description}</p>
              )}
              <div className="snippet-footer">
                <span className="snippet-date">{formatDate(snippet.updated_at)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
