import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

// Definindo tabela "Users"
const User = sequelize.define("User", {
    name: {
        type: DataTypes.STRING, // Texto Curto
        allowNull: false // Não pode ser vazio
    },
    email: {
        type: DataTypes.STRING,
        unique: true, // Não pode Repetir
        allowNull: false
    },
    age: {
        type: DataTypes.INTEGER
    }
});

// Expota o modelo
export default User;