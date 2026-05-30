import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';

// Importar las Rutas
import usuarioRoutes from './routes/usuario.routes.js';
import formacionRoutes from './routes/formacion.routes.js';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Enlazar Endpoints de la API
app.use('/api/funcionarios', usuarioRoutes);
app.use('/api/formacion-academica', formacionRoutes);

const PORT = process.env.PORT || 4000;

// Sincronizar con tu MySQL Workbench existente
    db.sync({ alter: true })
    .then(() => {
        console.log('¡Conexión exitosa a la BD gestion_funcionarios!');
        app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
    })
    .catch(err => console.error('Error al conectar con MySQL:', err));