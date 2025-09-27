const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { createObject, getObjects, updateObject, deleteObject } = require('../controllers/projectObjectController');

const router = express.Router();

router.use(authMiddleware);
router.post('/', createObject);
router.get('/project/:projectId', getObjects);
router.put('/:id', updateObject);
router.delete('/:id', deleteObject);

module.exports = router;