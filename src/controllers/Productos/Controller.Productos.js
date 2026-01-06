/**
 * ============================================================================
 * CONTROLADOR DE PRODUCTOS
 * ============================================================================
 * 
 * Este controlador maneja todas las peticiones relacionadas con productos.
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

const ProductoService = require("../../services/Productos/Services.Productos");

class ProductoController {
    constructor() {
        this.productoService = new ProductoService();
    }

    /**
     * Obtener todos los productos
     * 
     * Endpoint: GET /productos
     * 
     * @param {Object} req - Request object
     * @param {Object} res - Response object
     * 
     * @returns {Object} Lista de todos los productos
     */
    async GetProductos(req, res) {
        try {
            const productos = await this.productoService.VerDatosProductos();
            res.status(200).json({
                success: true,
                data: productos,
                error: null,
                cantidad: productos.length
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
     * Obtener un producto por su ID
     * 
     * Endpoint: GET /productos/:id
     * 
     * @param {Object} req - Request object con id en params
     * @param {Object} res - Response object
     * 
     * @returns {Object} Producto encontrado
     */
    async GetProductoID(req, res) {
        try {
            const { id } = req.params;
            
            // Validar que el ID sea un número
            if (isNaN(Number(id))) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: "El ID debe ser un número válido"
                });
            }
            
            const producto = await this.productoService.verProductoID(Number(id));
            res.status(200).json({
                success: true,
                data: producto,
                error: null
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    /**
     * Crear un nuevo producto
     * 
     * Endpoint: POST /productos
     * Body: { nombre, precio, stock, descripcion, categoria, ... }
     * 
     * @param {Object} req - Request object con datos del producto en body
     * @param {Object} res - Response object
     * 
     * @returns {Object} Producto creado
     */
    async PostCrearProducto(req, res) {
        try {
            const producto = await this.productoService.crearProducto(req.body);
            res.status(201).json({
                success: true,
                data: producto,
                error: null,
                message: "Producto creado exitosamente"
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    /**
     * Actualizar un producto existente
     * 
     * Endpoint: PUT /productos/:id
     * Body: { nombre?, precio?, stock?, ... }
     * 
     * @param {Object} req - Request object con id en params y datos en body
     * @param {Object} res - Response object
     * 
     * @returns {Object} Producto actualizado
     */
    async PutActualizarProducto(req, res) {
        try {
            const { id } = req.params;
            
            // Validar que el ID sea un número
            if (isNaN(Number(id))) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: "El ID debe ser un número válido"
                });
            }
            
            const producto = await this.productoService.actualizarProducto(Number(id), req.body);
            res.status(200).json({
                success: true,
                data: producto,
                error: null,
                message: "Producto actualizado exitosamente"
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    }

    /**
     * Eliminar un producto
     * 
     * Endpoint: DELETE /productos/:id
     * 
     * @param {Object} req - Request object con id en params
     * @param {Object} res - Response object
     * 
     * @returns {Object} Producto eliminado
     */
    async DeleteProducto(req, res) {
        try {
            const { id } = req.params;
            
            // Validar que el ID sea un número
            if (isNaN(Number(id))) {
                return res.status(400).json({
                    success: false,
                    data: null,
                    error: "El ID debe ser un número válido"
                });
            }
            
            const producto = await this.productoService.eliminarProducto(Number(id));
            res.status(200).json({
                success: true,
                data: producto,
                error: null,
                message: "Producto eliminado exitosamente"
            });
        } catch (error) {
            const statusCode = error.message === "Producto no encontrado" ? 404 : 500;
            res.status(statusCode).json({
                success: false,
                data: null,
                error: error.message
            });
        }
    } 
}

module.exports = ProductoController;