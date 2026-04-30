const express = require('express');
const router = express.Router();
const { obterEstatisticas } = require('../controllers/statsController');

router.get('/', obterEstatisticas);

module.exports = router;