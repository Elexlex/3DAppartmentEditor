const express = require('express');
const { getLayouts } = require('../controllers/layoutController');

const router = express.Router();

router.get('/', getLayouts);

module.exports = router;