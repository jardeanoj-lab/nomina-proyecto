const { getConnection } = require("../config/db");
const oracledb = require("oracledb");

const obtenerMotivos = async (req, res) => {

try {

const connection = await getConnection();

const result = await connection.execute(
"SELECT * FROM MOTIVO_BAJA",
[],
{ outFormat: oracledb.OUT_FORMAT_OBJECT }
);

res.json(result.rows);

await connection.close();

} catch (error) {

res.status(500).send(error.message);

}

};

const crearMotivo = async (req, res) => {

try {

const connection = await getConnection();

const { id_motivo_baja, descripcion, estado } = req.body;

await connection.execute(
`INSERT INTO MOTIVO_BAJA
(id_motivo_baja, descripcion, estado)
VALUES (:id, :descripcion, :estado)`,
{
id: id_motivo_baja,
descripcion,
estado
},
{ autoCommit: true }
);

res.json({ mensaje: "Motivo creado" });

await connection.close();

} catch (error) {

res.status(500).send(error.message);

}

};

const actualizarMotivo = async (req, res) => {

try {

const connection = await getConnection();

const { descripcion, estado } = req.body;

await connection.execute(
`UPDATE MOTIVO_BAJA
SET descripcion = :descripcion,
estado = :estado
WHERE id_motivo_baja = :id`,
{
descripcion,
estado,
id: req.params.id
},
{ autoCommit: true }
);

res.json({ mensaje: "Motivo actualizado" });

await connection.close();

} catch (error) {

res.status(500).send(error.message);

}

};

const eliminarMotivo = async (req, res) => {

try {

const connection = await getConnection();

await connection.execute(
"DELETE FROM MOTIVO_BAJA WHERE id_motivo_baja = :id",
{ id: req.params.id },
{ autoCommit: true }
);

res.json({ mensaje: "Motivo eliminado" });

await connection.close();

} catch (error) {

res.status(500).send(error.message);

}

};

module.exports = {
obtenerMotivos,
crearMotivo,
actualizarMotivo,
eliminarMotivo
};