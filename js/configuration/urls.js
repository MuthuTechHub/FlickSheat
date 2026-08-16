import { API_KEY } from "./apiKey.js";

export const TMDB = {
    IMAGE: {
        BASE_URL: "https://image.tmdb.org/t/p",
        POSTER_SIZE: "/w500",
        BACKDROP_SIZE: "/original",
        CAST_SIZE: "/w342",
    },

    URLS: {
        HERO_SECTION: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=popularity.desc&page=1`,

        NOW_PLAYING: `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ta-IN&page=1`,

        // POPULAR: `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ta-IN&page=1`,

        TOP_RATED: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=ta-IN&page=1`,

        UPCOMING: `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=ta-IN&page=1`,

        GENRES: `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`,

        // SEARCH: `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ta-IN&page=1&query=`,

        DETAILS: `https://api.themoviedb.org/3/movie/{movieId}?api_key=${API_KEY}&language=en-US`,

        CAST: `https://api.themoviedb.org/3/movie/{movieId}/credits?api_key=${API_KEY}&language=en-US`,

        // TRAILER: `https://api.themoviedb.org/3/movie/{movieId}/videos?api_key=${API_KEY}`,

        // IMAGES: `https://api.themoviedb.org/3/movie/{movieId}/images?api_key=${API_KEY}`,

        // SIMILAR: `https://api.themoviedb.org/3/movie/{movieId}/similar?api_key=${API_KEY}&language=ta-IN&page=1`,
    },
};





// ===============================
// IMAGE URLS
// ===============================

// Poster
// ${IMAGE_BASE_URL}${POSTER_SIZE}${poster_path}

// Hero Banner
// ${IMAGE_BASE_URL}${BACKDROP_SIZE}${backdrop_path}

// Cast Profile
// ${IMAGE_BASE_URL}${CAST_IMAGE_SIZE}${profile_path}


//=================================================================================================

// // ===============================
// // TMDB API CONFIG
// // ===============================

// export const API_KEY = "YOUR_TMDB_API_KEY";

// export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// // Image Sizes
// export const POSTER_SIZE = "/w500";
// export const BACKDROP_SIZE = "/original";
// export const CAST_IMAGE_SIZE = "/w342";


// // ===============================
// // HOME PAGE
// // ===============================

// // Hero Banner (Original Tamil Movies)
// export const HERO_BANNER_URL =
// `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=popularity.desc&page=1`;


// // Now Playing (Tamil Language)
// export const NOW_PLAYING_URL =
// `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ta-IN&page=1`;


// // Popular Movies (Tamil Language)
// export const POPULAR_MOVIES_URL =
// `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ta-IN&page=1`;


// // Top Rated Movies
// export const TOP_RATED_URL =
// `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=ta-IN&page=1`;


// // Upcoming Movies (All Languages)
// export const UPCOMING_URL =
// `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&page=1`;


// // Browse by Genre
// export const GENRE_LIST_URL =
// `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=ta-IN`;


// // Search Movies
// export const SEARCH_MOVIE_URL =
// `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=ta-IN&page=1&query=`;



// // ===============================
// // MOVIE DETAILS PAGE
// // Replace {movieId}
// // ===============================

// // Movie Details
// export const MOVIE_DETAILS_URL =
// `https://api.themoviedb.org/3/movie/{movieId}?api_key=${API_KEY}&language=ta-IN`;


// // Top Cast
// export const MOVIE_CAST_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/credits?api_key=${API_KEY}&language=ta-IN`;


// // Trailer
// export const MOVIE_TRAILER_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/videos?api_key=${API_KEY}`;



// // Gallery Images
// export const MOVIE_IMAGES_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/images?api_key=${API_KEY}`;


// // Similar Movies
// export const SIMILAR_MOVIES_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/similar?api_key=${API_KEY}&language=ta-IN&page=1`;


// // Movie Reviews (Optional)
// export const MOVIE_REVIEWS_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/reviews?api_key=${API_KEY}&language=en-US&page=1`;


// // Movie Recommendations (Optional)
// export const RECOMMENDATION_URL =
// `https://api.themoviedb.org/3/movie/{movieId}/recommendations?api_key=${API_KEY}&language=ta-IN&page=1`;
