/**
 * ============================================================================
 * RUTAS DE USUARIOS
 * ============================================================================
 * 
 * Este archivo define todas las rutas relacionadas con usuarios y autenticación.
 * 
 * RUTAS PÚBLICAS (sin autenticación):
 * - POST /usuarios/login - Iniciar sesión
 * - POST /usuarios/refresh - Renovar token
 * - POST /usuarios - Crear nuevo usuario (registro)
 * 
 * RUTAS PROTEGIDAS (requieren autenticación):
 * - GET /usuarios/perfil - Ver perfil del usuario autenticado
 * - POST /usuarios/logout - Cerrar sesión
 * - GET /usuarios - Ver todos los usuarios (solo admin)
 * - GET /usuarios/:id - Ver usuario por ID
 * - GET /usuarios/rol/:rol - Ver usuarios por rol (solo admin)
 * - PUT /usuarios/:id - Actualizar usuario
 * 
 * MIDDLEWARES:
 * - authMiddleware: Verifica que el usuario esté autenticado
 * - requireRole: Verifica que el usuario tenga un rol específico
 * - ValidacionesUsuarios: Valida datos de entrada
 * 
 * ============================================================================
 */

const { Router } = require("express");
const UsuarioController = require("../../controllers/Usuarios/Controller.Usuarios");
const { ValidacionesUsuarios, ValidacionRol } = require("../../middlewares/Validaciones");
const { authMiddleware, requireRole } = require("../../middlewares/auth");

const router = Router();
const usuarioController = new UsuarioController();

/**
 * ========================================================================
 * RUTAS PÚBLICAS (No requieren autenticación)
 * ========================================================================
 */

/**
 * @swagger
 * /usuarios/login:
 *   post:
 *     summary: Iniciar sesión y obtener tokens
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/TokensResponse'
 *                 error:
 *                   type: null
 *       400:
 *         description: Datos faltantes o inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Credenciales incorrectas
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/login", (req, res) => usuarioController.Login(req, res));

/**
 * @swagger
 * /usuarios/refresh:
 *   post:
 *     summary: Renovar access token usando refresh token
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - refreshToken
 *             properties:
 *               refreshToken:
 *                 type: string
 *                 example: eyJhbGciOiJIUzI1NiIs...
 *     responses:
 *       200:
 *         description: Token renovado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIs...
 *       401:
 *         description: Refresh token inválido o expirado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/refresh", (req, res) => usuarioController.RefreshToken(req, res));

// Registro - Crear nuevo usuario (público)
// POST /usuarios
// Body: { nombre, email, password, rol }
router.post("/", ValidacionesUsuarios, ValidacionRol, (req, res) => 
    usuarioController.CrearUsuario(req, res)
);

/**
 * ========================================================================
 * RUTAS PROTEGIDAS (Requieren autenticación)
 * ========================================================================
 */

/**
 * @swagger
 * /usuarios/perfil:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Usuario'
 *                 error:
 *                   type: null
 *       401:
 *         description: No autenticado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/perfil", authMiddleware, (req, res) => 
    usuarioController.GetPerfil(req, res)
);

// Logout - Cerrar sesión
// POST /usuarios/logout
// Headers: Authorization: Bearer TOKEN
router.post("/logout", authMiddleware, (req, res) => 
    usuarioController.Logout(req, res)
);

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Obtener todos los usuarios (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Usuario'
 *                 error:
 *                   type: null
 *                 cantidad:
 *                   type: integer
 *       401:
 *         description: No autenticado
 *       403:
 *         description: No tienes permisos (solo admin)
 */
router.get("/", 
    authMiddleware, 
    requireRole('admin'), 
    (req, res) => usuarioController.VerUsuarios(req, res)
);

// Ver usuario por ID
// GET /usuarios/:id
// Headers: Authorization: Bearer TOKEN
// Nota: Usuario puede ver su propio perfil, admin puede ver cualquiera
router.get("/:id", authMiddleware, (req, res) => 
    usuarioController.VerUsuarioID(req, res)
);

// Ver usuarios por rol (solo admin)
// GET /usuarios/rol/:rol
// Headers: Authorization: Bearer TOKEN
router.get("/rol/:rol", 
    authMiddleware, 
    requireRole('admin'), 
    (req, res) => usuarioController.VerUsuariosByRol(req, res)
);

// Actualizar usuario
// PUT /usuarios/:id
// Headers: Authorization: Bearer TOKEN
// Body: { nombre?, email?, password? }
// Nota: Usuario solo puede actualizar su propio perfil, admin puede actualizar cualquiera
router.put("/:id", 
    authMiddleware, 
    ValidacionesUsuarios, 
    (req, res) => usuarioController.ActualizarUsuario(req, res)
);

module.exports = router;

