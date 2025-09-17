import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
    dialect: "sqlite", // Tipo do Banco
    storage: "./src/database.sqlite" // Caminho do Arquivo
});

export default sequelize;