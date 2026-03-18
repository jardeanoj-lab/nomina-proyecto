const oracledb = require("oracledb");
const { getConnection } = require("../config/db");

// ✅ OBTENER
async function obtenerPuestos(req, res) {
    try {
        const connection = await getConnection();

        const result = await connection.execute(
            "SELECT * FROM NOMINA_ADMIN.PUESTOS",
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        res.json(result.rows);
        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al obtener puestos");
    }
}

// ✅ CREAR
async function crearPuesto(req, res) {
    try {
        const {
            id_puesto,
            nombre_puesto,
            id_departamento,
            descripcion,
            sueldo_base
        } = req.body;

        const connection = await getConnection();

        await connection.execute(
            `INSERT INTO NOMINA_ADMIN.PUESTOS 
            (id_puesto, nombre_puesto, id_departamento, descripcion, sueldo_base)
            VALUES (:id, :nombre, :dep, :descripcion, :sueldo)`,
            {
                id: id_puesto,
                nombre: nombre_puesto,
                dep: id_departamento,
                descripcion: descripcion,
                sueldo: sueldo_base
            },
            { autoCommit: true }
        );

        res.json({ mensaje: "Puesto creado correctamente" });

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al crear puesto");
    }
}

// ✅ ACTUALIZAR
async function actualizarPuesto(req, res) {
    try {
        const { id } = req.params;

        const {
            nombre_puesto,
            id_departamento,
            descripcion,
            sueldo_base
        } = req.body;

        const connection = await getConnection();

        await connection.execute(
            `UPDATE NOMINA_ADMIN.PUESTOS 
             SET nombre_puesto = :nombre,
                 id_departamento = :dep,
                 descripcion = :desc,
                 sueldo_base = :sueldo
             WHERE id_puesto = :id`,
            {
                id,
                nombre: nombre_puesto,
                dep: id_departamento,
                desc: descripcion,
                sueldo: sueldo_base
            },
            { autoCommit: true }
        );

        res.json({ mensaje: "Puesto actualizado" });

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al actualizar puesto");
    }
}

// ✅ ELIMINAR
async function eliminarPuesto(req, res) {
    try {
        const { id } = req.params;

        const connection = await getConnection();

        await connection.execute(
            `DELETE FROM NOMINA_ADMIN.PUESTOS 
             WHERE id_puesto = :id`,
            { id },
            { autoCommit: true }
        );

        res.json({ mensaje: "Puesto eliminado" });

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al eliminar puesto");
    }
}

module.exports = {
    obtenerPuestos,
    crearPuesto,
    actualizarPuesto,
    eliminarPuesto
};