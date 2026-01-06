/**
 * ============================================================================
 * CONTROLADOR DE USUARIOS
 * ============================================================================
 * 
 * Este controlador maneja todas las peticiones relacionadas con usuarios,
 * incluyendo autenticación (login, refresh token, logout) y CRUD de usuarios.
 * 
 * RESPONSABILIDADES:
 * - Validar datos de entrada
 * - Llamar a los servicios correspondientes
 * - Formatear respuestas consistentes
 * - Manejar errores apropiadamente
 * 
 * FORMATO DE RESPUESTA:
 * Todas las respuestas siguen el formato: { success, data, error }
 * 
 * ============================================================================
 */

const ServicesUsuarios = require('../../services/Usuarios/Services.Usuarios');
const { GenerateToken, verificarToken } = require('../../utils/jwt');
const bcrypt = require('bcrypt');

class UsuarioController {
    constructor() {
        this.usuarioService = new ServicesUsuarios();
    }

    async VerUsuarios(req, res) {
        try {
            const usuarios = await this.usuarioService.GetAllUsuarios();
            res.status(200).json({
                success: true,
                data: usuarios,
                error: null,
                cantidad : usuarios.length
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                data: null,
                error: error.message,
                cantidad: 0
            })
        }
    }

    async VerUsuarioID(req, res) {
        try {
            const { id } = req.params;
            const usuario = await this.usuarioService.GetUsuariosID(Number(id));
            res.status(200).json({
                success: true,
                data: usuario,
                error: null
            });
        } catch (error) {
            const statusCode = error.message === "Usuario no encontrado" ? 404 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    async VerUsuariosByRol(req, res) {
        try {
            const { rol } = req.params;
            const usuarios = await this.usuarioService.GetUsuriosByRol(rol);
            res.status(200).json({
                success: true,
                data: usuarios,
                error: null
            });
        } catch (error) {
            const statusCode = error.message === "No tienes permisos para ver los usuarios" ? 403 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message,
                cantidad: 0
            });
        }
    }

