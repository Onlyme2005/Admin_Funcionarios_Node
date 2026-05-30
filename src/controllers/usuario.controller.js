import Usuario from '../models/usuario.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// ==========================================
// 1. REGISTRO DE USUARIOS
// ==========================================
export const registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password, role } = req.body;

        const existeUsuario = await Usuario.findOne({ where: { email } });
        if (existeUsuario) {
            return res.status(400).json({ message: 'El correo ya está registrado.' });
        }

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const passwordEncriptada = await bcrypt.hash(password, salt);

        // Guardar en MySQL
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada,
            role // 'administrador' o 'funcionario'
        });

        return res.status(201).json({
            message: 'Usuario creado con éxito',
            usuario: {
                id: nuevoUsuario.id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                role: nuevoUsuario.role
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al crear el usuario.' });
    }
}; // <-- Llave de cierre de registrarUsuario

// ==========================================
// 2. AUTENTICACIÓN / LOGIN
// ==========================================
export const loginUsuario = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar usuario
        const usuario = await Usuario.findOne({ where: { email } });
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }

        // Verificar contraseña
        const passwordCorrecto = await bcrypt.compare(password, usuario.password);
        if (!passwordCorrecto) {
            return res.status(400).json({ message: 'Contraseña incorrecta.' });
        }

        // Generar Token JWT con el rol actualizado
        const token = jwt.sign(
            { id: usuario.id, role: usuario.role },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        return res.json({
            message: 'Autenticación exitosa',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                role: usuario.role
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error al iniciar sesión.' });
    }
}; // <-- ¡ESTA ERA LA LLAVE QUE FALTABA! Ahora loginUsuario cierra aquí.

// ==========================================
// 3. LISTAR USUARIOS
// ==========================================
export const obtenerUsuarios = async (req, res) => {
    try {
        // 1. Buscamos todos los registros en la tabla de funcionarios
        const usuarios = await Usuario.findAll({
            // Opcional: Esto evita que la contraseña viaje a Postman por seguridad
            attributes: { exclude: ['password'] } 
        });

        // 2. Respondemos con el mensaje Y la variable que contiene los datos
        return res.json({ 
            msg: 'Listado de funcionarios/usuarios devuelto con éxito.',
            usuarios // ¡Esta es la variable mágica que mostrará la lista en Postman!
        });

    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        return res.status(500).json({ msg: 'Error interno del servidor' });
    }
}; 

// ==========================================
// 4. EDITAR / ACTUALIZAR USUARIO
// ==========================================
export const actualizarUsuario = async (req, res) => {
    try {
        // 1. Capturamos el ID que viene en la URL (ej: /api/funcionarios/2)
        const { id } = req.params;
        
        // 2. Capturamos los datos nuevos que enviamos desde Postman
        const { nombre, email, role, telefono, direccion } = req.body;

        // 3. Buscamos si el usuario existe en la base de datos
        const usuario = await Usuario.findByPk(id); // findByPk busca por Primary Key (ID)
        
        if (!usuario) {
            return res.status(404).json({ message: 'Usuario no encontrado.' });
        }

        // 4. Actualizamos los datos
        await usuario.update({
            nombre: nombre || usuario.nombre, // Si no envían nombre nuevo, deja el que estaba
            email: email || usuario.email,
            role: role || usuario.role,
            telefono: telefono || usuario.telefono,
            direccion: direccion || usuario.direccion
        });

        // 5. Respondemos con éxito
        return res.json({
            message: 'Usuario actualizado con éxito',
            usuario
        });

    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        return res.status(500).json({ message: 'Error interno al actualizar el usuario.' });
    }
};