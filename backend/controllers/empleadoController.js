const oracledb = require("oracledb");
const { getConnection } = require("../config/db");

// Obtener todos los empleados
async function obtenerEmpleados(req, res) {
    try {

        const connection = await getConnection();

        const result = await connection.execute(
            "SELECT * FROM NOMINA_ADMIN.EMPLEADO",
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        res.json(result.rows);

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al obtener empleados");
    }
}

// Obtener empleado por ID
async function obtenerEmpleadoPorId(req, res) {

    const id = req.params.id;

    try {

        const connection = await getConnection();

        const result = await connection.execute(
            "SELECT * FROM NOMINA_ADMIN.EMPLEADO WHERE ID_EMPLEADO = :id",
            [id],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        res.json(result.rows);

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al obtener empleado");
    }
}

// Crear empleado
async function crearEmpleado(req, res) {

    const {
        nombre,
        fecha_nacimiento,
        genero,
        nacionalidad,
        no_afiliacion_igss,
        no_dpi_permiso,
        fecha_inicio,
        id_puesto,
        id_jornada
    } = req.body;

    try {

        const connection = await getConnection();

        await connection.execute(
        `INSERT INTO NOMINA_ADMIN.EMPLEADO
        (
        nombre,
        fecha_nacimiento,
        genero,
        nacionalidad,
        no_afiliacion_igss,
        no_dpi_permiso,
        fecha_inicio,
        id_puesto,
        id_jornada
        )
        VALUES
        (
        :nombre,
        TO_DATE(:fecha_nacimiento,'YYYY-MM-DD'),
        :genero,
        :nacionalidad,
        :no_afiliacion_igss,
        :no_dpi_permiso,
        TO_DATE(:fecha_inicio,'YYYY-MM-DD'),
        :id_puesto,
        :id_jornada
        )`,
        [
        nombre,
        fecha_nacimiento,
        genero,
        nacionalidad,
        no_afiliacion_igss,
        no_dpi_permiso,
        fecha_inicio,
        id_puesto,
        id_jornada
        ],
        { autoCommit: true }
        );

        res.send("Empleado creado correctamente");

        await connection.close();

    } catch (error) {

        console.error(error);
        res.status(500).send("Error al crear empleado");

    }
}

// Actualizar empleado
async function actualizarEmpleado(req, res) {

    const id = req.params.id;
    const { nombre, genero, nacionalidad } = req.body;

    try {

        const connection = await getConnection();

        await connection.execute(
            `UPDATE NOMINA_ADMIN.EMPLEADO
             SET NOMBRE = :nombre,
                 GENERO = :genero,
                 NACIONALIDAD = :nacionalidad
             WHERE ID_EMPLEADO = :id`,
            [nombre, genero, nacionalidad, id],
            { autoCommit: true }
        );

        res.send("Empleado actualizado");

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al actualizar empleado");
    }
}

// Eliminar empleado
async function eliminarEmpleado(req, res) {

    const id = req.params.id;

    try {

        const connection = await getConnection();

        await connection.execute(
            "DELETE FROM NOMINA_ADMIN.EMPLEADO WHERE ID_EMPLEADO = :id",
            [id],
            { autoCommit: true }
        );

        res.send("Empleado eliminado");

        await connection.close();

    } catch (error) {
        console.error(error);
        res.status(500).send("Error al eliminar empleado");
    }
}


const obtenerEmpleadosCompleto = async (req, res) => {

try {

const connection = await getConnection();

const result = await connection.execute(
`
SELECT
e.id_empleado,
e.nombre,
e.correo,
e.telefono,

p.id_puesto,
p.nombre_puesto,
p.sueldo_base,

d.nombre_departamento,

j.id_jornada,
j.nombre_jornada

FROM empleado e

JOIN puestos p
ON e.id_puesto = p.id_puesto

JOIN departamentos d
ON p.id_departamento = d.id_departamento

JOIN jornadas j
ON e.id_jornada = j.id_jornada
`,
[],
{ outFormat: require("oracledb").OUT_FORMAT_OBJECT }
);

res.json(result.rows);

await connection.close();

} catch (error) {

res.status(500).send(error.message);

}

};

module.exports = {
  obtenerEmpleadosCompleto
};

module.exports = {
 obtenerEmpleados,
 obtenerEmpleadoPorId,
 crearEmpleado,
 actualizarEmpleado,
 eliminarEmpleado,
 obtenerEmpleadosCompleto
};