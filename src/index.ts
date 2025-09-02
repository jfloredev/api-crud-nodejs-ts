import express from 'express';
import Database from './database/database';
import { createArtistRoutes } from './routes/artistRoutes';
import { createSongRoutes } from './routes/songRoutes';

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Inicializar la base de datos
const database = new Database();
const db = database.getDatabase();

// Rutas principales
app.get('/', (req, res) => {
  res.json({ 
    message: '¡API de Música con Express y TypeScript!',
    endpoints: {
      artists: '/api/artists',
      songs: '/api/songs',
      status: '/api/status'
    }
  });
});

app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'API funcionando correctamente',
    database: 'SQLite conectada'
  });
});

// Configurar rutas de la API
app.use('/api/artists', createArtistRoutes(db));
app.use('/api/songs', createSongRoutes(db));

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint no encontrado',
    message: 'Verifica la URL e intenta nuevamente'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Endpoints disponibles:`);
  console.log(`  GET  /api/artists       - Obtener todos los artistas`);
  console.log(`  POST /api/artists       - Crear nuevo artista`);
  console.log(`  GET  /api/artists/:id   - Obtener artista por ID`);
  console.log(`  PUT  /api/artists/:id   - Actualizar artista`);
  console.log(`  DELETE /api/artists/:id - Eliminar artista`);
  console.log(`  GET  /api/songs         - Obtener todas las canciones`);
  console.log(`  POST /api/songs         - Crear nueva canción`);
  console.log(`  GET  /api/songs/:id     - Obtener canción por ID`);
  console.log(`  PUT  /api/songs/:id     - Actualizar canción`);
  console.log(`  DELETE /api/songs/:id   - Eliminar canción`);
});

// Cerrar la base de datos al terminar la aplicación
process.on('SIGINT', () => {
  console.log('\nCerrando la aplicación...');
  database.close();
  process.exit(0);
});
