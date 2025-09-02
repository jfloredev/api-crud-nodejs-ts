import { Router } from 'express';
import { SongController } from '../controllers/songController';
import sqlite3 from 'sqlite3';

export function createSongRoutes(db: sqlite3.Database): Router {
    const router = Router();
    const songController = new SongController(db);

    router.get('/', songController.getAllSongs);
    router.get('/artist/:artistId', songController.getSongsByArtist);
    router.get('/:id', songController.getSongById);
    router.post('/', songController.createSong);
    router.put('/:id', songController.updateSong);
    router.delete('/:id', songController.deleteSong);

    return router;
}
