/**
 * ============================================================================
 * MODELO DE PRODUCTO
 * ============================================================================
 * 
 * Este modelo define la estructura y validación de un producto.
 * 
 * PROPIEDADES:
 * - id: Identificador único del producto
 * - nombre: Nombre del producto
 * - precio: Precio del producto (debe ser > 0)
 * - stock: Cantidad disponible (debe ser >= 0)
 * - descripcion: Descripción del producto
 * - categoria: Categoría principal
 * - subcategoria: Subcategoría
 * - marca: Marca del producto
 * - proveedor: Proveedor del producto
 * 
 * MÉTODOS:
 * - validar(): Valida que todos los campos requeridos sean válidos
 * 
 * ============================================================================
 */

class Productos {
    /**
     * Constructor del modelo Producto
     * 
     * @param {number} id - Identificador único
     * @param {string} nombre - Nombre del producto
     * @param {number} precio - Precio (debe ser > 0)
     * @param {number} stock - Stock disponible (debe ser >= 0)
     * @param {string} descripcion - Descripción del producto
     * @param {string} categoria - Categoría principal
     * @param {string} subcategoria - Subcategoría
     * @param {string} marca - Marca del producto
     * @param {string} proveedor - Proveedor del producto
     */
    constructor(id, nombre, precio, stock, descripcion, categoria, subcategoria, marca, proveedor) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.descripcion = descripcion;
        this.categoria = categoria;
        this.subcategoria = subcategoria;
        this.marca = marca;
        this.proveedor = proveedor;
    }

    /**
     * Valida que todos los campos del producto sean válidos
     * 
     * @returns {boolean} true si todos los campos son válidos
     * @throws {Error} Si algún campo no es válido
     */
    validar() {
        // Validar nombre
        if (!this.nombre || this.nombre.trim() === "") {
            throw new Error("El nombre del producto es requerido");
        }
        
        // Validar precio
        if (this.precio === undefined || this.precio === null) {
            throw new Error("El precio del producto es requerido");
        }
        if (typeof this.precio !== 'number' || this.precio <= 0) {
            throw new Error("El precio debe ser un número mayor a 0");
        }
        
        // Validar stock
        if (this.stock === undefined || this.stock === null) {
            throw new Error("El stock del producto es requerido");
        }
        if (typeof this.stock !== 'number' || this.stock < 0) {
            throw new Error("El stock debe ser un número mayor o igual a 0");
        }
        
        // Validar descripción
        if (!this.descripcion || this.descripcion.trim() === "") {
            throw new Error("La descripción del producto es requerida");
        }
        
        // Validar categoría
        if (!this.categoria || this.categoria.trim() === "") {
            throw new Error("La categoría del producto es requerida");
        }
        
        // Validar subcategoría
        if (!this.subcategoria || this.subcategoria.trim() === "") {
            throw new Error("La subcategoría del producto es requerida");
        }
        
        // Validar marca
        if (!this.marca || this.marca.trim() === "") {
            throw new Error("La marca del producto es requerida");
        }
        
        // Validar proveedor
        if (!this.proveedor || this.proveedor.trim() === "") {
            throw new Error("El proveedor del producto es requerido");
        }
        
        return true;
    }
}

module.exports = Productos;