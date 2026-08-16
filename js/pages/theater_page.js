import { TMDB } from "../configuration/urls.js";
import { request } from "../services/tmdb.js";
import { id, Class } from "../configuration/idClaas.js";

import { theaterSelect } from "../ui/theater/theater_hero.js"
import { theaterCard } from "../ui/theater/theater_card.js";

export async function theater() {

    const search = new URLSearchParams(window.location.search);
    const selct_id = search.get('id')
    let url = TMDB.URLS.DETAILS.replace("{movieId}", selct_id)
    try {
        const selectedmovie = await request(url);
        theaterSelect(selectedmovie);
        // console.log(selectedmovie)
    } catch (error) {
        console.log(error)
    }
    theaterCard();
    const theater_cnt = id("theater-cnt");

    theater_cnt.addEventListener('click', e => {
        const card = e.target.closest('.theater-card');
        if (!card) return;
        // -------remove class------------
        const unSelectCard = Class('.selected-theater');
        if (unSelectCard) {
            unSelectCard.classList.remove('selected-theater');
        }

        // -------add class------------
        card.classList.add('selected-theater');
        const button = e.target.closest('button');

        if (!button) return;

        const unselectTime = Class('.selected-time')
        if (unselectTime) {
            unselectTime.classList.remove('selected-time')
        }
        button.classList.add('selected-time')



    })

}