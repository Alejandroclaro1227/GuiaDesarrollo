/**
 * ============================================================================
 * MODELO DE USUARIO
 * ============================================================================
 * 
 * Este modelo define la estructura de un usuario.
 * 
 * PROPIEDADES:
 * - id: Identificador único del usuario
 * - nombre: Nombre del usuario
 * - email: Email del usuario (debe ser único)
 * - password: Contraseña (debe estar hasheada en producción)
 * - rol: Rol del usuario (admin, user, moderator)
 * 
 * NOTA: En producción, las contraseñas deben estar hasheadas con bcrypt.
 * 
 * ============================================================================
 */

class UsuariosData {
    /**
     * Constructor del modelo Usuario
     * 
     * @param {number} id - Identificador único
     * @param {string} nombre - Nombre del usuario
     * @param {string} email - Email del usuario
     * @param {string} password - Contraseña (debe estar hasheada)
     * @param {string} rol - Rol del usuario (admin, user, moderator)
     */
    constructor(id, nombre, email, password, rol) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.password = password;
        this.rol = rol;
    }
}

module.exports = UsuariosData;