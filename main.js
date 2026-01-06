/**
 * ============================================================================
 * MAIN.JS - Punto de Entrada de la Aplicación
 * ============================================================================
 * 
 * Este archivo configura y arranca el servidor Express.
 * 
 * RESPONSABILIDADES:
 * - Configurar Express y middlewares globales
 * - Registrar rutas
 * - Manejar errores globales
 * - Iniciar el servidor
 * 
 * ============================================================================
 */

const express = require("express");
const cors = require("cors");
const env = require("./src/config/env");
const productoRoutes = require("./src/routes/Productos/Rutas.Productos");
const usuarioRoutes = require("./src/routes/Usuarios/Rutas.Usuarios");
const Logger = require("./src/middlewares/Logger");

// Swagger opcional (solo si está instalado)
let swaggerUi, swaggerSpec;
try {
    swaggerUi = require("swagger-ui-express");
    swaggerSpec = require("./src/config/swagger");
} catch (error) {
    console.warn("⚠️  Swagger no está instalado. Ejecuta: npm install");
    swaggerUi = null;
    swaggerSpec = null;
}

// Crear aplicación Express
const app = express();

// Obtener puerto desde variables de entorno o usar default
const PORT = env.PORT || 3000;

// ============================================================================
// MIDDLEWARES GLOBALES
// ============================================================================

// Parser de JSON - Permite leer el body de las peticiones en formato JSON
app.use(express.json());

// Parser de URL encoded - Permite leer datos de formularios
app.use(express.urlencoded({ extended: true }));

// CORS - Permite peticiones desde otros orígenes (frontend)
// En producción, configurar con opciones específicas:
// app.use(cors({ origin: 'https://tudominio.com' }))
app.use(cors());

// Logger - Registra todas las peticiones HTTP
app.use(Logger);

// ============================================================================
// RUTAS
// ============================================================================

// Ruta raíz - Información de la API
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "API funcionando correctamente",
        date: new Date().toISOString(),
        version: "1.0.0",
        endpoints: {
            usuarios: "/usuarios",
            productos: "/productos",
            documentacion: "Ver README.md para más información"
        }
    });
});

// ============================================================================
// SWAGGER/OPENAPI DOCUMENTATION (Opcional)
// ============================================================================

if (swaggerUi && swaggerSpec) {
    // Swagger UI - Documentación interactiva
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
        customCss: '.swagger-ui .topbar { display: none }',
        customSiteTitle: "API Documentation",
        swaggerOptions: {
            persistAuthorization: true, // Mantener token en sesión
            displayRequestDuration: true
        }
    }));

    // Swagger JSON - Especificación OpenAPI en formato JSON
    app.get("/api-docs.json", (req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.send(swaggerSpec);
    });
} else {
    // Ruta informativa si Swagger no está instalado
    app.get("/api-docs", (req, res) => {
        res.json({
            success: false,
            message: "Swagger no está instalado. Ejecuta: npm install",
            error: "Para instalar Swagger, ejecuta: npm install swagger-jsdoc swagger-ui-express"
        });
    });
}

// Rutas de la API
app.use("/usuarios", usuarioRoutes);
app.use("/productos", productoRoutes);

// ============================================================================
// MANEJO DE ERRORES
// ============================================================================

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        data: null,
        error: `Ruta no encontrada: ${req.method} ${req.path}`
    });
});

// Middleware global de manejo de errores
// Captura cualquier error no manejado en las rutas
app.use((err, req, res, next) => {
    console.error("Error no manejado:", err);
    
    res.status(err.status || 500).json({
        success: false,
        data: null,
        error: process.env.NODE_ENV === 'production' 
            ? "Error interno del servidor" 
            : err.message
    });
});

// ============================================================================
// INICIO DEL SERVIDOR
// ============================================================================

// Iniciar servidor
app.listen(PORT, () => {
    console.log("=".repeat(50));
    console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
    console.log(`📍 URL: http://localhost:${PORT}/`);
    if (swaggerUi && swaggerSpec) {
        console.log(`📖 Swagger UI: http://localhost:${PORT}/api-docs`);
        console.log(`📄 Swagger JSON: http://localhost:${PORT}/api-docs.json`);
    } else {
        console.log(`⚠️  Swagger no disponible. Instala con: npm install`);
    }
    console.log(`📚 Documentación: Ver README.md`);
    console.log("=".repeat(50));
});

// Manejo de errores al iniciar el servidor
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
