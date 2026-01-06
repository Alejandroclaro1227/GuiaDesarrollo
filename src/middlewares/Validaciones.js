/**
 * ============================================================================
 * MIDDLEWARES DE VALIDACIÓN
 * ============================================================================
 * 
 * Este módulo contiene middlewares para validar datos de entrada antes de
 * procesarlos en los controladores.
 * 
 * MIDDLEWARES DISPONIBLES:
 * - ValidacionesUsuarios: Valida datos de usuario (nombre, email, password, rol)
 * - ValidacionRol: Valida que el rol sea válido
 * 
 * NOTA: En producción, considera usar librerías como express-validator o Joi
 * para validaciones más robustas y reutilizables.
 * 
 * ============================================================================
 */

/**
 * Valida los datos requeridos para crear o actualizar un usuario
 * 
 * Campos validados:
 * - nombre: Requerido, no vacío
 * - email: Requerido, no vacío
 * - password: Requerido, no vacío
 * - rol: Requerido, no vacío
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Función para continuar
 * 
 * @returns {void} Responde con error 400 si la validación falla
 */
function ValidacionesUsuarios(req, res, next) {
    const { nombre, email, password, rol } = req.body;
    
    // Validar nombre
    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El nombre es requerido"
        });
    }
    
    // Validar email
    if (!email || email.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El email es requerido"
        });
    }
    
    // Validar formato de email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El formato del email no es válido"
        });
    }
    
    // Validar password
    if (!password || password.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "La contraseña es requerida"
        });
    }
    
    // Validar longitud mínima de password
    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "La contraseña debe tener al menos 6 caracteres"
        });
    }
    
    // Validar rol
    if (!rol || rol.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El rol es requerido"
        });
    }
    
    // Si todas las validaciones pasan, continuar
    next();
}

/**
 * Valida que el rol proporcionado sea válido
 * 
 * Roles permitidos: 'admin', 'user', 'moderator'
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Función para continuar
 * 
 * @returns {void} Responde con error 400 si el rol no es válido
 */
function ValidacionRol(req, res, next) {
    const { rol } = req.body;
    
    // Lista de roles válidos
    const rolesValidos = ['admin', 'user', 'moderator'];
    
    // Validar que el rol esté en la lista de roles válidos
    if (!rol || !rolesValidos.includes(rol.toLowerCase())) {
        return res.status(400).json({
            success: false,
            data: null,
            error: `Rol inválido. Roles permitidos: ${rolesValidos.join(', ')}`
        });
    }
    
    // Normalizar el rol a minúsculas
    req.body.rol = rol.toLowerCase();
    
    next();
}

/**
 * Valida los datos requeridos para crear o actualizar un producto
 * 
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Función para continuar
 * 
 * @returns {void} Responde con error 400 si la validación falla
 */
function ValidacionesProductos(req, res, next) {
    const { nombre, precio, stock, descripcion, categoria } = req.body;
    
    // Validar nombre
    if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El nombre del producto es requerido"
        });
    }
    
    // Validar precio
    if (precio === undefined || precio === null) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El precio es requerido"
        });
    }
    
    if (typeof precio !== 'number' || precio <= 0) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El precio debe ser un número mayor a 0"
        });
    }
    
    // Validar stock
    if (stock === undefined || stock === null) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El stock es requerido"
        });
    }
    
    if (typeof stock !== 'number' || stock < 0) {
        return res.status(400).json({
            success: false,
            data: null,
            error: "El stock debe ser un número mayor o igual a 0"
        });
    }
    
    // Validar descripción
    if (!descripcion || descripcion.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "La descripción es requerida"
        });
    }
    
    // Validar categoría
    if (!categoria || categoria.trim() === "") {
        return res.status(400).json({
            success: false,
            data: null,
            error: "La categoría es requerida"
        });
    }
    
    next();
}

module.exports = { 
    ValidacionesUsuarios, 
    ValidacionRol,
    ValidacionesProductos 
};