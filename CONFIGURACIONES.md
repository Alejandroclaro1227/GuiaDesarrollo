# ⚙️ Guía de Configuraciones

Guía completa de todas las configuraciones y herramientas disponibles en el proyecto.

## 📦 Instalación de Dependencias

```bash
npm install
```

Esto instalará todas las dependencias incluyendo:
- **Swagger**: Documentación interactiva
- **ESLint**: Linter de código
- **Prettier**: Formateador de código

## 🛠 Scripts Disponibles

### Desarrollo

```bash
# Iniciar servidor en modo desarrollo (con recarga automática)
npm run dev

# Iniciar servidor con watch mejorado
npm run dev:watch
```

### Producción

```bash
# Iniciar servidor en producción
npm start
```

### Linting y Formateo

```bash
# Verificar errores de código
npm run lint

# Corregir errores automáticamente
npm run lint:fix

# Formatear código con Prettier
npm run format

# Verificar formato sin cambiar archivos
npm run format:check
```

### Documentación

```bash
# Ver información de Swagger
npm run docs
```

## 📖 Swagger/OpenAPI

### Acceso

- **UI**: http://localhost:3000/api-docs
- **JSON**: http://localhost:3000/api-docs.json

### Configuración

Archivo: `src/config/swagger.js`

Puedes personalizar:
- Información de la API
- Servidores
- Esquemas de datos
- Tags

## 🔍 ESLint

### Configuración

Archivo: `.eslintrc.js`

### Reglas Principales

- Indentación: 4 espacios
- Comillas: simples
- Punto y coma: siempre
- Sin variables no usadas (warning)
- Igualdad estricta (===)

### Uso

```bash
# Ver errores
npm run lint

# Corregir automáticamente
npm run lint:fix
```

## 💅 Prettier

### Configuración

Archivo: `.prettierrc`

### Opciones

- Semi: true
- Comillas: simples
- Ancho de línea: 100 caracteres
- Tabs: 4 espacios

### Uso

```bash
# Formatear todos los archivos
npm run format

# Verificar formato
npm run format:check
```

## 🔐 Variables de Entorno

### Archivo `.env`

```env
PORT=3000
JWT_SECRET=tu_clave_secreta_aqui
NODE_ENV=development
```

### Generar JWT_SECRET

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 📁 Estructura de Archivos de Configuración

```
PracticaDesarrolloBack/
├── .eslintrc.js          # Configuración ESLint
├── .prettierrc           # Configuración Prettier
├── .prettierignore       # Archivos a ignorar por Prettier
├── .gitignore            # Archivos a ignorar por Git
├── .env.example          # Ejemplo de variables de entorno
├── package.json          # Dependencias y scripts
└── src/
    └── config/
        ├── env.js        # Carga de variables de entorno
        └── swagger.js    # Configuración Swagger
```

## 🔧 Configuraciones Recomendadas para VS Code

Crea un archivo `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": [
    "javascript"
  ],
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## 🚀 Flujo de Trabajo Recomendado

1. **Desarrollo**:
   ```bash
   npm run dev
   ```

2. **Antes de commit**:
   ```bash
   npm run lint:fix
   npm run format
   ```

3. **Verificar**:
   ```bash
   npm run lint
   npm run format:check
   ```

## 📝 Extensiones VS Code Recomendadas

- **ESLint**: dbaeumer.vscode-eslint
- **Prettier**: esbenp.prettier-vscode
- **REST Client**: humao.rest-client (para probar APIs)

## 🐛 Troubleshooting

### ESLint no funciona

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Prettier no formatea

Verifica que la extensión esté instalada y que `.prettierrc` exista.

### Swagger no carga

Verifica que las dependencias estén instaladas:
```bash
npm install swagger-jsdoc swagger-ui-express
```

---

**Última actualización:** 2024

