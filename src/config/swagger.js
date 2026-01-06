/**
 * ============================================================================
 * CONFIGURACIÓN DE SWAGGER/OPENAPI
 * ============================================================================
 * 
 * Este archivo configura Swagger para documentación interactiva de la API.
 * 
 * ACCESO:
 * - Swagger UI: http://localhost:3000/api-docs
 * - JSON: http://localhost:3000/api-docs.json
 * 
 * ============================================================================
 */

const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API REST - Practica Desarrollo Backend',
            version: '1.0.0',
            description: `
                API REST completa desarrollada con Node.js y Express.
                
                ## Características
                - Autenticación JWT con access y refresh tokens
                - Control de acceso por roles (RBAC)
                - CRUD completo de Usuarios y Productos
                - Validación de datos
                - Logging de peticiones
                
                ## Autenticación
                La mayoría de endpoints requieren autenticación. 
                Obtén un token haciendo login y úsalo en el header:
                \`Authorization: Bearer TOKEN\`
            `,
            contact: {
                name: 'API Support',
                email: 'support@example.com'
            },
            license: {
                name: 'ISC',
                url: 'https://opensource.org/licenses/ISC'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor de desarrollo'
            },
            {
                url: 'https://api.example.com',
                description: 'Servidor de producción'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Token JWT obtenido del endpoint de login'
                }
            },
            schemas: {
                // Esquema de Usuario
                Usuario: {
                    type: 'object',
                    required: ['id', 'nombre', 'email', 'rol'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único del usuario',
                            example: 1
                        },
                        nombre: {
                            type: 'string',
                            description: 'Nombre del usuario',
                            example: 'Juan Pérez'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'Email del usuario',
                            example: 'juan@example.com'
                        },
                        rol: {
                            type: 'string',
                            enum: ['admin', 'user', 'moderator'],
                            description: 'Rol del usuario',
                            example: 'user'
                        }
                    }
                },
                // Esquema de Producto
                Producto: {
                    type: 'object',
                    required: ['id', 'nombre', 'precio', 'stock', 'descripcion', 'categoria'],
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'ID único del producto',
                            example: 1
                        },
                        nombre: {
                            type: 'string',
                            description: 'Nombre del producto',
                            example: 'Producto Ejemplo'
                        },
                        precio: {
                            type: 'number',
                            format: 'float',
                            description: 'Precio del producto',
                            example: 99.99,
                            minimum: 0
                        },
                        stock: {
                            type: 'integer',
                            description: 'Cantidad disponible',
                            example: 50,
                            minimum: 0
                        },
                        descripcion: {
                            type: 'string',
                            description: 'Descripción del producto',
                            example: 'Descripción detallada del producto'
                        },
                        categoria: {
                            type: 'string',
                            description: 'Categoría principal',
                            example: 'Electrónica'
                        },
                        subcategoria: {
                            type: 'string',
                            description: 'Subcategoría',
                            example: 'Smartphones'
                        },
                        marca: {
                            type: 'string',
                            description: 'Marca del producto',
                            example: 'Marca X'
                        },
                        proveedor: {
                            type: 'string',
                            description: 'Proveedor del producto',
                            example: 'Proveedor Y'
                        }
                    }
                },
                // Esquema de Error
                Error: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false
                        },
                        data: {
                            type: 'null',
                            example: null
                        },
                        error: {
                            type: 'string',
                            description: 'Mensaje de error descriptivo',
                            example: 'Error descriptivo aquí'
                        }
                    }
                },
                // Esquema de Respuesta Exitosa
                SuccessResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: true
                        },
                        data: {
                            type: 'object',
                            description: 'Datos de la respuesta'
                        },
                        error: {
                            type: 'null',
                            example: null
                        }
                    }
                },
                // Esquema de Login
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            example: 'usuario@example.com'
                        },
                        password: {
                            type: 'string',
                            format: 'password',
                            example: 'password123',
                            minLength: 6
                        }
                    }
                },
                // Esquema de Tokens
                TokensResponse: {
                    type: 'object',
                    properties: {
                        token: {
                            type: 'string',
                            description: 'Access token (expira en 30 minutos)',
                            example: 'eyJhbGciOiJIUzI1NiIs...'
                        },
                        refreshToken: {
                            type: 'string',
                            description: 'Refresh token (expira en 7 días)',
                            example: 'eyJhbGciOiJIUzI1NiIs...'
                        },
                        usuario: {
                            $ref: '#/components/schemas/Usuario'
                        }
                    }
                }
            }
        },
        tags: [
            {
                name: 'Autenticación',
                description: 'Endpoints de autenticación y autorización'
            },
            {
                name: 'Usuarios',
                description: 'Gestión de usuarios'
            },
            {
                name: 'Productos',
                description: 'Gestión de productos'
            },
            {
                name: 'General',
                description: 'Endpoints generales'
            }
        ]
    },
    apis: [
        './src/routes/**/*.js',
        './main.js'
    ]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

