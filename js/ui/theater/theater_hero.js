import{id } from "../../configuration/idClaas.js";
import { TMDB } from "../../configuration/urls.js";

const movie=id('SelectMovie')


export function theaterSelect(data){
const {title, genres, runtime, release_date, poster_path, spoken_languages:[{english_name:language}]}=data
let h=Math.floor(runtime/60),
    HH= h<10 ? '0'+h : h,
    m=runtime%60,
    MM=m<10 ? '0' + m : m,

    poster=TMDB.IMAGE.BASE_URL+TMDB.IMAGE.POSTER_SIZE+poster_path;
    

movie.innerHTML=`
            <div class="poster">
                <img src="${poster}" alt="${title}">
            </div>
            <div class="movie-text">
                <h1>${title}</h1>
                <div class="info">
                    <p>${language}</p>
                    <p class="gen">${genres.slice(0,2).map((data)=>`<span>${data.name} </span>`).join(`<i class="fa-regular fa-circle-dot"></i> `)}</p>
                </div>
                <p><span><i class="fa-regular fa-clock"></i> ${HH}h ${MM}m</span> <span><i class="fa-solid fa-calendar-days"></i>
                        ${release_date}</span></p>
            </div>
`
}