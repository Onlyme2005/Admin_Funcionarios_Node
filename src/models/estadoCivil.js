import { DataTypes } from 'sequelize';
import db from '../config/db.js';

    const EstadoCivil = db.define('EstadoCivil', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING, allowNull: false }
    }, { tableName: 'estado_civil', timestamps: false });

export default EstadoCivil;