const express = require("express");
const cors = require("cors");

const empleadosRoutes = require("./routes/empleados");
const jornadasRoutes = require("./routes/jornadas");
const puestosRoutes = require("./routes/puestos");
const motivoBajaRoutes = require("./routes/motivoBaja");
const departamentosRoutes = require("./routes/departamentos");



const app = express();

app.use(cors());
app.use(express.json());

// usar rutas
app.use("/empleados", empleadosRoutes);
app.use("/jornadas", jornadasRoutes);
app.use("/puestos", puestosRoutes);
app.use("/motivos-baja", motivoBajaRoutes);
app.use("/departamentos", departamentosRoutes);

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});