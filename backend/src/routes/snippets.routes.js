const express = require('express');
const SnippetController = require('../controllers/snippets.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All snippet routes require authentication
router.use(authMiddleware);

router.get('/', SnippetController.getAll);
router.post('/', SnippetController.create);
router.get('/:id', SnippetController.getById);
router.put('/:id', SnippetController.update);
router.delete('/:id', SnippetController.delete);

module.exports = router;
