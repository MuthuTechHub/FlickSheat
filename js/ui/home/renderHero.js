import { id, Class } from "../../configuration/idClaas.js"
import { TMDB } from "../../configuration/urls.js"
import { genreMap } from "../../configuration/jenre.js";


let heroCnt = id("hero-cnt")

export function renderHero(hero) {

  hero.forEach(movie => {
    // console.log(genreMap[movie.genre_ids])
    // console.log(movie);

    const {title, id, backdrop_path, genre_ids, vote_average,overview}=movie;
        // console.log(movie)
    let herobg = `${TMDB.IMAGE.BASE_URL}${TMDB.IMAGE.BACKDROP_SIZE}${backdrop_path}`;

    if (!backdrop_path) return;

      heroCnt.innerHTML += `
  <div class="hero-movie-card"  style="background-Image:url(${herobg};">
    <div class="card-content">
      <span class="trending-tag">#1 TRENDING THIS WEEK</span>
      <h1 class="movie-title">${title}</h1>
      <!--<p class="movie-desc">${overview}</p>-->
      
      <div class="movie-meta"> <span class="star"><i class="fa-solid fa-star "></i> ${vote_average} </span> 
      <span class="duration"><i class="fa-regular fa-clock"> </i> 2h 17m </span>
        <div class="genre_tags"> ${genre_ids.slice(0,2).map(ids => `<span class="genre">${genreMap[ids]}</span>`).join('') } </div> </div>
      
      <div class="buttons">
        <button data-id="${id}" class="btn-book" > <i class="fa-solid fa-ticket"></i> Book Now</button>
        <button class="btn-trailer">Trailer</button>
      </div>
    </div>
  </div>`
    
  });

}

