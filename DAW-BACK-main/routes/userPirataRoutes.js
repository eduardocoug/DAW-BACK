const express = require('express');
const router = express.Router();
const { criarPirata, listarPiratas, obterPirata, editarPirata, deletarPirata } = require('../controllers/userPirataController.js');


router.post("/", criarPirata);      
router.get("/", listarPiratas);
router.get("/:id", obterPirata);    
router.put("/:id", editarPirata);    
router.delete("/:id", deletarPirata); 

module.exports = router;