    async CrearUsuario(req, res) {
        try {
            const usuario = await this.usuarioService.CreateUsuario(req.body);
            res.status(201).json({
                success: true,
                data: usuario,
                error: null
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    async ActualizarUsuario(req, res) {
        try {
            const { id } = req.params;
            const actualizaciones = req.body;
            
            // Verificar que el usuario solo pueda actualizar su propio perfil
            // (a menos que sea admin)
            if (req.usuario && req.usuario.rol !== 'admin') {
                if (Number(id) !== req.usuario.id) {
                    return res.status(403).json({
                        success: false,
                        data: null,
                        error: 'Solo puedes actualizar tu propio perfil'
                    });
                }
            }
            
            const usuario = await this.usuarioService.UpdateUsuario(Number(id), actualizaciones);
            res.status(200).json({
                success: true,
                data: usuario,
                error: null
            });
        } catch (error) {
            const statusCode = error.message === "Usuario no encontrado" ? 404 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    /**
     * ========================================================================
     * MÉTODOS DE AUTENTICACIÓN
     * ========================================================================
     */

    /**
     * Login - Autenticar usuario y generar tokens
     * 
     * Endpoint: POST /usuarios/login
     * Body: { email: string, password: string }
     * 
     * @param {Object} req - Request con email y password en el body
     * @param {Object} res - Response object
     * 
     * @returns {Object} Tokens y datos del usuario (sin password)
     */
    async Login(req, res) {
        try {
            const { email, password } = req.body;

            // Validar que se proporcionen email y password
            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: 'Email y contraseña son requeridos'
                });
            }

            // Buscar usuario por email
            const usuario = await this.usuarioService.GetUsuarioByEmail(email);

            // Verificar contraseña
            // NOTA: En producción, las contraseñas deben estar hasheadas con bcrypt
            // Por ahora comparamos directamente (solo para desarrollo)
            // const isValidPassword = await bcrypt.compare(password, usuario.password);
            const isValidPassword = password === usuario.password;

            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    data: null,
                    error: 'Email o contraseña incorrectos'
                });
            }

            // Generar tokens JWT
            const { token, refreshToken } = GenerateToken({
                id: usuario.id,
                email: usuario.email,
                nombre: usuario.nombre,
                rol: usuario.rol
            });

            // Responder con tokens y datos del usuario (sin password)
            res.status(200).json({
                success: true,
                data: {
                    token,              // Access token (30 minutos)
                    refreshToken,       // Refresh token (7 días)
                    usuario: {
                        id: usuario.id,
                        email: usuario.email,
                        nombre: usuario.nombre,
                        rol: usuario.rol
                        // NO incluir password por seguridad
                    }
                },
                error: null
            });
        } catch (error) {
            // Manejar diferentes tipos de errores
            const statusCode = error.message === "Usuario no encontrado" ? 401 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message === "Usuario no encontrado" 
                    ? 'Email o contraseña incorrectos' 
                    : error.message
            });
        }
    }

    /**
     * Refresh Token - Renovar access token usando refresh token
     * 
     * Endpoint: POST /usuarios/refresh
     * Body: { refreshToken: string }
     * 
     * @param {Object} req - Request con refreshToken en el body
     * @param {Object} res - Response object
     * 
     * @returns {Object} Nuevo access token
     */
    async RefreshToken(req, res) {
        try {
            const { refreshToken } = req.body;

            // Validar que se proporcione refreshToken
            if (!refreshToken) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: 'Refresh token es requerido'
                });
            }

            // Verificar y decodificar el refresh token
            const decoded = verificarToken(refreshToken);

            // Generar nuevo access token con los datos del usuario
            const { token } = GenerateToken({
                id: decoded.id,
                email: decoded.email,
                nombre: decoded.nombre,
                rol: decoded.rol
            });

            res.status(200).json({
                success: true,
                data: {
                    token  // Nuevo access token
                },
                error: null
            });
        } catch (error) {
            res.status(401).json({
                success: false,
                data: null,
                error: 'Refresh token inválido o expirado. Por favor, inicia sesión nuevamente.'
            });
        }
    }

    /**
     * Get Perfil - Obtener datos del usuario autenticado
     * 
     * Endpoint: GET /usuarios/perfil
     * Headers: Authorization: Bearer TOKEN
     * 
     * Requiere autenticación (authMiddleware)
     * 
     * @param {Object} req - Request con usuario en req.usuario (del middleware)
     * @param {Object} res - Response object
     * 
     * @returns {Object} Datos del usuario autenticado
     */
    async GetPerfil(req, res) {
        try {
            // req.usuario viene del authMiddleware
            // Contiene los datos decodificados del token
            const usuarioId = req.usuario.id;

            // Obtener datos completos del usuario desde la base de datos
            const usuario = await this.usuarioService.GetUsuariosID(usuarioId);

            // Responder sin incluir password
            res.status(200).json({
                success: true,
                data: {
                    id: usuario.id,
                    email: usuario.email,
                    nombre: usuario.nombre,
                    rol: usuario.rol
                },
                error: null
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    /**
     * Logout - Cerrar sesión
     * 
     * Endpoint: POST /usuarios/logout
     * Headers: Authorization: Bearer TOKEN
     * 
     * NOTA: En producción, aquí deberías agregar el token a una blacklist
     * para invalidarlo antes de que expire. Por ahora solo respondemos éxito.
     * 
     * @param {Object} req - Request
     * @param {Object} res - Response object
     * 
     * @returns {Object} Confirmación de logout
     */
    async Logout(req, res) {
        try {
            // En producción, aquí deberías:
            // 1. Extraer el token del header
            // 2. Agregarlo a una blacklist (Redis, base de datos, etc.)
            // 3. El middleware authMiddleware verificaría la blacklist
            
            // Por ahora, solo respondemos éxito
            // El cliente debe eliminar el token de su almacenamiento local
            res.status(200).json({
                success: true,
                data: {
                    message: 'Sesión cerrada exitosamente'
                },
                error: null
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }
}

module.exports = UsuarioController;