import { TMDB } from "../configuration/urls.js";
import { request } from "../services/tmdb.js";
import { id, Class } from "../configuration/idClaas.js";

import { renderHero } from "../ui/home/renderHero.js";
import { nowPlaying } from "../ui/home/nowPlaying.js";
import { top } from "../ui/home/toprated.js"
import { upComing } from "../ui/home/upcoming.js";

export async function initHome(){
  // -----------hero ---------------------
  const hero = await request(TMDB.URLS.HERO_SECTION);
  renderHero(hero.results);
  
  const heroCnt = id('hero-cnt')

  // -----------event handler for routing next page
  heroCnt.addEventListener('click', e => {
    const button = e.target.closest(".hero-movie-card .btn-book")

    // if user click not button stop the function for did't move next page
    if (!button) return;
    const movie_id = button.dataset.id;
    window.location.href = `../../movie.html?id=${movie_id}`
  })
  // console.log(heroCnt)


  // ================Now_playing =====================
  const nowPlay_data = await request(TMDB.URLS.NOW_PLAYING)
  nowPlaying(nowPlay_data.results);
  let nowPlay = id("now-play-wraper")
  // -----------event handler for routing next page
  nowPlay.addEventListener('click', e => {
    const card = e.target.closest('.movie-card')
    if (!card) return;
    const movie_id = card.dataset.id
    console.log(card)
    console.log(movie_id)
    window.location.href = `../../movie.html?id=${movie_id}`

  })

  // ====================top-rated =========================
  const topRatedMovie = await request(TMDB.URLS.TOP_RATED);
  top(topRatedMovie.results)
  let topRate = id("top-rated-wraper")
  // -----------event handler for routing next page
  topRate.addEventListener('click', e=> {
    const card = e.target.closest('.movie-card')
    if(!card) return;
    const movie_id=card.dataset.id;
    window.location.href=`../../movie.html?id=${movie_id}`
    // console.log(card)
    // console.log(movie_id)
  })



  // ----------- up-coming ---------------------
  const upcoming = await request(TMDB.URLS.UPCOMING)
  upComing(upcoming.results)
  let coming = id("up-coming");

  coming.addEventListener('click', e=>{
    const card=e.target.closest('.movie-card');
    const id=card.dataset.id;
    window.location.href=`../../movie.html?id=${id}`
    // console.log(id)
    // console.log(card)
  })

}



