import { DataTypes } from 'sequelize';
import db from '../config/db.js';

const Usuario = db.define('Usuario', {
  // Mapeamos tu Primary Key real
    id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true,
        field: 'id_funcionario' // Esto le dice a Node que en la BD se llama distinto
    },
    // Tus columnas existentes (las dejamos permitiendo nulos para no obligarte a llenarlas ahora)
    nombre: { type: DataTypes.STRING(45), allowNull: false },
    apellido: { type: DataTypes.STRING(45), allowNull: true },
    numero_documento: { type: DataTypes.INTEGER, allowNull: true },
    id_tipo_documento: { type: DataTypes.INTEGER, allowNull: true },
    id_estado: { type: DataTypes.INTEGER, allowNull: true },
    telefono: { type: DataTypes.STRING(20), allowNull: true },
    direccion: { type: DataTypes.STRING(50), allowNull: true },

    // 🌟 NUESTRAS COLUMNAS NUEVAS PARA EL LOGIN
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('administrador', 'funcionario'), allowNull: false },
    }, { 
    tableName: 'funcionarios', 
    timestamps: false // Lo ponemos en false para que no te exija las columnas createdAt/updatedAt
    });

export default Usuario;