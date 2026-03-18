const oracledb = require("oracledb");

const dbConfig = {
    user: "NOMINA_ADMIN",
    password: "NominaGT_2026!",
    connectString: "localhost:1521/XEPDB1"
};

async function getConnection() {
    try {
        const connection = await oracledb.getConnection(dbConfig);
        console.log("Conectado a Oracle Database");
        return connection;
    } catch (err) {
        console.error("Error conectando a Oracle:", err);
    }
}

module.exports = { getConnection };