# 📚 Documentación Completa de la API

Documentación detallada de todos los endpoints disponibles en la API.

## 🔗 Base URL

```
http://localhost:3000
```

## 📋 Formato de Respuestas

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

## 🔐 Autenticación

La mayoría de endpoints requieren autenticación mediante JWT. Incluye el token en el header:

```
Authorization: Bearer TOKEN_AQUI
```

---

## 👥 Endpoints de Usuarios

### 1. Login (Público)

Autenticar usuario y obtener tokens.

**Endpoint:** `POST /usuarios/login`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "usuario1@example.com",
  "password": "password123"
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
    "usuario": {
      "id": 1,
      "email": "usuario1@example.com",
      "nombre": "Usuario 1",
      "rol": "admin"
    }
  },
  "error": null
}
```

**Errores:**
- `400`: Email o contraseña faltantes
- `401`: Credenciales incorrectas

---

### 2. Refresh Token (Público)

Renovar access token usando refresh token.

**Endpoint:** `POST /usuarios/refresh`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "error": null
}
```

**Errores:**
- `400`: Refresh token faltante
- `401`: Refresh token inválido o expirado

---

### 3. Registro (Público)

Crear nuevo usuario.

**Endpoint:** `POST /usuarios`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "nombre": "Nuevo Usuario",
  "email": "nuevo@example.com",
  "password": "password123",
  "rol": "user"
}
```

**Respuesta Exitosa (201):**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "nombre": "Nuevo Usuario",
    "email": "nuevo@example.com",
    "password": "password123",
    "rol": "user"
  },
  "error": null
}
```

**Errores:**
- `400`: Datos inválidos o faltantes

---

### 4. Ver Perfil (Protegido)

Obtener datos del usuario autenticado.

**Endpoint:** `GET /usuarios/perfil`

**Headers:**
```
Authorization: Bearer TOKEN
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "usuario1@example.com",
    "nombre": "Usuario 1",
    "rol": "admin"
  },
  "error": null
}
```

**Errores:**
- `401`: Token inválido o expirado
- `403`: Token no proporcionado

---

### 5. Logout (Protegido)

Cerrar sesión.

**Endpoint:** `POST /usuarios/logout`

**Headers:**
```
Authorization: Bearer TOKEN
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "message": "Sesión cerrada exitosamente"
  },
  "error": null
}
```

---

### 6. Ver Todos los Usuarios (Solo Admin)

Obtener lista de todos los usuarios.

**Endpoint:** `GET /usuarios`

**Headers:**
```
Authorization: Bearer TOKEN
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Usuario 1",
      "email": "usuario1@example.com",
      "password": "password123",
      "rol": "admin"
    },
    {
      "id": 2,
      "nombre": "Usuario 2",
      "email": "usuario2@example.com",
      "password": "password456",
      "rol": "user"
    }
  ],
  "error": null,
  "cantidad": 2
}
```

**Errores:**
- `401`: No autenticado
- `403`: No tienes permisos (solo admin)

---

### 7. Ver Usuario por ID (Protegido)

Obtener un usuario específico por su ID.

**Endpoint:** `GET /usuarios/:id`

**Headers:**
```
Authorization: Bearer TOKEN
```

**Parámetros:**
- `id` (path): ID del usuario

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Usuario 1",
    "email": "usuario1@example.com",
    "password": "password123",
    "rol": "admin"
  },
  "error": null
}
```

**Errores:**
- `400`: ID inválido
- `401`: No autenticado
- `404`: Usuario no encontrado

---

### 8. Actualizar Usuario (Protegido)

Actualizar datos de un usuario.

**Endpoint:** `PUT /usuarios/:id`

**Headers:**
```
Authorization: Bearer TOKEN
Content-Type: application/json
```

**Parámetros:**
- `id` (path): ID del usuario

**Body (parcial):**
```json
{
  "nombre": "Nombre Actualizado",
  "email": "nuevoemail@example.com"
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Nombre Actualizado",
    "email": "nuevoemail@example.com",
    "password": "password123",
    "rol": "admin"
  },
  "error": null
}
```

**Errores:**
- `400`: Datos inválidos
- `401`: No autenticado
- `403`: Solo puedes actualizar tu propio perfil (a menos que seas admin)
- `404`: Usuario no encontrado

---

## 📦 Endpoints de Productos

### 1. Ver Todos los Productos (Público)

Obtener lista de todos los productos.

**Endpoint:** `GET /productos`

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nombre": "Producto 1",
      "precio": 100,
      "stock": 50,
      "descripcion": "Descripción del producto",
      "categoria": "Electrónica",
      "subcategoria": "Smartphones",
      "marca": "Marca X",
      "proveedor": "Proveedor Y"
    }
  ],
  "error": null,
  "cantidad": 1
}
```

