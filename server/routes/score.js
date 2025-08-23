const express = require('express');
const router = express.Router();
const { getScore } = require('../controllers/scoreController');

router.get('/:id', getScore);

module.exports = router;