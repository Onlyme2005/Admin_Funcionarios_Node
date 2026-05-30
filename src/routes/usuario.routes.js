import { Router } from 'express';
import { verificarToken, permisoModuloFuncionarios } from '../middlewares/auth.js';
import { registrarUsuario, obtenerUsuarios, loginUsuario, actualizarUsuario } from '../controllers/usuario.controller.js';

const router = Router();

// Endpoint público para autenticarse
router.post('/login', loginUsuario);

// Endpoint protegido: se aplica la lógica mixta (Admin crea, Funcionario solo lee)
router.get('/', verificarToken, permisoModuloFuncionarios, obtenerUsuarios);

// Endpoint protegido para registrar (Recuerda quitar los middlewares temporalmente si necesitas crear el primer Admin)
router.post('/registrar', verificarToken, permisoModuloFuncionarios, registrarUsuario);

// Endpoint protegido para editar un usuario por su ID
router.put('/:id', verificarToken, permisoModuloFuncionarios, actualizarUsuario);
export default router;