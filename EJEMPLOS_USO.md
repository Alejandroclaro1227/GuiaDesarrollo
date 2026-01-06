# 🚀 Ejemplos de Uso - Autenticación JWT

Este archivo contiene ejemplos prácticos para probar la autenticación JWT usando diferentes herramientas.

## 📋 Prerequisitos

1. Servidor corriendo en `http://localhost:3000`
2. Archivo `.env` configurado con `JWT_SECRET`
3. Usuarios de prueba en `DataUsuarios.js`

---

## 🔧 Ejemplos con cURL

### 1. Login

```bash
curl -X POST http://localhost:3000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario1@example.com",
    "password": "password123"
  }'
```

**Respuesta esperada:**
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

**Guardar el token:**
```bash
# En Linux/Mac
export TOKEN="eyJhbGciOiJIUzI1NiIs..."

# En Windows PowerShell
$env:TOKEN="eyJhbGciOiJIUzI1NiIs..."
```

### 2. Ver Perfil (Ruta Protegida)

```bash
curl -X GET http://localhost:3000/usuarios/perfil \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Refresh Token

```bash
curl -X POST http://localhost:3000/usuarios/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }'
```

### 4. Ver Todos los Usuarios (Solo Admin)

```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Actualizar Usuario

```bash
curl -X PUT http://localhost:3000/usuarios/1 \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Nombre Actualizado",
    "email": "nuevoemail@example.com"
  }'
```

### 6. Logout

```bash
curl -X POST http://localhost:3000/usuarios/logout \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📮 Ejemplos con Postman

### Configuración Inicial

1. Crear una nueva colección llamada "Autenticación JWT"
2. Crear una variable de entorno `base_url` = `http://localhost:3000`
3. Crear una variable de entorno `token` (se llenará automáticamente)

### 1. Login

**Request:**
- Method: `POST`
- URL: `{{base_url}}/usuarios/login`
- Headers:
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "usuario1@example.com",
  "password": "password123"
}
```

**Tests (Script Post-Request):**
```javascript
if (pm.response.code === 200) {
    const jsonData = pm.response.json();
    if (jsonData.success && jsonData.data.token) {
        // Guardar token en variable de entorno
        pm.environment.set("token", jsonData.data.token);
        pm.environment.set("refreshToken", jsonData.data.refreshToken);
        console.log("Token guardado exitosamente");
    }
}
```

### 2. Ver Perfil

**Request:**
- Method: `GET`
- URL: `{{base_url}}/usuarios/perfil`
- Headers:
  - `Authorization: Bearer {{token}}`

### 3. Refresh Token

**Request:**
- Method: `POST`
- URL: `{{base_url}}/usuarios/refresh`
- Headers:
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "refreshToken": "{{refreshToken}}"
}
```

**Tests:**
```javascript
if (pm.response.code === 200) {
    const jsonData = pm.response.json();
    if (jsonData.success && jsonData.data.token) {
        pm.environment.set("token", jsonData.data.token);
    }
}
```

---

## 💻 Ejemplos con JavaScript (Fetch API)

### Configuración Base

