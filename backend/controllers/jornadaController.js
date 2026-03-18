const oracledb = require("oracledb");
const { getConnection } = require("../config/db");

async function obtenerJornadas(req, res) {

    try {

        const connection = await getConnection();

        const result = await connection.execute(
            "SELECT * FROM NOMINA_ADMIN.JORNADAS",
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        console.log(result.rows);

        res.json(result.rows);

        
        await connection.close();

    } catch (error) {

        console.error(error);
        res.status(500).send("Error al obtener jornadas");

    }
}

module.exports = { obtenerJornadas };