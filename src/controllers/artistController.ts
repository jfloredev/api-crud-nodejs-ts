import { Request, Response } from 'express';
import sqlite3 from 'sqlite3';
import { Artist } from '../models';

export class ArtistController {
    constructor(private db: sqlite3.Database) {}

    // GET /api/artists - Obtener todos los artistas
    public getAllArtists = (req: Request, res: Response): void => {
        const query = 'SELECT * FROM artists ORDER BY name';
        
        this.db.all(query, (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ artists: rows });
        });
    };

    // GET /api/artists/:id - Obtener un artista por ID
    public getArtistById = (req: Request, res: Response): void => {
        const { id } = req.params;
        const query = 'SELECT * FROM artists WHERE id = ?';
        
        this.db.get(query, [id], (err, row) => {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (!row) {
                res.status(404).json({ error: 'Artista no encontrado' });
                return;
            }
            res.json({ artist: row });
        });
    };

    // POST /api/artists - Crear un nuevo artista
    public createArtist = (req: Request, res: Response): void => {
        const { name, genre, country }: Artist = req.body;
        
        if (!name) {
            res.status(400).json({ error: 'El nombre del artista es requerido' });
            return;
        }

        const query = 'INSERT INTO artists (name, genre, country) VALUES (?, ?, ?)';
        
        this.db.run(query, [name, genre, country], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.status(201).json({ 
                message: 'Artista creado exitosamente',
                artist: { id: this.lastID, name, genre, country }
            });
        });
    };

    // PUT /api/artists/:id - Actualizar un artista
    public updateArtist = (req: Request, res: Response): void => {
        const { id } = req.params;
        const { name, genre, country }: Artist = req.body;
        
        if (!name) {
            res.status(400).json({ error: 'El nombre del artista es requerido' });
            return;
        }

        const query = 'UPDATE artists SET name = ?, genre = ?, country = ? WHERE id = ?';
        
        this.db.run(query, [name, genre, country, id], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                res.status(404).json({ error: 'Artista no encontrado' });
                return;
            }
            res.json({ 
                message: 'Artista actualizado exitosamente',
                artist: { id, name, genre, country }
            });
        });
    };

    // DELETE /api/artists/:id - Eliminar un artista
    public deleteArtist = (req: Request, res: Response): void => {
        const { id } = req.params;
        
        const query = 'DELETE FROM artists WHERE id = ?';
        
        this.db.run(query, [id], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            if (this.changes === 0) {
                res.status(404).json({ error: 'Artista no encontrado' });
                return;
            }
            res.json({ message: 'Artista eliminado exitosamente' });
        });
    };
}
