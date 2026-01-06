# 🚀 API REST - Backend Express

API REST completa desarrollada con Node.js y Express, implementando arquitectura en capas, autenticación JWT, y buenas prácticas de desarrollo.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Endpoints](#-endpoints)
- [Autenticación](#-autenticación)
- [Arquitectura](#-arquitectura)
- [Documentación](#-documentación)
- [Desarrollo](#-desarrollo)

---

## ✨ Características

- ✅ **Arquitectura en Capas**: Separación clara de responsabilidades (Routes → Controllers → Services → Models)
- ✅ **Autenticación JWT**: Sistema completo de autenticación con access y refresh tokens
- ✅ **Control de Acceso (RBAC)**: Middlewares para validar roles y permisos
- ✅ **Validación de Datos**: Middlewares para validar inputs antes de procesarlos
- ✅ **Logging**: Sistema de logs con información detallada de peticiones
- ✅ **Manejo de Errores**: Respuestas consistentes y manejo centralizado de errores
- ✅ **CORS**: Configurado para permitir peticiones desde frontend
- ✅ **Swagger/OpenAPI**: Documentación interactiva de la API
- ✅ **ESLint & Prettier**: Linting y formateo de código
- ✅ **Documentación Completa**: Guías y ejemplos para todos los aspectos del proyecto

---

## 🛠 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express 5.x** - Framework web para Node.js
- **jsonwebtoken** - Implementación de JWT
- **bcrypt** - Hash de contraseñas (preparado para uso)
- **dotenv** - Gestión de variables de entorno
- **cors** - Middleware para CORS
- **swagger-jsdoc** - Generación de documentación Swagger
- **swagger-ui-express** - Interfaz UI de Swagger
- **eslint** - Linter de código
- **prettier** - Formateador de código
- **nodemon** - Desarrollo con recarga automática

---

## 📁 Estructura del Proyecto

```
PracticaDesarrolloBack/
├── src/
│   ├── config/
│   │   └── env.js                 # Configuración de variables de entorno
│   ├── constants/                  # Constantes del proyecto
│   ├── controllers/                # Controladores (lógica de negocio)
│   │   ├── Productos/
│   │   └── Usuarios/
│   ├── Data/                       # Datos estáticos (simula BD)
│   │   ├── Productos/
│   │   └── Usuarios/
│   ├── middlewares/                # Middlewares personalizados
│   │   ├── auth.js                 # Autenticación y autorización
│   │   ├── Logger.js               # Logging de peticiones
│   │   └── Validaciones.js         # Validación de datos
│   ├── models/                     # Modelos de datos
│   │   ├── Productos/
│   │   └── Usuarios/
│   ├── routes/                     # Definición de rutas
│   │   ├── Productos/
│   │   └── Usuarios/
│   ├── services/                   # Lógica de negocio
│   │   ├── Productos/
│   │   └── Usuarios/
│   ├── utils/                      # Utilidades
│   │   └── jwt.js                  # Funciones JWT
│   └── validators/                 # Validadores adicionales
├── .env                            # Variables de entorno (no commitear)
├── .env.example                    # Ejemplo de variables de entorno
├── .gitignore                      # Archivos a ignorar en Git
├── main.js                         # Punto de entrada de la aplicación
├── package.json                    # Dependencias y scripts
├── README.md                       # Este archivo
├── AUTENTICACION_JWT.md            # Guía completa de JWT
├── EJEMPLOS_USO.md                 # Ejemplos prácticos
├── RESUMEN_IMPLEMENTACION.md       # Resumen de implementación
└── ARQUITECTURA.md                 # Documentación de arquitectura
```

---

## 🚀 Instalación

### Prerequisitos

- Node.js (v14 o superior)
- npm o yarn

### Pasos

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus valores
```

4. **Iniciar el servidor**
```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

El servidor estará disponible en `http://localhost:3000`

---

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Puerto del servidor
PORT=3000

# Clave secreta para JWT (generar una clave segura)
JWT_SECRET=tu_clave_super_secreta_minimo_32_caracteres_aleatorios
```

### Generar JWT_SECRET Seguro

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 📖 Uso

### Iniciar Servidor

```bash
npm run dev
```

### Verificar que Funciona

```bash
curl http://localhost:3000/
```

Respuesta esperada:
```json
{
  "success": true,
  "message": "API funcionando correctamente",
  "date": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "Ususarios": "/usuarios",
  "Productos": "/productos"
}
```

---

## 🔌 Endpoints

### Usuarios

#### Públicos
- `POST /usuarios/login` - Iniciar sesión
- `POST /usuarios/refresh` - Renovar token
- `POST /usuarios` - Crear usuario (registro)

#### Protegidos (requieren `Authorization: Bearer TOKEN`)
- `GET /usuarios/perfil` - Ver perfil propio
- `POST /usuarios/logout` - Cerrar sesión
- `GET /usuarios` - Ver todos (solo admin)
- `GET /usuarios/:id` - Ver usuario por ID
- `GET /usuarios/rol/:rol` - Ver por rol (solo admin)
- `PUT /usuarios/:id` - Actualizar usuario

### Productos

#### Públicos
- `GET /productos` - Ver todos los productos
- `GET /productos/:id` - Ver producto por ID

#### Protegidos (requieren autenticación)
- `POST /productos` - Crear producto
- `PUT /productos/:id` - Actualizar producto
- `DELETE /productos/:id` - Eliminar producto

Ver documentación completa en [EJEMPLOS_USO.md](./EJEMPLOS_USO.md)

---

## 🔐 Autenticación

### Flujo de Autenticación

1. **Login**: `POST /usuarios/login` con `email` y `password`
2. **Recibir tokens**: Access token (30 min) y Refresh token (7 días)
3. **Usar token**: Incluir en header: `Authorization: Bearer TOKEN`
4. **Renovar token**: `POST /usuarios/refresh` con refresh token

### Ejemplo de Uso

```javascript
// 1. Login
const response = await fetch('http://localhost:3000/usuarios/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'usuario1@example.com',
    password: 'password123'
  })
});

const { data } = await response.json();
const token = data.token;

// 2. Usar token en peticiones
const perfil = await fetch('http://localhost:3000/usuarios/perfil', {
  headers: { 'Authorization': `Bearer ${token}` }
});
```

Ver guía completa en [AUTENTICACION_JWT.md](./AUTENTICACION_JWT.md)

---

## 🏗 Arquitectura

### Capas de la Aplicación

```
┌─────────────────────────────────────┐
│         ROUTES (Rutas)               │  ← Define endpoints
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      MIDDLEWARES                     │  ← Validación, Auth, Logging
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      CONTROLLERS (Controladores)     │  ← Maneja requests/responses
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      SERVICES (Servicios)            │  ← Lógica de negocio
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      MODELS (Modelos)               │  ← Estructura de datos
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      DATA (Datos)                    │  ← Almacenamiento
└──────────────────────────────────────┘
```

### Flujo de una Petición

```
1. Cliente hace petición HTTP
   ↓
2. Express recibe en main.js
   ↓
3. Middleware global (Logger, CORS)
   ↓
4. Router específico (Rutas.Usuarios.js)
   ↓
5. Middlewares de ruta (authMiddleware, validaciones)
   ↓
6. Controller (Controller.Usuarios.js)
   ↓
7. Service (Services.Usuarios.js)
   ↓
8. Model/Data (acceso a datos)
   ↓
9. Respuesta JSON al cliente
```

Ver documentación completa en [ARQUITECTURA.md](./ARQUITECTURA.md)

---

## 📚 Documentación

- **[AUTENTICACION_JWT.md](./AUTENTICACION_JWT.md)** - Guía completa de autenticación JWT
- **[EJEMPLOS_USO.md](./EJEMPLOS_USO.md)** - Ejemplos prácticos con cURL, Postman, JavaScript
- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Documentación completa de endpoints
- **[SWAGGER_GUIDE.md](./SWAGGER_GUIDE.md)** - Guía de uso de Swagger
- **[CONFIGURACIONES.md](./CONFIGURACIONES.md)** - Guía de configuraciones y herramientas
- **[RESUMEN_IMPLEMENTACION.md](./RESUMEN_IMPLEMENTACION.md)** - Resumen de lo implementado
- **[ARQUITECTURA.md](./ARQUITECTURA.md)** - Documentación de arquitectura y diseño

---

## 🛠 Scripts Disponibles

```bash
# Desarrollo (con recarga automática)
npm run dev

# Desarrollo con watch mejorado
npm run dev:watch

# Producción
npm start

# Linting
npm run lint          # Verificar errores
npm run lint:fix      # Corregir errores automáticamente

# Formateo
npm run format        # Formatear código
npm run format:check  # Verificar formato

# Documentación
npm run docs          # Info de Swagger
```

## 📖 Swagger/OpenAPI

Documentación interactiva de la API disponible en:

- **Swagger UI**: http://localhost:3000/api-docs
- **Swagger JSON**: http://localhost:3000/api-docs.json

Ver [SWAGGER_GUIDE.md](./SWAGGER_GUIDE.md) para más información.

---

## 🧪 Testing

### Probar Autenticación

```bash
# 1. Login
curl -X POST http://localhost:3000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{"email": "usuario1@example.com", "password": "password123"}'

# 2. Guardar token y usar
export TOKEN="token_aqui"
curl -X GET http://localhost:3000/usuarios/perfil \
  -H "Authorization: Bearer $TOKEN"
```

Ver más ejemplos en [EJEMPLOS_USO.md](./EJEMPLOS_USO.md)

---

## 📝 Formato de Respuestas

Todas las respuestas siguen el formato:

```json
{
  "success": true,
  "data": { ... },
  "error": null
}
```

O en caso de error:

```json
{
  "success": false,
  "data": null,
  "error": "Mensaje de error descriptivo"
}
```

---

## 🔒 Seguridad

### Implementado
- ✅ Autenticación JWT
- ✅ Validación de inputs
- ✅ Control de acceso por roles
- ✅ Variables de entorno para secretos
- ✅ CORS configurado

### Recomendaciones para Producción
- [ ] Implementar rate limiting
- [ ] Hash de contraseñas con bcrypt
- [ ] Validación de email único
- [ ] Blacklist de tokens para logout
- [ ] HTTPS obligatorio
- [ ] Logs de seguridad
- [ ] Validación de inputs más estricta

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de uso educativo y personal.

---

## 👨‍💻 Autor

Desarrollado como proyecto de práctica y aprendizaje.

---

## 🎯 Próximos Pasos

- [ ] Implementar base de datos (MongoDB/PostgreSQL)
- [ ] Agregar tests unitarios e integración
- [ ] Implementar paginación
- [ ] Agregar búsqueda y filtros
- [ ] Implementar subida de archivos
- [ ] Agregar documentación Swagger/OpenAPI
- [ ] Implementar Docker
- [ ] CI/CD pipeline

---

**Versión:** 1.0.0  
**Última actualización:** 2024

