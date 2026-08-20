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


    let theaterID, time;

    const theater_cnt = id("theater-cnt");
    const proceed_btn = id("proceed-btn")
    proceed_btn.disabled = true;
    theater_cnt.addEventListener('click', e => {
        let button;
        const card = e.target.closest('.theater-card');
        if (!card) return;
        // -------remove class------------
        const unSelectCard = Class('.selected-theater');
        if (unSelectCard) {
            unSelectCard.classList.remove('selected-theater');
        }
        // -------add class------------
        card.classList.add('selected-theater');
        theaterID = card.dataset.theaterId;


        button = e.target.closest('button');
        // -------remove class------------
        const unselectTime = Class('.selected-time')
        if (unselectTime) {
            unselectTime.classList.remove('selected-time')
            time = null;
        }
        if (button) {
            // -------add class------------
            button.classList.add('selected-time')
            time = button.dataset.time
        }
        else {
            // -------remove class------------
            const unselectTime = Class('.selected-time')
            if (unselectTime) {
                unselectTime.classList.remove('selected-time')
                time = null;
            }
        }
        if (theaterID && time) {
            proceed_btn.classList.add('active-btn')

            proceed_btn.disabled = false;
        } else {
            proceed_btn.disabled = true;
            proceed_btn.classList.remove('active-btn')
        }
    })

    proceed_btn.addEventListener('click', e => {

        console.log(theaterID, time)
        if (!theaterID || !time) return;
        let sTime = encodeURIComponent(time);
        console.log(`seats.html?id=${theaterID}&time=${sTime}`)
        window.location.href = `../../seats.html?mId=${selct_id}&Tid=${theaterID}&time=${sTime}`
    });
}