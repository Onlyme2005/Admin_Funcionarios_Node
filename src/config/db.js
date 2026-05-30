import { Sequelize } from 'sequelize';

const db = new Sequelize(
  'gestion_funcionarios', // Nombre de tu base de datos
  'root',                 // Tu usuario
  'Bris',   // Pon aquí tu contraseña de Workbench
    {
        host: 'localhost',
        dialect: 'mysql',
        port: 3306,
        logging: false,
    }
    );

export default db;