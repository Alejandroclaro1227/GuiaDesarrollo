# ⚡ Instalación Rápida

Guía rápida para poner en marcha el proyecto.

## 🚀 Pasos Rápidos

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

```bash
# Copiar archivo de ejemplo (si no existe)
cp .env.example .env

# Editar .env y agregar:
PORT=3000
JWT_SECRET=tu_clave_secreta_aqui
```

**Generar JWT_SECRET seguro:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Iniciar Servidor

```bash
npm run dev
```

### 4. Verificar que Funciona

Abre en el navegador:
- **API**: http://localhost:3000/
- **Swagger**: http://localhost:3000/api-docs

## ✅ Verificación Rápida

### Probar Login

```bash
curl -X POST http://localhost:3000/usuarios/login \
  -H "Content-Type: application/json" \
  -d '{"email": "usuario1@example.com", "password": "password123"}'
```

### Ver Productos

```bash
curl http://localhost:3000/productos
```

## 📖 Próximos Pasos

1. **Explorar Swagger**: http://localhost:3000/api-docs
2. **Leer README.md**: Documentación completa
3. **Ver CONFIGURACIONES.md**: Herramientas disponibles

## 🐛 Problemas Comunes

### Error: Cannot find module

```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: JWT_SECRET is not defined

Verifica que el archivo `.env` exista y contenga `JWT_SECRET`.

### Puerto ya en uso

Cambia el puerto en `.env`:
```env
PORT=3001
```

---

**¡Listo para desarrollar!** 🎉

