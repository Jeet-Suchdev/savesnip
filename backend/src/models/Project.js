const db = require('../config/database');

class Project {
  static create({ name, ownerId }) {
    const stmt = db.prepare(`
      INSERT INTO projects (name, owner_id)
      VALUES (?, ?)
    `);
    const result = stmt.run(name, ownerId);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM projects WHERE id = ?');
    return stmt.get(id);
  }

  static findByUser(userId) {
    const stmt = db.prepare(`
      SELECT DISTINCT p.* 
      FROM projects p
      INNER JOIN project_members pm ON p.id = pm.project_id
      WHERE pm.user_id = ?
      ORDER BY p.updated_at DESC
    `);
    return stmt.all(userId);
  }

  static update(id, { name }) {
    const stmt = db.prepare(`
      UPDATE projects 
      SET name = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
    stmt.run(name, id);
    return this.findById(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM projects WHERE id = ?');
    return stmt.run(id);
  }

  static getMembers(projectId) {
    const stmt = db.prepare(`
      SELECT u.id, u.email, u.name, pm.role, pm.joined_at
      FROM project_members pm
      INNER JOIN users u ON pm.user_id = u.id
      WHERE pm.project_id = ?
      ORDER BY pm.joined_at ASC
    `);
    return stmt.all(projectId);
  }

  static getSnippets(projectId) {
    const stmt = db.prepare(`
      SELECT * FROM snippets
      WHERE project_id = ?
      ORDER BY updated_at DESC
    `);
    return stmt.all(projectId);
  }
}

module.exports = Project;
