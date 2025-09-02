import { Router } from 'express';
import { ArtistController } from '../controllers/artistController';
import sqlite3 from 'sqlite3';

export function createArtistRoutes(db: sqlite3.Database): Router {
    const router = Router();
    const artistController = new ArtistController(db);

    router.get('/', artistController.getAllArtists);
    router.get('/:id', artistController.getArtistById);
    router.post('/', artistController.createArtist);
    router.put('/:id', artistController.updateArtist);
    router.delete('/:id', artistController.deleteArtist);

    return router;
}
