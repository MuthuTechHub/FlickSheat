import { id } from "../../configuration/idClaas.js";
import { TMDB } from "../../configuration/urls.js";
import { genreMap } from "../../configuration/jenre.js";

let nowPlay = id("now-play-wraper")


export function nowPlaying(movie) {

    // console.log(movie[0].release_date.split("-")[0])


    movie.forEach(data => {

        const {id, title, original_title, poster_path, genre_ids, release_date } = data;

// console.log(id)
        let card_img = `${TMDB.IMAGE.BASE_URL}${TMDB.IMAGE.POSTER_SIZE}${poster_path}`
        let genre = genreMap[genre_ids[0]]
        let year = release_date.split("-")[0]


        nowPlay.innerHTML += `
        <div data-id=${id} class="movie-card">
            <img src="${card_img}" alt="${title}">
            <div class="top">
                <span class="genre">${genre}</span> <span class="ratting"><i class="fa-solid fa-star "> </i> ${data.vote_average}</span>
            </div>

            <div class="bottom">
                <h2>${original_title}</h2>
                <p>${year}</p>
            </div>
        </div>
    `

    });
}