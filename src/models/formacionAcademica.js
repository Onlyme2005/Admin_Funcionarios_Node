import { DataTypes } from 'sequelize';
import db from '../config/db.js';

    const FormacionAcademica = db.define('FormacionAcademica', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING, allowNull: false }
    }, { tableName: 'formacion_academica', timestamps: false });

export default FormacionAcademica;