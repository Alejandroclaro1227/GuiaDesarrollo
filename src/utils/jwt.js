/**
 * ============================================================================
 * UTILIDADES JWT (JSON Web Token)
 * ============================================================================
 * 
 * Este módulo contiene todas las funciones relacionadas con la generación y
 * verificación de tokens JWT para autenticación.
 * 
 * BUENAS PRÁCTICAS IMPLEMENTADAS:
 * - Separación de responsabilidades (utilidades puras)
 * - Validación de variables de entorno
 * - Manejo de errores descriptivos
 * - Tokens con tiempos de expiración apropiados
 * - Refresh tokens para mejor UX
 * 
 * USO EN PRODUCCIÓN:
 * - Access Token: 15-30 minutos (seguridad)
 * - Refresh Token: 7-30 días (conveniencia)
 * 
 * ============================================================================
 */

const jwt = require("jsonwebtoken");

/**
 * Genera un par de tokens JWT (access token y refresh token) para un usuario
 * 
 * @param {Object} usuario - Objeto con los datos del usuario
 * @param {number} usuario.id - ID único del usuario
 * @param {string} usuario.email - Email del usuario
 * @param {string} usuario.nombre - Nombre del usuario
 * @param {string} usuario.rol - Rol del usuario (admin, user, etc.)
 * 
 * @returns {Object} Objeto con dos tokens:
 *   - token: Access token (expira en 30 minutos)
 *   - refreshToken: Refresh token (expira en 7 días)
 * 
 * @throws {Error} Si JWT_SECRET no está definido en las variables de entorno
 * 
 * @example
 * const { GenerateToken } = require('./utils/jwt');
 * const tokens = GenerateToken({
 *   id: 1,
 *   email: 'usuario@example.com',
 *   nombre: 'Juan',
 *   rol: 'admin'
 * });
 * // tokens = { token: 'eyJhbGc...', refreshToken: 'eyJhbGc...' }
 */
function GenerateToken(usuario) {
    // Validar que se reciban los datos necesarios
    if (!usuario || !usuario.id || !usuario.email || !usuario.rol) {
        throw new Error("Datos de usuario incompletos para generar token");
    }

    // Crear el payload (datos que se guardarán en el token)
    // IMPORTANTE: No incluir información sensible como contraseñas
    const payload = {
        id: usuario.id,
        email: usuario.email,
        nombre: usuario.nombre,
        rol: usuario.rol,
        // iat (issued at) y exp (expiration) se agregan automáticamente por jwt.sign
    };

    // Obtener la clave secreta desde variables de entorno
    // NUNCA hardcodear claves secretas en el código
    const secretKey = process.env.JWT_SECRET;
    
    if (!secretKey) {
        throw new Error("JWT_SECRET no está definido en las variables de entorno");
    }

    // Generar Access Token (token de acceso)
    // Expira en 30 minutos - tiempo corto por seguridad
    // Si se compromete, el daño es limitado
    const token = jwt.sign(payload, secretKey, { 
        expiresIn: "30m",  // 30 minutos
        // algorithm: 'HS256' es el default, no es necesario especificarlo
    });

    // Generar Refresh Token (token de renovación)
    // Expira en 7 días - tiempo largo para mejor experiencia de usuario
    // Se usa para obtener nuevos access tokens sin volver a hacer login
    const refreshToken = jwt.sign(payload, secretKey, { 
        expiresIn: "7d"  // 7 días
    });

    return { 
        token,           // Para usar en peticiones autenticadas
        refreshToken     // Para renovar el access token cuando expire
    };
}

/**
 * Verifica y decodifica un token JWT
 * 
 * @param {string} token - Token JWT a verificar
 * 
 * @returns {Object} Payload decodificado del token (datos del usuario)
 * 
 * @throws {Error} Si el token es inválido, expirado o la firma no coincide
 * 
 * @example
 * const { verificarToken } = require('./utils/jwt');
 * try {
 *   const datos = verificarToken('eyJhbGciOiJIUzI1NiIs...');
 *   // datos = { id: 1, email: 'usuario@example.com', ... }
 * } catch (error) {
 *   // Token inválido o expirado
 * }
 */
function verificarToken(token) {
    // Validar que se reciba un token
    if (!token || typeof token !== 'string') {
        throw new Error("Token no proporcionado o formato inválido");
    }

    try {
        // Obtener la clave secreta (debe ser la misma usada para firmar)
        const secretKey = process.env.JWT_SECRET;
        
        if (!secretKey) {
            throw new Error("JWT_SECRET no está definido en las variables de entorno");
        }

        // Verificar y decodificar el token
        // jwt.verify hace tres cosas:
        // 1. Verifica que la firma sea válida (no fue modificado)
        // 2. Verifica que no haya expirado
        // 3. Retorna el payload decodificado
        const decoded = jwt.verify(token, secretKey);
        
        return decoded;
    } catch (error) {
        // Manejar diferentes tipos de errores de JWT
        if (error.name === 'TokenExpiredError') {
            throw new Error("Token expirado. Por favor, renueva tu sesión");
        } else if (error.name === 'JsonWebTokenError') {
            throw new Error("Token inválido o mal formateado");
        } else if (error.name === 'NotBeforeError') {
            throw new Error("Token aún no es válido");
        } else {
            // Error genérico o de configuración
            throw new Error("Error al verificar token: " + error.message);
        }
    }
}

/**
 * Decodifica un token JWT SIN verificar la firma
 * 
 * ⚠️ ADVERTENCIA: Solo usar para debugging o lectura de datos públicos.
 * NO usar para autenticación, ya que no valida la firma.
 * 
 * @param {string} token - Token JWT a decodificar
 * 
 * @returns {Object|null} Payload decodificado o null si el formato es inválido
 * 
 * @example
 * const { decodificarToken } = require('./utils/jwt');
 * const datos = decodificarToken('eyJhbGciOiJIUzI1NiIs...');
 * // Útil para ver qué contiene un token sin validarlo
 */
function decodificarToken(token) {
    if (!token || typeof token !== 'string') {
        return null;
    }
    
    // Decodifica sin verificar (solo para lectura)
    return jwt.decode(token);
}

// Exportar funciones para uso en otros módulos
module.exports = {
    GenerateToken,      // Generar tokens
    verificarToken,    // Verificar tokens (para autenticación)
    decodificarToken   // Decodificar sin verificar (solo debugging)
};