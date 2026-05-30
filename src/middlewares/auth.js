import jwt from 'jsonwebtoken';

// Verificar si el Token existe y es válido
    export const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Acceso denegado. Cabecera Authorization vacía.' });
    }

    try {
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = verificado; 
        next(); 
    } catch (error) {
        return res.status(403).json({ message: 'Token inválido o expirado.' });
    }
    };

    // Regula los módulos maestros (Estado Civil, Formación Académica, etc.) -> Solo Admin puede entrar
    export const esAdministrador = (req, res, next) => {
    if (req.usuario && req.usuario.role === 'administrador') {
        next(); 
    } else {
        return res.status(403).json({ message: 'Acceso denegado. Se requieren permisos de Administrador.' });
    }
    };

    // Regula la tabla "funcionarios" -> Admin hace todo, Funcionario SOLO puede listar (GET)
    export const permisoModuloFuncionarios = (req, res, next) => {
    if (!req.usuario) return res.status(401).json({ message: 'No autenticado.' });

    if (req.usuario.role === 'administrador') return next();

    // El rol 'funcionario' solo puede visualizar (Método GET)
    if (req.usuario.role === 'funcionario' && req.method === 'GET') return next();

    return res.status(403).json({ message: 'Los funcionarios comunes solo pueden visualizar el listado.' });
    };
