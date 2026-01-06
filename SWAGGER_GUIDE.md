# 📖 Guía de Swagger/OpenAPI

Guía completa para usar y configurar Swagger en este proyecto.

## 🚀 Acceso a Swagger

Una vez que el servidor esté corriendo:

- **Swagger UI (Interfaz Visual)**: http://localhost:3000/api-docs
- **Swagger JSON (Especificación)**: http://localhost:3000/api-docs.json

## 📋 Características

- ✅ Documentación interactiva de todos los endpoints
- ✅ Pruebas de endpoints directamente desde el navegador
- ✅ Autenticación JWT integrada (botón "Authorize")
- ✅ Esquemas de datos documentados
- ✅ Ejemplos de requests y responses
- ✅ Validación de datos

## 🔐 Cómo Usar la Autenticación en Swagger

1. **Hacer Login**:
   - Ve al endpoint `POST /usuarios/login`
   - Haz clic en "Try it out"
   - Completa el body con email y password
   - Ejecuta y copia el `token` de la respuesta

2. **Autorizar en Swagger**:
   - Haz clic en el botón **"Authorize"** (arriba a la derecha)
   - Pega el token en el campo
   - Haz clic en "Authorize"
   - Ahora puedes probar endpoints protegidos

3. **Probar Endpoints Protegidos**:
   - Los endpoints protegidos ahora funcionarán
   - El token se mantiene en la sesión

## 📝 Agregar Documentación a Nuevos Endpoints

Para documentar un nuevo endpoint, agrega comentarios JSDoc antes de la ruta:

```javascript
/**
 * @swagger
 * /ruta/ejemplo:
 *   get:
 *     summary: Descripción breve
 *     tags: [NombreTag]
 *     security:
 *       - bearerAuth: []  # Si requiere autenticación
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del recurso
 *     responses:
 *       200:
 *         description: Respuesta exitosa
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *       400:
 *         description: Error de validación
 */
router.get("/ejemplo/:id", handler);
```

## 🎨 Personalización

La configuración de Swagger está en `src/config/swagger.js`. Puedes personalizar:

- Información de la API
- Servidores
- Esquemas de datos
- Tags
- Seguridad

## 📚 Recursos

- [Swagger JSDoc](https://github.com/Surnet/swagger-jsdoc)
- [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express)
- [OpenAPI Specification](https://swagger.io/specification/)

---

**Última actualización:** 2024

