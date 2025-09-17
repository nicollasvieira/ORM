import express from 'express';
import sequelize from './config/database.js';
import userRoutes from './routes/userRoutes.js';

const app = express();

// Middleware para entender JSON
app.use(express.json());

// Rotas
app.use("/api", userRoutes);

// Testa Conexão com o Banco
sequelize.sync()
    .then(() => console.log("Banco Sincronizado ✅"))
    .catch((err) => console.error("Erro ao conectar", err));

export default app;