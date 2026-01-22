const db = require('../config/database');

class Snippet {
  static create({ title, description, code, language, userId, projectId }) {
    const stmt = db.prepare(`
      INSERT INTO snippets (title, description, code, language, user_id, project_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(title, description || null, code, language, userId, projectId || null);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM snippets WHERE id = ?');
    return stmt.get(id);
  }

  static findByUser(userId, filters = {}) {
    let query = 'SELECT * FROM snippets WHERE user_id = ?';
    const params = [userId];

    if (filters.language) {
      query += ' AND language = ?';
      params.push(filters.language);
    }

    if (filters.search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY updated_at DESC';

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }

  static findByProject(projectId, filters = {}) {
    let query = 'SELECT * FROM snippets WHERE project_id = ?';
    const params = [projectId];

    if (filters.language) {
      query += ' AND language = ?';
      params.push(filters.language);
    }

    if (filters.search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY updated_at DESC';

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }

  static update(id, { title, description, code, language }) {
    const updates = [];
    const params = [];

    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description);
    }
    if (code !== undefined) {
      updates.push('code = ?');
      params.push(code);
    }
    if (language !== undefined) {
      updates.push('language = ?');
      params.push(language);
    }

    updates.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);

    const stmt = db.prepare(`
      UPDATE snippets 
      SET ${updates.join(', ')}
      WHERE id = ?
    `);
    stmt.run(...params);
    return this.findById(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM snippets WHERE id = ?');
    return stmt.run(id);
  }

  static findPersonalSnippets(userId, filters = {}) {
    let query = 'SELECT * FROM snippets WHERE user_id = ? AND project_id IS NULL';
    const params = [userId];

    if (filters.language) {
      query += ' AND language = ?';
      params.push(filters.language);
    }

    if (filters.search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      const searchTerm = `%${filters.search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY updated_at DESC';

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }
}

module.exports = Snippet;
