
import { id, Class } from "../../configuration/idClaas.js";



const info = id("info");

export function movieInfo(data) {
    const { release_date, runtime, spoken_languages: [{ english_name }] } = data
    console.log()
    console.log(data)
    // ---------runtim--------
    const h = Math.floor(runtime / 60),
        HH = h < 10 ? '0' + h : h,
        m = runtime % 60,
        MM = m < 10 ? '0' + m : m;
    // --------------------------

    info.innerHTML += `
        <div class="info-row">
            <span class="info-label">Language</span>
            <span class="info-value">${english_name}</span>
        </div>
            
        <div class="info-row">
            <span class="info-label">Duration</span>
            <span class="info-value">${HH}h ${MM}m</span>
        </div>

        <div class="info-row">
            <span class="info-label">Release Date</span>
            <span class="info-value">${release_date}</span>
        </div>
        `

}