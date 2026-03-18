const express = require("express");
const router = express.Router();
const oracledb = require("oracledb");
const { getConnection } = require("../config/db");

router.get("/", async (req, res) => {
  try {
    const connection = await getConnection();

    const result = await connection.execute(
      "SELECT id_departamento, nombre_departamento FROM NOMINA_ADMIN.DEPARTAMENTOS",
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    res.json(result.rows);
    await connection.close();

  } catch (error) {
    console.error(error);
    res.status(500).send("Error al obtener departamentos");
  }
});

module.exports = router;