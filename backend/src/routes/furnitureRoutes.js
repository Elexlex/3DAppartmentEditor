const express = require('express');
const router = express.Router();
const { uploadFurniture, getDefaultFurniture, getUserFurniture, deleteFurniture } = require('../controllers/furnitureController');
const authMiddleware = require('../middleware/authMiddleware');
const multer = require('multer');

// Дебаг імпортів
console.log('Imported controllers:', {
  uploadFurniture: typeof uploadFurniture,
  getDefaultFurniture: typeof getDefaultFurniture,
  getUserFurniture: typeof getUserFurniture,
  deleteFurniture: typeof deleteFurniture,
  authMiddleware: typeof authMiddleware,
});

// Налаштування Multer
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 МБ
});

router.post('/upload', authMiddleware, upload.single('file'), uploadFurniture);
router.get('/default', authMiddleware, getDefaultFurniture);
router.get('/user', authMiddleware, getUserFurniture);
router.delete('/:id', authMiddleware, deleteFurniture);

module.exports = router;