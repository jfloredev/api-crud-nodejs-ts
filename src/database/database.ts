import sqlite3 from 'sqlite3';
import { promisify } from 'util';

class Database {
    private db: sqlite3.Database;

    constructor() {
        this.db = new sqlite3.Database('./music.db', (err) => {
            if (err) {
                console.error('Error al conectar con la base de datos:', err.message);
            } else {
                console.log('Conectado a la base de datos SQLite');
                this.initializeTables();
            }
        });
    }

    private initializeTables(): void {
        // Tabla de artistas
        const createArtistsTable = `
            CREATE TABLE IF NOT EXISTS artists (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                genre TEXT,
                country TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `;

        // Tabla de canciones
        const createSongsTable = `
            CREATE TABLE IF NOT EXISTS songs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                artist_id INTEGER NOT NULL,
                release_year INTEGER NOT NULL,
                duration INTEGER,
                album TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (artist_id) REFERENCES artists (id)
            )
        `;

        this.db.run(createArtistsTable, (err) => {
            if (err) {
                console.error('Error creando tabla artists:', err.message);
            } else {
                console.log('Tabla artists creada/verificada');
            }
        });

        this.db.run(createSongsTable, (err) => {
            if (err) {
                console.error('Error creando tabla songs:', err.message);
            } else {
                console.log('Tabla songs creada/verificada');
            }
        });
    }

    public getDatabase(): sqlite3.Database {
        return this.db;
    }

    public close(): void {
        this.db.close((err) => {
            if (err) {
                console.error('Error cerrando la base de datos:', err.message);
            } else {
                console.log('Base de datos cerrada');
            }
        });
    }
}

export default Database;
