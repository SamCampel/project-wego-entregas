const express = require('express');
const pool = require('./config/database');
const driverRoutes = require('./routes/drivers');
const authRoutes = require ('./routes/auth');

const app = express();
app.use(express.json());

app.use('/api/drivers', driverRoutes);

app.use('/api', authRoutes);

async function testConnection() {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS result');
        console.log('Conexão com o banco de dados bemsucedida:', rows[0].result);
    } catch (error) {
        console.error('Erro ao conectar ao banco de dados:', error.message);
    }
}

testConnection();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`);
});