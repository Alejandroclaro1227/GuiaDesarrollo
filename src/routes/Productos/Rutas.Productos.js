/**
 * ============================================================================
 * RUTAS DE PRODUCTOS
 * ============================================================================
 * 
 * Este archivo define todas las rutas relacionadas con productos.
 * 
 * RUTAS PÚBLICAS (sin autenticación):
 * - GET /productos - Ver todos los productos
 * - GET /productos/:id - Ver producto por ID
 * 
 * RUTAS PROTEGIDAS (requieren autenticación):
 * - POST /productos - Crear nuevo producto
 * - PUT /productos/:id - Actualizar producto
 * - DELETE /productos/:id - Eliminar producto
 * 
 * MIDDLEWARES:
 * - authMiddleware: Verifica que el usuario esté autenticado
 * - requireRole: Verifica que el usuario tenga un rol específico
 * - ValidacionesProductos: Valida datos de entrada
 * 
 * ============================================================================
 */

const { Router } = require("express");
const ProductoController = require("../../controllers/Productos/Controller.Productos");
const { authMiddleware, requireRole } = require("../../middlewares/auth");
const { ValidacionesProductos } = require("../../middlewares/Validaciones");

const router = Router();
const productoController = new ProductoController();

/**
 * ========================================================================
 * RUTAS PÚBLICAS (No requieren autenticación)
 * ========================================================================
 */

// Ver todos los productos
// GET /productos
router.get("/", (req, res) => productoController.GetProductos(req, res));

// Ver producto por ID
// GET /productos/:id
router.get("/:id", (req, res) => productoController.GetProductoID(req, res));

/**
 * ========================================================================
 * RUTAS PROTEGIDAS (Requieren autenticación)
 * ========================================================================
 */

// Crear nuevo producto (solo admin)
// POST /productos
// Headers: Authorization: Bearer TOKEN
// Body: { nombre, precio, stock, descripcion, categoria, ... }
router.post("/", 
    authMiddleware, 
    requireRole('admin'), 
    ValidacionesProductos,
    (req, res) => productoController.PostCrearProducto(req, res)
);

// Actualizar producto (solo admin)
// PUT /productos/:id
// Headers: Authorization: Bearer TOKEN
// Body: { nombre?, precio?, stock?, ... }
router.put("/:id", 
    authMiddleware, 
    requireRole('admin'),
    (req, res) => productoController.PutActualizarProducto(req, res)
);

// Eliminar producto (solo admin)
// DELETE /productos/:id
// Headers: Authorization: Bearer TOKEN
router.delete("/:id", 
    authMiddleware, 
    requireRole('admin'),
    (req, res) => productoController.DeleteProducto(req, res)
);

module.exports = router;