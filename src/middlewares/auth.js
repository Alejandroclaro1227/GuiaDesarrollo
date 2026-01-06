/**
 * ============================================================================
 * MIDDLEWARES DE AUTENTICACIÓN Y AUTORIZACIÓN
 * ============================================================================
 * 
 * Este módulo contiene los middlewares para proteger rutas y validar
 * permisos de usuarios basados en roles.
 * 
 * MIDDLEWARES DISPONIBLES:
 * - authMiddleware: Verifica que el usuario esté autenticado
 * - requireRole: Verifica que el usuario tenga un rol específico
 * 
 * USO:
 * - Proteger rutas: app.get('/ruta', authMiddleware, handler)
 * - Validar roles: app.delete('/ruta', authMiddleware, requireRole('admin'), handler)
 * 
 * FORMATO DEL TOKEN EN HEADER:
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
 * 
 * ============================================================================
 */

const { verificarToken: verificarTokenJWT } = require('../utils/jwt');

/**
 * Middleware de autenticación
 * 
 * Verifica que la petición incluya un token JWT válido en el header Authorization.
 * Si el token es válido, agrega los datos del usuario a req.usuario.
 * Si no es válido, responde con error y detiene la ejecución.
 * 
 * @param {Object} req - Request object de Express
 * @param {Object} res - Response object de Express
 * @param {Function} next - Función para continuar al siguiente middleware
 * 
 * @example
 * // En las rutas:
 * router.get('/perfil', authMiddleware, (req, res) => {
 *   // req.usuario contiene los datos del usuario autenticado
 *   res.json({ usuario: req.usuario });
 * });
 */
function authMiddleware(req, res, next) {
    // Obtener el header Authorization
    // Formato esperado: "Bearer TOKEN"
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];
    
    // Validar que exista el header
    if (!authHeader) {
        return res.status(403).json({ 
            success: false,
            data: null,
            error: 'No se proporcionó token de autenticación. Incluye el header: Authorization: Bearer TOKEN'
        });
    }
    
    // Extraer el token del header
    // El formato es: "Bearer TOKEN", necesitamos solo "TOKEN"
    const parts = authHeader.split(' ');
    
    // Validar formato correcto
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.status(403).json({ 
            success: false,
            data: null,
            error: 'Formato de token inválido. Debe ser: Authorization: Bearer TOKEN'
        });
    }
    
    const token = parts[1];
    
    // Validar que el token no esté vacío
    if (!token || token.trim() === '') {
        return res.status(403).json({ 
            success: false,
            data: null,
            error: 'Token no proporcionado o vacío'
        });
    }
    
    try {
        // Verificar y decodificar el token
        // Si es válido, retorna el payload con los datos del usuario
        const decoded = verificarTokenJWT(token);
        
        // Agregar los datos del usuario al request
        // Ahora cualquier handler puede acceder a req.usuario
        req.usuario = decoded;
        
        // Continuar al siguiente middleware o handler
        next();
    } catch (error) {
        // El token es inválido, expirado o mal formateado
        return res.status(401).json({ 
            success: false,
            data: null,
            error: error.message || 'Token inválido o expirado'
        });
    }
}

/**
 * Middleware de autorización basado en roles (RBAC - Role-Based Access Control)
 * 
 * Verifica que el usuario autenticado tenga uno de los roles permitidos.
 * Debe usarse DESPUÉS de authMiddleware.
 * 
 * @param {...string} rolesPermitidos - Roles que pueden acceder a la ruta
 * 
 * @returns {Function} Middleware de Express
 * 
 * @example
 * // Solo admin puede acceder
 * router.delete('/usuarios/:id', 
 *   authMiddleware, 
 *   requireRole('admin'), 
 *   handler
 * );
 * 
 * // Admin o moderador pueden acceder
 * router.put('/productos/:id', 
 *   authMiddleware, 
 *   requireRole('admin', 'moderator'), 
 *   handler
 * );
 */
function requireRole(...rolesPermitidos) {
    return (req, res, next) => {
        // Verificar que el usuario esté autenticado
        // (debe haberse ejecutado authMiddleware primero)
        if (!req.usuario) {
            return res.status(401).json({
                success: false,
                data: null,
                error: 'Usuario no autenticado. Usa authMiddleware primero.'
            });
        }
        
        // Verificar que el usuario tenga un rol
        if (!req.usuario.rol) {
            return res.status(403).json({
                success: false,
                data: null,
                error: 'Usuario sin rol asignado'
            });
        }
        
        // Verificar que el rol del usuario esté en los roles permitidos
        if (!rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({
                success: false,
                data: null,
                error: `Acceso denegado. Se requiere uno de estos roles: ${rolesPermitidos.join(', ')}. Tu rol actual: ${req.usuario.rol}`
            });
        }
        
        // El usuario tiene permisos, continuar
        next();
    };
}

/**
 * Middleware para verificar que el usuario solo pueda acceder a sus propios recursos
 * 
 * Útil para casos como: "Un usuario solo puede editar su propio perfil"
 * 
 * @param {string} paramName - Nombre del parámetro en la URL que contiene el ID
 * 
 * @returns {Function} Middleware de Express
 * 
 * @example
 * // Usuario solo puede ver su propio perfil (a menos que sea admin)
 * router.get('/usuarios/:id', 
 *   authMiddleware, 
 *   requireOwnershipOrAdmin('id'), 
 *   handler
 * );
 */
function requireOwnershipOrAdmin(paramName = 'id') {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({
                success: false,
                data: null,
                error: 'Usuario no autenticado'
            });
        }
        
        // Admin puede acceder a cualquier recurso
        if (req.usuario.rol === 'admin') {
            return next();
        }
        
        // Obtener el ID del parámetro de la URL
        const resourceId = Number(req.params[paramName]);
        const userId = Number(req.usuario.id);
        
        // Verificar que el ID del recurso coincida con el ID del usuario
        if (resourceId !== userId) {
            return res.status(403).json({
                success: false,
                data: null,
                error: 'Solo puedes acceder a tus propios recursos'
            });
        }
        
        next();
    };
}

// Exportar middlewares
module.exports = { 
    authMiddleware,              // Verificar autenticación
    requireRole,                // Verificar rol específico
    requireOwnershipOrAdmin     // Verificar propiedad del recurso
};