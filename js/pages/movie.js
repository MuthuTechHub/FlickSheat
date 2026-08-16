import { TMDB } from "../configuration/urls.js";
import { request } from "../services/tmdb.js";
import { id , Class } from "../configuration/idClaas.js";

import { renderMovieHero } from "../ui/movie/hero.js";
import { castDetile } from "../ui/movie/cast.js";
import { movieInfo } from "../ui/movie/info.js";




export async function movie() {
    // ----------selcted movi ID-----------
    const search = new URLSearchParams(window.location.search);
    const selct_id = search.get('id')

    let url = TMDB.URLS.DETAILS.replace("{movieId}", selct_id)
    const selectedmovie= await request(url)
    renderMovieHero(selectedmovie)

    const detilsUrl=TMDB.URLS.CAST.replace("{movieId}", selct_id)
    const detiles = await request(detilsUrl)
    castDetile(detiles.cast)

    movieInfo(selectedmovie)
    // console.log(selectedmovie)

    const book_btn = id("M-book-btn");

    book_btn.addEventListener('click', e=>{
        const btn=e.currentTarget.closest('#M-book-btn');
        window.location.href=`../../theater.html?id=${selct_id}`
            console.log(btn)

    })
}