# API CRUD de Música con Node.js + TypeScript + SQLite

Una API REST completa para gestionar artistas y canciones, construida con Node.js, TypeScript, Express y SQLite.

## 🚀 Características

- ✅ CRUD completo para Artistas
- ✅ CRUD completo para Canciones
- ✅ Relaciones entre artistas y canciones
- ✅ Base de datos SQLite (fácil deployment)
- ✅ TypeScript para mayor seguridad de tipos
- ✅ Arquitectura organizada (controladores, rutas, modelos)

## 📋 Endpoints disponibles

### Artistas
- `GET /api/artists` - Obtener todos los artistas
- `GET /api/artists/:id` - Obtener artista por ID
- `POST /api/artists` - Crear nuevo artista
- `PUT /api/artists/:id` - Actualizar artista
- `DELETE /api/artists/:id` - Eliminar artista

### Canciones
- `GET /api/songs` - Obtener todas las canciones
- `GET /api/songs/:id` - Obtener canción por ID
- `GET /api/songs/artist/:artistId` - Obtener canciones de un artista
- `POST /api/songs` - Crear nueva canción
- `PUT /api/songs/:id` - Actualizar canción
- `DELETE /api/songs/:id` - Eliminar canción

## 🛠️ Instalación y uso

### Prerequisitos
- Node.js (v16 o superior)
- npm

### Instalación local
1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Compilar TypeScript:
   ```bash
   npm run build
   ```
4. Iniciar en modo desarrollo:
   ```bash
   npm run dev
   ```
5. O iniciar en producción:
   ```bash
   npm start
   ```

El servidor estará disponible en `http://localhost:3000`

## 📦 Scripts disponibles

- `npm run dev` - Modo desarrollo con auto-reload
- `npm run build` - Compilar TypeScript
- `npm start` - Iniciar en modo producción

## 📁 Estructura del proyecto

```
src/
├── controllers/     # Lógica de negocio
├── database/       # Configuración de base de datos
├── models/         # Interfaces y tipos
├── routes/         # Definición de rutas
└── index.ts        # Punto de entrada
```

## 🗄️ Base de datos

Utiliza SQLite que se crea automáticamente al iniciar la aplicación. Las tablas se crean automáticamente:

- `artists` - Información de artistas
- `songs` - Información de canciones con relación a artistas

## 🌐 Deployment en AWS

Este proyecto está optimizado para deployment en AWS usando servicios como:
- AWS Lambda + API Gateway
- AWS EC2
- AWS Elastic Beanstalk

## 📝 Ejemplos de uso

### Crear un artista
```bash
POST /api/artists
{
  "name": "Taylor Swift",
  "genre": "Pop",
  "country": "Estados Unidos"
}
```

### Crear una canción
```bash
POST /api/songs
{
  "title": "Anti-Hero",
  "artist_id": 1,
  "release_year": 2022,
  "album": "Midnights"
}
```
