# 🔐 Guía Completa de Autenticación JWT

Esta guía explica cómo funciona el sistema de autenticación JWT implementado en este proyecto. Úsala como referencia para futuros desarrollos.

## 📋 Tabla de Contenidos

1. [Conceptos Básicos](#conceptos-básicos)
2. [Estructura del Sistema](#estructura-del-sistema)
3. [Endpoints Disponibles](#endpoints-disponibles)
4. [Uso en el Frontend](#uso-en-el-frontend)
5. [Buenas Prácticas](#buenas-prácticas)
6. [Ejemplos Completos](#ejemplos-completos)

---

## 🎯 Conceptos Básicos

### ¿Qué es JWT?

JWT (JSON Web Token) es un estándar para transmitir información de forma segura entre partes. En nuestro caso, lo usamos para autenticación.

### Componentes del Sistema

1. **Access Token**: Token de corta duración (30 min) para peticiones autenticadas
2. **Refresh Token**: Token de larga duración (7 días) para renovar el access token
3. **Middleware de Autenticación**: Verifica que el usuario esté autenticado
4. **Middleware de Roles**: Verifica que el usuario tenga permisos específicos

---

## 📁 Estructura del Sistema

```
src/
├── utils/
│   └── jwt.js              # Funciones para generar y verificar tokens
├── middlewares/
│   └── auth.js             # Middlewares de autenticación y autorización
├── controllers/
│   └── Usuarios/
│       └── Controller.Usuarios.js  # Controlador con métodos de autenticación
└── routes/
    └── Usuarios/
        └── Rutas.Usuarios.js        # Rutas públicas y protegidas
```

---

## 🔌 Endpoints Disponibles

### Rutas Públicas (No requieren autenticación)

#### 1. Login
```http
POST /usuarios/login
Content-Type: application/json

{
  "email": "usuario1@example.com",
  "password": "password123"
}
```

**Respuesta exitosa (200):**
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

#### 2. Refresh Token
```http
POST /usuarios/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "error": null
}
```

#### 3. Registro (Crear Usuario)
```http
POST /usuarios
Content-Type: application/json

{
  "nombre": "Nuevo Usuario",
  "email": "nuevo@example.com",
  "password": "password123",
  "rol": "user"
}
```

### Rutas Protegidas (Requieren autenticación)

**Importante:** Todas las rutas protegidas requieren el header:
```
Authorization: Bearer TOKEN
```

#### 4. Ver Perfil
```http
GET /usuarios/perfil
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Respuesta exitosa (200):**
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

#### 5. Logout
```http
POST /usuarios/logout
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

#### 6. Ver Todos los Usuarios (Solo Admin)
```http
GET /usuarios
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

#### 7. Ver Usuario por ID
```http
GET /usuarios/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

#### 8. Actualizar Usuario
```http
PUT /usuarios/1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json

{
  "nombre": "Nombre Actualizado",
  "email": "nuevoemail@example.com"
}
```

---

## 💻 Uso en el Frontend

### 1. Login y Guardar Tokens

```javascript
// Función de login
async function login(email, password) {
  try {
    const response = await fetch('http://localhost:3000/usuarios/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (result.success) {
      // Guardar tokens en localStorage
      localStorage.setItem('token', result.data.token);
      localStorage.setItem('refreshToken', result.data.refreshToken);
      
      // Guardar datos del usuario
      localStorage.setItem('usuario', JSON.stringify(result.data.usuario));
      
      return result.data;
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
}
```

### 2. Hacer Peticiones Autenticadas

```javascript
// Función genérica para peticiones autenticadas
async function fetchAutenticado(url, options = {}) {
  const token = localStorage.getItem('token');
  
  if (!token) {
    throw new Error('No hay token de autenticación');
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    ...options.headers
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers
    });

    // Si el token expiró, intentar renovarlo
    if (response.status === 401) {
      const nuevoToken = await renovarToken();
      if (nuevoToken) {
        // Reintentar la petición con el nuevo token
        headers['Authorization'] = `Bearer ${nuevoToken}`;
        return fetch(url, { ...options, headers });
      }
    }

    return response;
  } catch (error) {
    console.error('Error en petición autenticada:', error);
    throw error;
  }
}

// Ejemplo: Obtener perfil
async function obtenerPerfil() {
  const response = await fetchAutenticado('http://localhost:3000/usuarios/perfil');
  const result = await response.json();
  return result;
}
```

### 3. Renovar Token

```javascript
// Función para renovar el access token
async function renovarToken() {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      // No hay refresh token, redirigir a login
      window.location.href = '/login';
      return null;
    }

    const response = await fetch('http://localhost:3000/usuarios/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ refreshToken })
    });

    const result = await response.json();

    if (result.success) {
      // Guardar el nuevo token
      localStorage.setItem('token', result.data.token);
      return result.data.token;
    } else {
      // Refresh token inválido, redirigir a login
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      window.location.href = '/login';
      return null;
    }
  } catch (error) {
    console.error('Error al renovar token:', error);
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
    return null;
  }
}
```

### 4. Logout

```javascript
// Función de logout
async function logout() {
  try {
    const token = localStorage.getItem('token');
    
    if (token) {
      await fetchAutenticado('http://localhost:3000/usuarios/logout', {
        method: 'POST'
      });
    }
  } catch (error) {
    console.error('Error en logout:', error);
  } finally {
    // Limpiar almacenamiento local
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('usuario');
    
    // Redirigir a login
    window.location.href = '/login';
  }
}
```

---

## ✅ Buenas Prácticas

### 1. Seguridad

- ✅ **Nunca** guardar contraseñas en texto plano (usar bcrypt)
- ✅ **Nunca** exponer `JWT_SECRET` en el código
- ✅ **Siempre** usar HTTPS en producción
- ✅ **Validar** todos los inputs del usuario
- ✅ **Limitar** intentos de login fallidos

### 2. Tokens

- ✅ Access tokens cortos (15-30 min) para seguridad
- ✅ Refresh tokens largos (7-30 días) para UX
- ✅ **Nunca** incluir información sensible en el payload
- ✅ **Siempre** verificar tokens en el backend

### 3. Almacenamiento

- ✅ **Frontend**: localStorage o sessionStorage
- ✅ **Backend**: Nunca almacenar tokens en cookies sin httpOnly
- ✅ **Limpiar** tokens al hacer logout

### 4. Manejo de Errores

- ✅ Mensajes de error descriptivos pero seguros
- ✅ No exponer detalles técnicos al usuario
- ✅ Logs detallados en el servidor

---

## 📝 Ejemplos Completos

### Ejemplo 1: Flujo Completo de Autenticación

```javascript
// 1. Usuario hace login
const { token, refreshToken, usuario } = await login('usuario@example.com', 'password123');

// 2. Guardar tokens
localStorage.setItem('token', token);
localStorage.setItem('refreshToken', refreshToken);

// 3. Hacer peticiones autenticadas
const perfil = await obtenerPerfil();
console.log('Perfil:', perfil);

// 4. Cuando el token expire, se renueva automáticamente
// (ver función fetchAutenticado)

// 5. Logout
await logout();
```

### Ejemplo 2: Proteger Rutas en React

```javascript
// Componente de ruta protegida
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function RutaProtegida({ children }) {
  const [autenticado, setAutenticado] = useState(false);
  const [cargando, setCargando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function verificarAutenticacion() {
      const token = localStorage.getItem('token');
      
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetchAutenticado('/usuarios/perfil');
        const result = await response.json();
        
        if (result.success) {
          setAutenticado(true);
        } else {
          navigate('/login');
        }
      } catch (error) {
        navigate('/login');
      } finally {
        setCargando(false);
      }
    }

    verificarAutenticacion();
  }, [navigate]);

  if (cargando) {
    return <div>Cargando...</div>;
  }

  if (!autenticado) {
    return null;
  }

  return children;
}
```

### Ejemplo 3: Interceptor de Axios

```javascript
import axios from 'axios';

// Crear instancia de axios
const api = axios.create({
  baseURL: 'http://localhost:3000'
});

// Interceptor para agregar token a todas las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores 401 (token expirado)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Intentar renovar token
      const nuevoToken = await renovarToken();
      if (nuevoToken) {
        // Reintentar petición original
        error.config.headers.Authorization = `Bearer ${nuevoToken}`;
        return api.request(error.config);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## 🔧 Configuración

### Variables de Entorno

Asegúrate de tener en tu archivo `.env`:

```env
PORT=3000
JWT_SECRET=tu_clave_super_secreta_minimo_32_caracteres_aleatorios
```

### Generar JWT_SECRET Seguro

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 📚 Recursos Adicionales

- [Documentación oficial de JWT](https://jwt.io/)
- [jsonwebtoken npm](https://www.npmjs.com/package/jsonwebtoken)
- [OWASP JWT Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)

---

## 🐛 Troubleshooting

### Error: "JWT_SECRET is not defined"
- Verifica que el archivo `.env` exista y contenga `JWT_SECRET`
- Asegúrate de que `dotenv.config()` se ejecute al inicio de la aplicación

### Error: "Token inválido o expirado"
- El token ha expirado (30 minutos), usa el refresh token para obtener uno nuevo
- Verifica que el token se esté enviando correctamente en el header

### Error: "No se proporcionó token"
- Verifica que el header `Authorization` esté presente
- El formato debe ser: `Authorization: Bearer TOKEN`

---

**Última actualización:** 2024
**Versión:** 1.0.0

