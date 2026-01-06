# 🏗 Arquitectura del Proyecto

Documentación completa de la arquitectura, diseño y estructura del proyecto.

## 📐 Arquitectura en Capas

El proyecto sigue una arquitectura en capas (Layered Architecture) que separa claramente las responsabilidades:

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                   │
│  (Routes - Definición de endpoints HTTP)               │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  APPLICATION LAYER                       │
│  (Controllers - Manejo de requests/responses)          │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                   BUSINESS LAYER                        │
│  (Services - Lógica de negocio)                         │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                    DOMAIN LAYER                         │
│  (Models - Estructura de datos y validación)            │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                    DATA LAYER                           │
│  (Data - Almacenamiento, simula base de datos)          │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura de Carpetas

```
PracticaDesarrolloBack/
├── src/
│   ├── config/              # Configuración
│   │   └── env.js           # Variables de entorno
│   │
│   ├── constants/           # Constantes del proyecto
│   │
│   ├── controllers/         # Controladores (Application Layer)
│   │   ├── Productos/
│   │   │   └── Controller.Productos.js
│   │   └── Usuarios/
│   │       └── Controller.Usuarios.js
│   │
│   ├── Data/                # Datos (Data Layer)
│   │   ├── Productos/
│   │   │   └── DataProductos.js
│   │   └── Usuarios/
│   │       └── DataUsuarios.js
│   │
│   ├── middlewares/         # Middlewares personalizados
│   │   ├── auth.js          # Autenticación y autorización
│   │   ├── Logger.js        # Logging de peticiones
│   │   └── Validaciones.js  # Validación de datos
│   │
│   ├── models/              # Modelos (Domain Layer)
│   │   ├── Productos/
│   │   │   └── Productos.js
│   │   └── Usuarios/
│   │       └── UsauriosData.js
│   │
│   ├── routes/              # Rutas (Presentation Layer)
│   │   ├── Productos/
│   │   │   └── Rutas.Productos.js
│   │   └── Usuarios/
│   │       └── Rutas.Usuarios.js
│   │
│   ├── services/            # Servicios (Business Layer)
│   │   ├── Productos/
│   │   │   └── Services.Productos.js
│   │   └── Usuarios/
│   │       └── Services.Usuarios.js
│   │
│   ├── utils/               # Utilidades
│   │   └── jwt.js           # Funciones JWT
│   │
│   └── validators/           # Validadores adicionales
│
├── main.js                  # Punto de entrada
├── package.json             # Dependencias
└── .env                     # Variables de entorno (no commitear)
```

---

## 🔄 Flujo de una Petición

### Ejemplo: Crear un Producto

```
1. Cliente hace petición HTTP
   POST http://localhost:3000/productos
   Headers: Authorization: Bearer TOKEN
   Body: { nombre, precio, stock, ... }
   ↓
2. Express recibe en main.js
   ↓
3. Middleware global: Logger
   Registra la petición
   ↓
4. Router: Rutas.Productos.js
   Identifica la ruta POST /productos
   ↓
5. Middleware de ruta: authMiddleware
   Verifica el token JWT
   ↓
6. Middleware de ruta: requireRole('admin')
   Verifica que el usuario sea admin
   ↓
7. Middleware de ruta: ValidacionesProductos
   Valida los datos del body
   ↓
8. Controller: Controller.Productos.js
   PostCrearProducto(req, res)
   ↓
9. Service: Services.Productos.js
   crearProducto(producto)
   ↓
10. Model: Productos.js
    new Productos(...)
    producto.validar()
    ↓
11. Data: DataProductos.js
    Agregar producto a la lista
    ↓
12. Respuesta JSON al cliente
    { success: true, data: producto, error: null }
```

---

## 🎯 Responsabilidades de Cada Capa

### 1. Routes (Presentation Layer)

**Responsabilidades:**
- Definir endpoints HTTP
- Aplicar middlewares apropiados
- Enrutar peticiones a controladores

**No debe:**
- Contener lógica de negocio
- Acceder directamente a datos
- Validar datos (usa middlewares)

**Ejemplo:**
```javascript
router.post("/", 
    authMiddleware, 
    requireRole('admin'), 
    ValidacionesProductos,
    (req, res) => productoController.PostCrearProducto(req, res)
);
```

---

### 2. Controllers (Application Layer)

**Responsabilidades:**
- Manejar requests y responses HTTP
- Validar formato de datos
- Llamar a servicios
- Formatear respuestas consistentes
- Manejar errores HTTP

**No debe:**
- Contener lógica de negocio compleja
- Acceder directamente a datos
- Validar reglas de negocio

**Ejemplo:**
```javascript
async PostCrearProducto(req, res) {
    try {
        const producto = await this.productoService.crearProducto(req.body);
        res.status(201).json({
            success: true,
            data: producto,
            error: null
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            data: null,
            error: error.message
        });
    }
}
```

---

### 3. Services (Business Layer)

