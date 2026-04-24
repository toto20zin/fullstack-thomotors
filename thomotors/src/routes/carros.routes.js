const express = require("express");
const router = express.Router();

const {
    novoCarro,
    listCarros,
    buscarCarro,
    apagarCarro,
    atualizarCarro
} = require("../controllers/carros.controllers");

router.post("/cadastrar", novoCarro);
router.get("/listar", listCarros);
router.get("/buscar/:id", buscarCarro);
router.put("/atualizar/:id", atualizarCarro);
router.delete("/excluir/:id", apagarCarro);

module.exports = router;
