const Project = require('../models/Project');
const ProjectMember = require('../models/ProjectMember');
const User = require('../models/User');

class ProjectService {
  static create({ name, ownerId }) {
    if (!name) {
      throw new Error('Project name is required');
    }

    // Create project
    const project = Project.create({ name, ownerId });

    // Add owner as a member
    ProjectMember.add({
      projectId: project.id,
      userId: ownerId,
      role: 'owner',
      invitedBy: null
    });

    return project;
  }

  static getProjects(userId) {
    return Project.findByUser(userId);
  }

  static getProjectById(projectId, userId) {
    const project = Project.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    // Check if user has access
    if (!ProjectMember.canView(projectId, userId)) {
      throw new Error('You do not have access to this project');
    }

    // Get members and snippets
    const members = Project.getMembers(projectId);
    const snippets = Project.getSnippets(projectId);

    return {
      ...project,
      members,
      snippets
    };
  }

  static update(projectId, userId, { name }) {
    const project = Project.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    // Only owner can rename project
    if (!ProjectMember.isOwner(projectId, userId)) {
      throw new Error('Only project owner can rename the project');
    }

    return Project.update(projectId, { name });
  }

  static delete(projectId, userId) {
    const project = Project.findById(projectId);
    if (!project) {
      throw new Error('Project not found');
    }

    // Only owner can delete project
    if (!ProjectMember.isOwner(projectId, userId)) {
      throw new Error('Only project owner can delete the project');
    }

    return Project.delete(projectId);
  }

  static addMember(projectId, userId, { email, role }) {
    // Validate role
    if (!['editor', 'viewer'].includes(role)) {
      throw new Error('Invalid role. Must be "editor" or "viewer"');
    }

    // Check if requester has permission (owner or editor)
    if (!ProjectMember.canEdit(projectId, userId)) {
      throw new Error('You do not have permission to add members');
    }

    // Find user by email
    const newUser = User.findByEmail(email);
    if (!newUser) {
      throw new Error('User not found');
    }

    // Check if user is already a member
    const existingMember = ProjectMember.findByProjectAndUser(projectId, newUser.id);
    if (existingMember) {
      throw new Error('User is already a member of this project');
    }

    // Add member
    return ProjectMember.add({
      projectId,
      userId: newUser.id,
      role,
      invitedBy: userId
    });
  }

  static updateMemberRole(projectId, userId, targetUserId, { role }) {
    // Validate role
    if (!['editor', 'viewer'].includes(role)) {
      throw new Error('Invalid role. Must be "editor" or "viewer"');
    }

    // Only owner can change roles
    if (!ProjectMember.isOwner(projectId, userId)) {
      throw new Error('Only project owner can change member roles');
    }

    // Cannot change owner role
    if (ProjectMember.isOwner(projectId, targetUserId)) {
      throw new Error('Cannot change owner role');
    }

    return ProjectMember.updateRole(projectId, targetUserId, role);
  }

  static removeMember(projectId, userId, targetUserId) {
    // Only owner can remove members
    if (!ProjectMember.isOwner(projectId, userId)) {
      throw new Error('Only project owner can remove members');
    }

    // Cannot remove owner
    if (ProjectMember.isOwner(projectId, targetUserId)) {
      throw new Error('Cannot remove project owner');
    }

    return ProjectMember.remove(projectId, targetUserId);
  }
}

module.exports = ProjectService;
