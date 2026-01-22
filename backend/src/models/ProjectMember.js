const db = require('../config/database');

class ProjectMember {
  static add({ projectId, userId, role, invitedBy }) {
    const stmt = db.prepare(`
      INSERT INTO project_members (project_id, user_id, role, invited_by)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(projectId, userId, role, invitedBy || null);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM project_members WHERE id = ?');
    return stmt.get(id);
  }

  static findByProjectAndUser(projectId, userId) {
    const stmt = db.prepare(`
      SELECT * FROM project_members 
      WHERE project_id = ? AND user_id = ?
    `);
    return stmt.get(projectId, userId);
  }

  static updateRole(projectId, userId, role) {
    const stmt = db.prepare(`
      UPDATE project_members 
      SET role = ?
      WHERE project_id = ? AND user_id = ?
    `);
    stmt.run(role, projectId, userId);
    return this.findByProjectAndUser(projectId, userId);
  }

  static remove(projectId, userId) {
    const stmt = db.prepare(`
      DELETE FROM project_members 
      WHERE project_id = ? AND user_id = ?
    `);
    return stmt.run(projectId, userId);
  }

  static getUserRole(projectId, userId) {
    const member = this.findByProjectAndUser(projectId, userId);
    return member ? member.role : null;
  }

  static isOwner(projectId, userId) {
    const role = this.getUserRole(projectId, userId);
    return role === 'owner';
  }

  static canEdit(projectId, userId) {
    const role = this.getUserRole(projectId, userId);
    return role === 'owner' || role === 'editor';
  }

  static canView(projectId, userId) {
    const role = this.getUserRole(projectId, userId);
    return role !== null;
  }
}

module.exports = ProjectMember;
