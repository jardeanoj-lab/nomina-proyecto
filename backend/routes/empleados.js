const express = require("express");
const router = express.Router();

const {
    obtenerEmpleados,
    obtenerEmpleadosCompleto,
    obtenerEmpleadoPorId,
    crearEmpleado,
    actualizarEmpleado,
    eliminarEmpleado
    
} = require("../controllers/empleadoController");

router.get("/", obtenerEmpleados);

router.get("/completo", obtenerEmpleadosCompleto);

router.get("/:id", obtenerEmpleadoPorId);

router.post("/", crearEmpleado);

router.put("/:id", actualizarEmpleado);

router.delete("/:id", eliminarEmpleado);

module.exports = router;