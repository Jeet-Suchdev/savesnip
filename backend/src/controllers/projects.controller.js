const ProjectService = require('../services/projects.service');

class ProjectController {
  static create(req, res, next) {
    try {
      const { name } = req.body;
      const ownerId = req.user.id;

      const project = ProjectService.create({ name, ownerId });
      res.status(201).json({ data: { project }, message: 'Project created successfully' });
    } catch (error) {
      next(error);
    }
  }

  static getAll(req, res, next) {
    try {
      const userId = req.user.id;
      const projects = ProjectService.getProjects(userId);
      res.json({ data: { projects } });
    } catch (error) {
      next(error);
    }
  }

  static getById(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const project = ProjectService.getProjectById(id, userId);
      res.json({ data: { project } });
    } catch (error) {
      next(error);
    }
  }

  static update(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const { name } = req.body;

      const project = ProjectService.update(id, userId, { name });
      res.json({ data: { project }, message: 'Project updated successfully' });
    } catch (error) {
      next(error);
    }
  }

  static delete(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      ProjectService.delete(id, userId);
      res.json({ message: 'Project deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  static addMember(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const { email, role } = req.body;

      const member = ProjectService.addMember(id, userId, { email, role });
      res.status(201).json({ data: { member }, message: 'Member added successfully' });
    } catch (error) {
      next(error);
    }
  }

  static updateMember(req, res, next) {
    try {
      const { id, userId: targetUserId } = req.params;
      const userId = req.user.id;
      const { role } = req.body;

      const member = ProjectService.updateMemberRole(id, userId, parseInt(targetUserId), { role });
      res.json({ data: { member }, message: 'Member role updated successfully' });
    } catch (error) {
      next(error);
    }
  }

  static removeMember(req, res, next) {
    try {
      const { id, userId: targetUserId } = req.params;
      const userId = req.user.id;

      ProjectService.removeMember(id, userId, parseInt(targetUserId));
      res.json({ message: 'Member removed successfully' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ProjectController;
