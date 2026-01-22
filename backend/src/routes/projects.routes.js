const express = require('express');
const ProjectController = require('../controllers/projects.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All project routes require authentication
router.use(authMiddleware);

router.get('/', ProjectController.getAll);
router.post('/', ProjectController.create);
router.get('/:id', ProjectController.getById);
router.put('/:id', ProjectController.update);
router.delete('/:id', ProjectController.delete);

// Member management
router.post('/:id/members', ProjectController.addMember);
router.put('/:id/members/:userId', ProjectController.updateMember);
router.delete('/:id/members/:userId', ProjectController.removeMember);

module.exports = router;
