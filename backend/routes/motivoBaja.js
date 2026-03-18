const express = require("express");

const router = express.Router();

const {
obtenerMotivos,
crearMotivo,
actualizarMotivo,
eliminarMotivo
} = require("../controllers/motivoBajaController");

router.get("/", obtenerMotivos);
router.post("/", crearMotivo);
router.put("/:id", actualizarMotivo);
router.delete("/:id", eliminarMotivo);

module.exports = router;