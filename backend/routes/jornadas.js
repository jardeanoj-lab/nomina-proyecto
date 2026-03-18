const express = require("express");
const router = express.Router();

const { obtenerJornadas } = require("../controllers/jornadaController");

router.get("/", obtenerJornadas);

module.exports = router;