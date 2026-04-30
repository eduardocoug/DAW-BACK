// Localização: routes/navioRoutes.js
const express = require('express');
const router = express.Router();
const { criarNavio, listarNavios, obterNavio, editarNavio, deletarNavio } = require('../controllers/navioController');

// O prefixo "/navios" já vem do app.js, então aqui usamos apenas "/"
router.post("/", criarNavio);       // Agora será acessível em POST /navios
router.get("/", listarNavios);       // Agora será acessível em GET /navios
router.get("/:id", obterNavio);      // Agora será acessível em GET /navios/:id
router.put("/:id", editarNavio);     // Agora será acessível em PUT /navios/:id
router.delete("/:id", deletarNavio);  // Agora será acessível em DELETE /navios/:id

module.exports = router;