**Responsabilidades:**
- Lógica de negocio
- Transformación de datos
- Validación de reglas de negocio
- Comunicación con modelos y datos

**No debe:**
- Manejar HTTP directamente
- Formatear respuestas HTTP
- Conocer detalles de la base de datos

**Ejemplo:**
```javascript
async crearProducto(producto) {
    return new Promise((resolve, reject) => {
        try {
            const nuevoId = producto.id || this.generarNuevoId();
            const NuevoProducto = new Productos(...);
            NuevoProducto.validar();
            this.Productos.push(NuevoProducto);
            resolve(NuevoProducto);
        } catch (error) {
            reject(error);
        }
    });
}
```

---

### 4. Models (Domain Layer)

**Responsabilidades:**
- Definir estructura de datos
- Validar datos del modelo
- Reglas de dominio

**No debe:**
- Acceder a base de datos
- Manejar HTTP
- Contener lógica de negocio compleja

**Ejemplo:**
```javascript
class Productos {
    constructor(id, nombre, precio, ...) {
        this.id = id;
        this.nombre = nombre;
        // ...
    }
    
    validar() {
        if (!this.nombre || this.nombre.trim() === "") {
            throw new Error("El nombre es requerido");
        }
        // ...
    }
}
```

---

### 5. Data (Data Layer)

**Responsabilidades:**
- Almacenamiento de datos
- Simular base de datos (actualmente)
- En producción: conexión a BD real

**No debe:**
- Contener lógica de negocio
- Validar datos (usa modelos)

---

## 🔐 Middlewares

### Middlewares Globales

Aplicados a todas las rutas:

1. **express.json()** - Parser de JSON
2. **express.urlencoded()** - Parser de formularios
3. **cors()** - CORS
4. **Logger** - Logging de peticiones

### Middlewares de Ruta

Aplicados a rutas específicas:

1. **authMiddleware** - Verifica autenticación
2. **requireRole()** - Verifica roles
3. **ValidacionesUsuarios** - Valida datos de usuario
4. **ValidacionesProductos** - Valida datos de producto

---

## 🎨 Principios de Diseño Aplicados

### 1. Separación de Responsabilidades (SRP)

Cada capa tiene una responsabilidad única y bien definida.

### 2. Inversión de Dependencias (DIP)

Las capas superiores dependen de abstracciones, no de implementaciones concretas.

### 3. Single Responsibility Principle

Cada clase/función tiene una sola razón para cambiar.

### 4. DRY (Don't Repeat Yourself)

Código reutilizable en middlewares y utilidades.

### 5. KISS (Keep It Simple, Stupid)

Arquitectura simple y fácil de entender.

---

## 🔄 Patrones de Diseño

### 1. MVC (Model-View-Controller)

- **Model**: Models y Data
- **View**: Respuestas JSON
- **Controller**: Controllers

### 2. Repository Pattern (Preparado)

Los Services actúan como repositorios, facilitando el cambio a BD real.

### 3. Middleware Pattern

Express usa el patrón de middlewares para procesar peticiones.

---

## 📊 Diagrama de Dependencias

```
main.js
  ├── Routes
  │     ├── Middlewares (auth, validaciones)
  │     └── Controllers
  │           └── Services
  │                 ├── Models
  │                 └── Data
  └── Utils (jwt)
```

---

## 🚀 Escalabilidad

### Preparado para Crecimiento

1. **Base de Datos**: Fácil migrar de Data a BD real
2. **Caché**: Agregar Redis en Services
3. **Validaciones**: Migrar a express-validator o Joi
4. **Tests**: Estructura permite tests unitarios por capa
5. **Microservicios**: Cada módulo puede ser un servicio

---

## 🔒 Seguridad

### Implementado

- ✅ Autenticación JWT
- ✅ Control de acceso por roles
- ✅ Validación de inputs
- ✅ Variables de entorno para secretos

### Mejoras Futuras

- [ ] Rate limiting
- [ ] Hash de contraseñas
- [ ] Validación más estricta
- [ ] Sanitización de inputs
- [ ] HTTPS obligatorio

---

## 📝 Convenciones de Código

### Nombres de Archivos

- Controllers: `Controller.Nombre.js`
- Services: `Services.Nombre.js`
- Routes: `Rutas.Nombre.js`
- Models: `Nombre.js` o `NombreData.js`

### Nombres de Funciones

- Controllers: `GetNombre`, `PostCrearNombre`, `PutActualizarNombre`, `DeleteNombre`
- Services: `VerDatosNombre`, `crearNombre`, `actualizarNombre`, `eliminarNombre`

### Formato de Respuestas

Siempre:
```json
{
  "success": boolean,
  "data": any,
  "error": string | null
}
```

---

## 🧪 Testing (Preparado)

La arquitectura facilita testing:

- **Unit Tests**: Services y Models
- **Integration Tests**: Controllers
- **E2E Tests**: Routes completas

---

## 📚 Referencias

- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

**Última actualización:** 2024

