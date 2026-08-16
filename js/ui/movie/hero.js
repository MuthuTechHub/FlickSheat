import { id, Class } from "../../configuration/idClaas.js"
import { TMDB } from "../../configuration/urls.js"
import { genreMap } from "../../configuration/jenre.js";


let heroSection = id("hero-section")

export function renderMovieHero(hero) {

    const {runtime, title, id, backdrop_path, genre_ids, release_date, vote_average, overview, genres } = hero;
    // ---------runtim--------
    const h = Math.floor(runtime / 60),
        HH = h < 10 ? '0' + h : h,
        m = runtime % 60,
        MM = m < 10 ? '0' + m : m;
    // --------------------------

    let herobg = `${TMDB.IMAGE.BASE_URL}${TMDB.IMAGE.BACKDROP_SIZE}${backdrop_path}`;
    let year = release_date.split("-")[0];
    // console.log(hero);
    heroSection.innerHTML += `        
        <!-- Movie Background -->
        <div class="poster-div">
            <img src="${herobg}" alt="${title}" >
        </div>

        <!-- Movie Details Content Div Container -->
        <div class="text">

            <!-- Title and Quick Stats -->
            <h1 class="movie-title">${title}</h1>

            <div class="movie-meta-info">
                <span class="star">
                    <i class="fa-solid fa-star "></i> 
                    ${vote_average} 
                </span>
                <span class="duration">
                    <i class="fa-regular fa-clock"> </i> 
                    ${HH}h : ${MM}m 
                </span>
                <span class="release-year">${year}</span>
                <span class="restriction">UA13+</span>
            </div>

            <!-- Genre Tags -->
            <div class="genre-tags">
                ${hero.genres.map(genre => `<span class="genre">${genre.name}</span> `).join('')}

            </div>
        </div>`

        ;

}