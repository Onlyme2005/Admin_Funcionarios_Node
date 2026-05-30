import { Router } from 'express';
import { verificarToken, esAdministrador } from '../middlewares/auth.js';

const router = Router();

// Módulo maestro: Totalmente bloqueado para el rol 'funcionario'
router.use(verificarToken, esAdministrador);

router.get('/', (req, res) => res.json({ msg: 'Lista de Formación Académica (Solo Admin)' }));
router.post('/', (req, res) => res.json({ msg: 'Nueva Formación Académica creada (Solo Admin)' }));

export default router;