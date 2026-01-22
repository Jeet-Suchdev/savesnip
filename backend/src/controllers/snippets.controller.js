const SnippetService = require('../services/snippets.service');

class SnippetController {
  static create(req, res, next) {
    try {
      const { title, description, code, language, project_id } = req.body;
      const userId = req.user.id;

      const snippet = SnippetService.create({
        title,
        description,
        code,
        language,
        userId,
        projectId: project_id
      });

      res.status(201).json({ data: { snippet }, message: 'Snippet created successfully' });
    } catch (error) {
      next(error);
    }
  }

  static getAll(req, res, next) {
    try {
      const userId = req.user.id;
      const { project_id, language, search } = req.query;

      const snippets = SnippetService.getSnippets(userId, {
        projectId: project_id,
        language,
        search
      });

      res.json({ data: { snippets } });
    } catch (error) {
      next(error);
    }
  }

  static getById(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const snippet = SnippetService.getSnippetById(id, userId);
      res.json({ data: { snippet } });
    } catch (error) {
      next(error);
    }
  }

  static update(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const { title, description, code, language } = req.body;

      const snippet = SnippetService.update(id, userId, {
        title,
        description,
        code,
        language
      });

      res.json({ data: { snippet }, message: 'Snippet updated successfully' });
    } catch (error) {
      next(error);
    }
  }

  static delete(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      SnippetService.delete(id, userId);
      res.json({ message: 'Snippet deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SnippetController;
