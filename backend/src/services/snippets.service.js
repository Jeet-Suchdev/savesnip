const Snippet = require('../models/Snippet');
const ProjectMember = require('../models/ProjectMember');

class SnippetService {
  static create({ title, description, code, language, userId, projectId }) {
    // Validate required fields
    if (!title || !code || !language) {
      throw new Error('Title, code, and language are required');
    }

    // If snippet belongs to a project, check permissions
    if (projectId) {
      const canEdit = ProjectMember.canEdit(projectId, userId);
      if (!canEdit) {
        throw new Error('You do not have permission to add snippets to this project');
      }
    }

    return Snippet.create({ title, description, code, language, userId, projectId });
  }

  static getSnippets(userId, filters = {}) {
    const { projectId, language, search } = filters;

    // If project_id is specified, get project snippets
    if (projectId) {
      // Check if user has access to project
      if (!ProjectMember.canView(projectId, userId)) {
        throw new Error('You do not have access to this project');
      }
      return Snippet.findByProject(projectId, { language, search });
    }

    // Otherwise, get personal snippets
    return Snippet.findPersonalSnippets(userId, { language, search });
  }

  static getSnippetById(snippetId, userId) {
    const snippet = Snippet.findById(snippetId);
    if (!snippet) {
      throw new Error('Snippet not found');
    }

    // Check access
    if (snippet.user_id === userId) {
      // User owns the snippet
      return snippet;
    }

    if (snippet.project_id) {
      // Check project access
      if (!ProjectMember.canView(snippet.project_id, userId)) {
        throw new Error('You do not have access to this snippet');
      }
      return snippet;
    }

    throw new Error('You do not have access to this snippet');
  }

  static update(snippetId, userId, updates) {
    const snippet = Snippet.findById(snippetId);
    if (!snippet) {
      throw new Error('Snippet not found');
    }

    // Check permissions
    if (snippet.user_id !== userId) {
      // Not the owner, check project permissions
      if (!snippet.project_id || !ProjectMember.canEdit(snippet.project_id, userId)) {
        throw new Error('You do not have permission to edit this snippet');
      }
    }

    return Snippet.update(snippetId, updates);
  }

  static delete(snippetId, userId) {
    const snippet = Snippet.findById(snippetId);
    if (!snippet) {
      throw new Error('Snippet not found');
    }

    // Check permissions
    if (snippet.user_id !== userId) {
      // Not the owner, check project permissions
      if (!snippet.project_id || !ProjectMember.canEdit(snippet.project_id, userId)) {
        throw new Error('You do not have permission to delete this snippet');
      }
    }

    return Snippet.delete(snippetId);
  }

  static getAllSnippets(userId) {
    // Get personal snippets
    const personalSnippets = Snippet.findPersonalSnippets(userId);

    // Get all projects user is a member of
    const db = require('../config/database');
    const projectStmt = db.prepare(`
      SELECT project_id FROM project_members WHERE user_id = ?
    `);
    const projects = projectStmt.all(userId);

    // Get all snippets from these projects
    let projectSnippets = [];
    for (const project of projects) {
      const snippets = Snippet.findByProject(project.project_id);
      projectSnippets = projectSnippets.concat(snippets);
    }

    return [...personalSnippets, ...projectSnippets];
  }
}

module.exports = SnippetService;
