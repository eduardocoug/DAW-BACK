const express = require('express');
const router = express.Router();
// Importando as funções do controller
const { 
    criarTripulação, 
    listarTripulação, 
    obterTripulação, 
    editarTripulação, 
    deletarTripulação 
} = require('../controllers/userTripulacaoController'); 

// Como o app.js já usa app.use("/tripulacoes", ...), 
// aqui usamos apenas "/" para representar a rota principal de tripulações.

router.post("/", criarTripulação);       // Rota: POST /tripulacoes
router.get("/", listarTripulação);        // Rota: GET /tripulacoes
router.get("/:id", obterTripulação);     // Rota: GET /tripulacoes/:id
router.put("/:id", editarTripulação);    // Rota: PUT /tripulacoes/:id
router.delete("/:id", deletarTripulação); // Rota: DELETE /tripulacoes/:id

module.exports = router;