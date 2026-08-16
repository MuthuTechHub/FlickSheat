import { id } from "../../configuration/idClaas.js";
import { theaters } from "../../configuration/theaters.js";


const theater_cnt = id("theater-cnt");


export function theaterCard() {

    theaters.forEach(data => {
        const { id, name, location, formats, showTimes, pricing } = data;
        const [lang, view, atmos] = formats
        // const [STone, STtwo, STthree] = showTimes;
        const { startingFrom, premium, recliner } = pricing


        theater_cnt.innerHTML+= ` <div data-theater-id="${id}" class="theater-card">
                <div class="header">
                    <h1>${name}</h1>
                    <p>${location}</p>
                    <div class="info"><span>${lang}</span><span>${view}</span><span>${atmos}</span></div>
                </div>
                <!-- time slote -->
                <div class="time">
                    <p>SHOW TIMES</p>
                    <div class="time-slote"> ${showTimes.map((time)=> ` <button id="time-btn" class="time-btn" data-time="${time}">${time}</button>`).join("")}</div>
                </div>
                <!-- price -->
                <div class="price-cnt">
                    <div class="price-tag">
                        <p>STARTING FROM </p>
                        <h1><i class="fa-solid fa-indian-rupee-sign"></i>${startingFrom}</h1>
                    </div>
                    <div class="price-tag">
                        <p>PRIMIUM</p>
                        <h1><i class="fa-solid fa-indian-rupee-sign"></i>${premium}</h1>
                    </div>
                        <div class="price-tag">
                        <p>RECLINER</p>
                        <h1><i class="fa-solid fa-indian-rupee-sign"></i>${recliner}</h1>
                    </div>
                </div>
            </div>`

    })
}