---

### 2. Ver Producto por ID (Público)

Obtener un producto específico por su ID.

**Endpoint:** `GET /productos/:id`

**Parámetros:**
- `id` (path): ID del producto

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Producto 1",
    "precio": 100,
    "stock": 50,
    "descripcion": "Descripción del producto",
    "categoria": "Electrónica",
    "subcategoria": "Smartphones",
    "marca": "Marca X",
    "proveedor": "Proveedor Y"
  },
  "error": null
}
```

**Errores:**
- `400`: ID inválido
- `404`: Producto no encontrado

---

### 3. Crear Producto (Solo Admin)

Crear un nuevo producto.

**Endpoint:** `POST /productos`

**Headers:**
```
Authorization: Bearer TOKEN
Content-Type: application/json
```

**Body:**
```json
{
  "nombre": "Nuevo Producto",
  "precio": 150,
  "stock": 30,
  "descripcion": "Descripción del nuevo producto",
  "categoria": "Electrónica",
  "subcategoria": "Tablets",
  "marca": "Marca Z",
  "proveedor": "Proveedor W"
}
```

**Respuesta Exitosa (201):**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "nombre": "Nuevo Producto",
    "precio": 150,
    "stock": 30,
    "descripcion": "Descripción del nuevo producto",
    "categoria": "Electrónica",
    "subcategoria": "Tablets",
    "marca": "Marca Z",
    "proveedor": "Proveedor W"
  },
  "error": null,
  "message": "Producto creado exitosamente"
}
```

**Errores:**
- `400`: Datos inválidos o faltantes
- `401`: No autenticado
- `403`: No tienes permisos (solo admin)

---

### 4. Actualizar Producto (Solo Admin)

Actualizar un producto existente.

**Endpoint:** `PUT /productos/:id`

**Headers:**
```
Authorization: Bearer TOKEN
Content-Type: application/json
```

**Parámetros:**
- `id` (path): ID del producto

**Body (parcial):**
```json
{
  "precio": 200,
  "stock": 25
}
```

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Producto 1",
    "precio": 200,
    "stock": 25,
    "descripcion": "Descripción del producto",
    "categoria": "Electrónica",
    "subcategoria": "Smartphones",
    "marca": "Marca X",
    "proveedor": "Proveedor Y"
  },
  "error": null,
  "message": "Producto actualizado exitosamente"
}
```

**Errores:**
- `400`: ID o datos inválidos
- `401`: No autenticado
- `403`: No tienes permisos (solo admin)
- `404`: Producto no encontrado

---

### 5. Eliminar Producto (Solo Admin)

Eliminar un producto.

**Endpoint:** `DELETE /productos/:id`

**Headers:**
```
Authorization: Bearer TOKEN
```

**Parámetros:**
- `id` (path): ID del producto

**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Producto 1",
    "precio": 100,
    "stock": 50,
    "descripcion": "Descripción del producto",
    "categoria": "Electrónica",
    "subcategoria": "Smartphones",
    "marca": "Marca X",
    "proveedor": "Proveedor Y"
  },
  "error": null,
  "message": "Producto eliminado exitosamente"
}
```

**Errores:**
- `400`: ID inválido
- `401`: No autenticado
- `403`: No tienes permisos (solo admin)
- `404`: Producto no encontrado

---

## 📊 Códigos de Estado HTTP

- `200 OK`: Petición exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Datos inválidos o faltantes
- `401 Unauthorized`: No autenticado o token inválido
- `403 Forbidden`: No tienes permisos
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error del servidor

---

## 🔄 Flujo de Autenticación Completo

1. **Login**: `POST /usuarios/login` → Obtener tokens
2. **Usar Token**: Incluir en header `Authorization: Bearer TOKEN`
3. **Token Expira**: Usar `POST /usuarios/refresh` con refresh token
4. **Logout**: `POST /usuarios/logout` → Cerrar sesión

---

**Última actualización:** 2024

