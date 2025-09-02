import { Request, Response } from 'express';
import sqlite3 from 'sqlite3';
import { Song } from '../models';

export class SongController {
    constructor(private db: sqlite3.Database) {}

    // GET /api/songs - Obtener todas las canciones con información del artista
    public getAllSongs = (req: Request, res: Response): void => {
        const query = `
            SELECT s.*, a.name as artist_name 
            FROM songs s 
            JOIN artists a ON s.artist_id = a.id 
            ORDER BY s.release_year DESC, s.title
        `;
        
        this.db.all(query, (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ songs: rows });
        });
    };

    // GET /api/songs/:id - Obtener una canción por ID
    public getSongById = (req: Request, res: Response): void => {
        const { id } = req.params;
        const query = `
            SELECT s.*, a.name as artist_name 
            FROM songs s 
            JOIN artists a ON s.artist_id = a.id 
            WHERE s.id = ?
        `;
        
        this.db.get(query, [id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (!row) {
                res.status(404).json({ error: 'Canción no encontrada' });
                return;
            }
            res.json({ song: row });
        });
    };

    // GET /api/songs/artist/:artistId - Obtener canciones por artista
    public getSongsByArtist = (req: Request, res: Response): void => {
        const { artistId } = req.params;
        const query = `
            SELECT s.*, a.name as artist_name 
            FROM songs s 
            JOIN artists a ON s.artist_id = a.id 
            WHERE s.artist_id = ?
            ORDER BY s.release_year DESC, s.title
        `;
        
        this.db.all(query, [artistId], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ songs: rows });
        });
    };

    // POST /api/songs - Crear una nueva canción
    public createSong = (req: Request, res: Response): void => {
        const { title, artist_id, release_year, duration, album }: Song = req.body;
        
        if (!title || !artist_id || !release_year) {
            res.status(400).json({ 
                error: 'Título, ID del artista y año de lanzamiento son requeridos' 
            });
            return;
        }

        // Primero verificar que el artista existe
        this.db.get('SELECT id FROM artists WHERE id = ?', [artist_id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (!row) {
                res.status(400).json({ error: 'El artista especificado no existe' });
                return;
            }

            // Crear la canción
            const query = 'INSERT INTO songs (title, artist_id, release_year, duration, album) VALUES (?, ?, ?, ?, ?)';
            
            this.db.run(query, [title, artist_id, release_year, duration, album], function(err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.status(201).json({ 
                    message: 'Canción creada exitosamente',
                    song: { id: this.lastID, title, artist_id, release_year, duration, album }
                });
            });
        });
    };

    // PUT /api/songs/:id - Actualizar una canción
    public updateSong = (req: Request, res: Response): void => {
        const { id } = req.params;
        const { title, artist_id, release_year, duration, album }: Song = req.body;
        
        if (!title || !artist_id || !release_year) {
            res.status(400).json({ 
                error: 'Título, ID del artista y año de lanzamiento son requeridos' 
            });
            return;
        }

        // Verificar que el artista existe
        this.db.get('SELECT id FROM artists WHERE id = ?', [artist_id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (!row) {
                res.status(400).json({ error: 'El artista especificado no existe' });
                return;
            }

            // Actualizar la canción
            const query = 'UPDATE songs SET title = ?, artist_id = ?, release_year = ?, duration = ?, album = ? WHERE id = ?';
            
            this.db.run(query, [title, artist_id, release_year, duration, album, id], function(err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                if (this.changes === 0) {
                    res.status(404).json({ error: 'Canción no encontrada' });
                    return;
                }
                res.json({ 
                    message: 'Canción actualizada exitosamente',
                    song: { id, title, artist_id, release_year, duration, album }
                });
            });
        });
    };

    // DELETE /api/songs/:id - Eliminar una canción
    public deleteSong = (req: Request, res: Response): void => {
        const { id } = req.params;
        
        const query = 'DELETE FROM songs WHERE id = ?';
        
        this.db.run(query, [id], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                res.status(404).json({ error: 'Canción no encontrada' });
                return;
            }
            res.json({ message: 'Canción eliminada exitosamente' });
        });
    };
}
