import { TMDB } from "./urls.js";
import { request } from "../services/tmdb.js";

export const genreMap = {};

export async function featchGenres() {
    const genre = await request(TMDB.URLS.GENRES);
    genre.genres.forEach(genre => {
        genreMap[genre.id] = genre.name;
    });
}

