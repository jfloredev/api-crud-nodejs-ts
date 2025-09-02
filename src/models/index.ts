export interface Artist {
    id?: number;
    name: string;
    genre?: string;
    country?: string;
    created_at?: string;
}

export interface Song {
    id?: number;
    title: string;
    artist_id: number;
    release_year: number;
    duration?: number;
    album?: string;
    created_at?: string;
}

export interface SongWithArtist extends Song {
    artist_name?: string;
}
