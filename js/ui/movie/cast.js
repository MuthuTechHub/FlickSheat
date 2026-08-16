import { id, Class } from "../../configuration/idClaas.js";
import { TMDB } from "../../configuration/urls.js";

const cast=id('top-cast')
export function castDetile(data){
data.forEach(data => {
const {name, profile_path, character }=data;
const profile=`${TMDB.IMAGE.BASE_URL}${TMDB.IMAGE.CAST_SIZE}${profile_path}`
    if(!profile_path) return;
    cast.innerHTML+=`
    <div class="cast-card">  <img class="profile" src="${profile}" alt="${name}">
                <div class="bio">
                <h3 class="name">${name}</h3>
                <p>${character}</p> </div>
                </div>`

    
});
        
}