```javascript
const API_URL = 'http://localhost:3000';
let token = null;
let refreshToken = null;

// Función helper para peticiones
async function request(url, options = {}) {
    const response = await fetch(`${API_URL}${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers
        }
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error en la petición');
    }
    
    return response.json();
}
```

### 1. Login

```javascript
async function login(email, password) {
    const result = await request('/usuarios/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    
    if (result.success) {
        token = result.data.token;
        refreshToken = result.data.refreshToken;
        console.log('Login exitoso:', result.data.usuario);
        return result.data;
    }
}

// Uso
login('usuario1@example.com', 'password123')
    .then(data => console.log('Usuario autenticado:', data))
    .catch(error => console.error('Error:', error));
```

### 2. Ver Perfil

```javascript
async function obtenerPerfil() {
    const result = await request('/usuarios/perfil');
    console.log('Perfil:', result.data);
    return result.data;
}

obtenerPerfil()
    .then(perfil => console.log('Mi perfil:', perfil))
    .catch(error => console.error('Error:', error));
```

### 3. Renovar Token

```javascript
async function renovarToken() {
    const result = await request('/usuarios/refresh', {
        method: 'POST',
        body: JSON.stringify({ refreshToken })
    });
    
    if (result.success) {
        token = result.data.token;
        console.log('Token renovado exitosamente');
        return token;
    }
}
```

### 4. Logout

```javascript
async function logout() {
    try {
        await request('/usuarios/logout', {
            method: 'POST'
        });
    } finally {
        token = null;
        refreshToken = null;
        console.log('Sesión cerrada');
    }
}
```

---

## 🧪 Script de Prueba Completo

Crea un archivo `test-auth.js` en la raíz del proyecto:

```javascript
/**
 * Script de prueba para autenticación JWT
 * Ejecutar con: node test-auth.js
 */

require('./src/config/env');
const API_URL = 'http://localhost:3000';

let token = null;
let refreshToken = null;

async function test() {
    console.log('🧪 Iniciando pruebas de autenticación...\n');

    try {
        // 1. Login
        console.log('1️⃣ Probando Login...');
        const loginResponse = await fetch(`${API_URL}/usuarios/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'usuario1@example.com',
                password: 'password123'
            })
        });
        const loginData = await loginResponse.json();
        
        if (loginData.success) {
            token = loginData.data.token;
            refreshToken = loginData.data.refreshToken;
            console.log('✅ Login exitoso');
            console.log('   Usuario:', loginData.data.usuario.nombre);
            console.log('   Rol:', loginData.data.usuario.rol);
        } else {
            throw new Error(loginData.error);
        }

        // 2. Ver Perfil
        console.log('\n2️⃣ Probando Ver Perfil...');
        const perfilResponse = await fetch(`${API_URL}/usuarios/perfil`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const perfilData = await perfilResponse.json();
        
        if (perfilData.success) {
            console.log('✅ Perfil obtenido:', perfilData.data);
        } else {
            throw new Error(perfilData.error);
        }

        // 3. Refresh Token
        console.log('\n3️⃣ Probando Refresh Token...');
        const refreshResponse = await fetch(`${API_URL}/usuarios/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken })
        });
        const refreshData = await refreshResponse.json();
        
        if (refreshData.success) {
            token = refreshData.data.token;
            console.log('✅ Token renovado exitosamente');
        } else {
            throw new Error(refreshData.error);
        }

        // 4. Ver Usuarios (Solo Admin)
        console.log('\n4️⃣ Probando Ver Todos los Usuarios (Admin)...');
        const usuariosResponse = await fetch(`${API_URL}/usuarios`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const usuariosData = await usuariosResponse.json();
        
        if (usuariosData.success) {
            console.log('✅ Usuarios obtenidos:', usuariosData.data.length, 'usuarios');
        } else {
            console.log('⚠️', usuariosData.error);
        }

        // 5. Logout
        console.log('\n5️⃣ Probando Logout...');
        const logoutResponse = await fetch(`${API_URL}/usuarios/logout`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const logoutData = await logoutResponse.json();
        
        if (logoutData.success) {
            console.log('✅ Logout exitoso');
        }

        console.log('\n✨ Todas las pruebas completadas exitosamente!');

    } catch (error) {
        console.error('\n❌ Error en las pruebas:', error.message);
        process.exit(1);
    }
}

// Ejecutar pruebas
test();
```

**Ejecutar:**
```bash
node test-auth.js
```

---

## 🔍 Verificar Token Manualmente

Puedes decodificar un token JWT en [jwt.io](https://jwt.io) para ver su contenido:

1. Copia el token generado
2. Pégalo en jwt.io
3. Verás el payload decodificado (sin verificar la firma)

**Ejemplo de payload:**
```json
{
  "id": 1,
  "email": "usuario1@example.com",
  "nombre": "Usuario 1",
  "rol": "admin",
  "iat": 167584645,
  "exp": 167586445
}
```

---

## 📝 Notas Importantes

1. **Tokens expiran**: El access token expira en 30 minutos
2. **Refresh token**: Úsalo para obtener un nuevo access token sin hacer login
3. **Seguridad**: Nunca compartas tus tokens públicamente
4. **Headers**: Siempre incluye `Authorization: Bearer TOKEN` en rutas protegidas

---

**Última actualización:** 2024

