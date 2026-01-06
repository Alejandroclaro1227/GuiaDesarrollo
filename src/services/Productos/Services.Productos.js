/**
 * ============================================================================
 * SERVICIO DE PRODUCTOS
 * ============================================================================
 * 
 * Este servicio contiene la lógica de negocio relacionada con productos.
 * 
 * RESPONSABILIDADES:
 * - Operaciones CRUD sobre productos
 * - Validación de datos de negocio
 * - Lógica de transformación de datos
 * - Comunicación con modelos y datos
 * 
 * NOTA: En producción, aquí se conectaría a una base de datos real.
 * Actualmente usa datos en memoria (simula base de datos).
 * 
 * ============================================================================
 */

const Productos = require("../../models/Productos/Productos");
const ProductosData = require("../../Data/Productos/DataProductos");

class ProductoService {
    constructor() {
        this.Productos = ProductosData;
    }

    /**
     * Obtener todos los productos
     * 
     * @returns {Promise<Array>} Lista de todos los productos
     */
    async VerDatosProductos() {
        return new Promise((resolve) => {
            resolve(this.Productos);
        });
    }

    /**
     * Obtener un producto por su ID
     * 
     * @param {number} id - ID del producto a buscar
     * @returns {Promise<Object>} Producto encontrado
     * @throws {Error} Si el producto no existe
     */
    async verProductoID(id) {
        return new Promise((resolve, reject) => {
            if (!id || isNaN(Number(id))) {
                reject(new Error("ID de producto inválido"));
                return;
            }
            
            const producto = this.Productos.find(producto => producto.id === Number(id));
            if (!producto) {
                reject(new Error("Producto no encontrado"));
                return;
            }
            resolve(producto);
        });
    }

    /**
     * Crear un nuevo producto
     * 
     * @param {Object} producto - Datos del producto a crear
     * @param {string} producto.nombre - Nombre del producto
     * @param {number} producto.precio - Precio del producto
     * @param {number} producto.stock - Stock disponible
     * @param {string} producto.descripcion - Descripción del producto
     * @param {string} producto.categoria - Categoría del producto
     * @param {string} producto.subcategoria - Subcategoría del producto
     * @param {string} producto.marca - Marca del producto
     * @param {string} producto.proveedor - Proveedor del producto
     * 
     * @returns {Promise<Object>} Producto creado
     * @throws {Error} Si los datos son inválidos
     */
    async crearProducto(producto) {
        return new Promise((resolve, reject) => {
            try {
                // Generar ID automático si no se proporciona
                const nuevoId = producto.id || (this.Productos.length > 0 
                    ? Math.max(...this.Productos.map(p => p.id)) + 1 
                    : 1);
                
                // Crear instancia del modelo Producto
                const NuevoProducto = new Productos(
                    nuevoId,
                    producto.nombre,
                    producto.precio,
                    producto.stock,
                    producto.descripcion,
                    producto.categoria,
                    producto.subcategoria,
                    producto.marca,
                    producto.proveedor
                );
                
                // Validar el producto antes de agregarlo
                NuevoProducto.validar();
                
                // Agregar a la lista (en producción, insertar en BD)
                this.Productos.push(NuevoProducto);
                resolve(NuevoProducto);
            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * Actualizar un producto existente
     * 
     * @param {number} id - ID del producto a actualizar
     * @param {Object} datosActualizados - Campos a actualizar (parcial)
     * 
     * @returns {Promise<Object>} Producto actualizado
     * @throws {Error} Si el producto no existe
     */
    async actualizarProducto(id, datosActualizados) {
        return new Promise((resolve, reject) => {
            try {
                if (!id || isNaN(Number(id))) {
                    reject(new Error("ID de producto inválido"));
                    return;
                }
                
                const productoEncontrado = this.Productos.find(producto => producto.id === Number(id));
                if (!productoEncontrado) {
                    reject(new Error("Producto no encontrado"));
                    return;
                }
                
                // Actualizar solo los campos proporcionados (actualización parcial)
                if (datosActualizados.nombre !== undefined) {
                    productoEncontrado.nombre = datosActualizados.nombre;
                }
                if (datosActualizados.precio !== undefined) {
                    productoEncontrado.precio = datosActualizados.precio;
                }
                if (datosActualizados.stock !== undefined) {
                    productoEncontrado.stock = datosActualizados.stock;
                }
                if (datosActualizados.descripcion !== undefined) {
                    productoEncontrado.descripcion = datosActualizados.descripcion;
                }
                if (datosActualizados.imagen !== undefined) {
                    productoEncontrado.imagen = datosActualizados.imagen;
                }
                if (datosActualizados.categoria !== undefined) {
                    productoEncontrado.categoria = datosActualizados.categoria;
                }
                if (datosActualizados.subcategoria !== undefined) {
                    productoEncontrado.subcategoria = datosActualizados.subcategoria;
                }
                if (datosActualizados.marca !== undefined) {
                    productoEncontrado.marca = datosActualizados.marca;
                }
                if (datosActualizados.proveedor !== undefined) {
                    productoEncontrado.proveedor = datosActualizados.proveedor;
                }

                // Validar el producto actualizado
                const productoModel = new Productos(
                    productoEncontrado.id,
                    productoEncontrado.nombre,
                    productoEncontrado.precio,
                    productoEncontrado.stock,
                    productoEncontrado.descripcion,
                    productoEncontrado.categoria,
                    productoEncontrado.subcategoria,
                    productoEncontrado.marca,
                    productoEncontrado.proveedor
                );
                productoModel.validar();

                resolve(productoEncontrado);
            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * Eliminar un producto
     * 
     * @param {number} id - ID del producto a eliminar
     * 
     * @returns {Promise<Object>} Producto eliminado
     * @throws {Error} Si el producto no existe
     */
    async eliminarProducto(id) {
        return new Promise((resolve, reject) => {
            if (!id || isNaN(Number(id))) {
                reject(new Error("ID de producto inválido"));
                return;
            }
            
            const indice = this.Productos.findIndex(p => p.id === Number(id));
            
            if (indice === -1) {
                reject(new Error("Producto no encontrado"));
                return;
            }
            
            // Eliminar producto (en producción, eliminar de BD)
            const productoEliminado = this.Productos.splice(indice, 1)[0];
            resolve(productoEliminado);
        });
    }
}

module.exports = ProductoService;