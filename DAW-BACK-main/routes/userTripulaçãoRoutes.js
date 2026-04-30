const express = require('express');
const router = express.Router();
const { criarTripulação, listarTripulação, obterTripulação, editarTripulação, deletarTripulação } = require('../controllers/userTripulaçãoController');

router.post("/tripulacoes", criarTripulação);
router.get("/tripulacoes", listarTripulação);
router.get("/tripulacoes/:id", obterTripulação);
router.put("/tripulacoes/:id", editarTripulação);
router.delete("/tripulacoes/:id", deletarTripulação);

module.exports = router;