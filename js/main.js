import { featchGenres } from "./configuration/jenre.js";

import { initHome } from "./pages/home.js";
import { movie } from "./pages/movie.js";
import { theater } from "./pages/theater_page.js";
import { seatsPage } from "./pages/seats.js";



const genrePromis = featchGenres()

document.addEventListener('DOMContentLoaded', async () => {

    await genrePromis;



    let page = document.body.dataset.page;
    // console.log(page)

    if (page === "home") {
        initHome()
    } else if (page === "movie") {
        movie();
    } else if (page === "theater") {
        theater();
    }else if(page==="seats"){
        seats()
    }

})

