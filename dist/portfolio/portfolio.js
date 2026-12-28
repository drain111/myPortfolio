import { getProjects } from "./projects.js";
import { uiStrings } from "./types.js";
function getCurrentLang() {
    const path = window.location.pathname;
    if (path.includes("/es"))
        return "es";
    return "en";
}
const lang = getCurrentLang();
const strings = uiStrings[lang];
function initUI() {
    const projects = getProjects(lang);
    const folderMap = {
        tabProfessional: ["CD", "BCE", "AirT", "Margon", "PRL", "ULL", "Hospital", "Bomberos"],
        tabUniversity: ["TFG", "TFM", "Vuf", "Jhon", "Pokedex", "Unreal", "WebGL", "Android"],
        tabHobbiesPersonal: ["GJ", "Mediasoup"]
    };
    document.querySelectorAll(".iconTab").forEach((tab) => {
        const folder = tab.parentElement;
        if (!folder)
            return;
        const id = folder.id;
        let label = "";
        if (id === "tabProfessional")
            label = strings.professional;
        else if (id === "tabUniversity")
            label = strings.university;
        else if (id === "tabHobbiesPersonal")
            label = strings.hobbiesPersonal;
        tab.textContent = label;
    });
    for (const [folderId, projectKeys] of Object.entries(folderMap)) {
        const folder = document.getElementById(folderId);
        if (!folder)
            continue;
        const iconBackground = folder.querySelector(".iconBackground");
        if (!iconBackground)
            continue;
        for (const key of projectKeys) {
            const project = projects[key];
            if (!project)
                continue;
            const iconDiv = document.createElement("div");
            iconDiv.className = "icon";
            iconDiv.onclick = (e) => window.OpenModal(e, key);
            const iconHtml = project.iconType === "fa"
                ? `<i class="fa-solid ${project.icon}"></i>`
                : `<img src="${project.icon}">`;
            iconDiv.innerHTML = `${iconHtml}<p>${project.shortname}</p>`;
            iconBackground.appendChild(iconDiv);
        }
    }
    const startMenu = document.getElementById("startMenu");
    if (startMenu) {
        startMenu.innerHTML = "";
        const aboutMeItem = document.createElement("div");
        aboutMeItem.className = "startMenuItem";
        aboutMeItem.onclick = (e) => window.CloseStartMenu(e, "ME");
        aboutMeItem.innerHTML = `<i class="fa-solid fa-user"></i><span>${strings.aboutMe}</span>`;
        startMenu.appendChild(aboutMeItem);
        const attributionsItem = document.createElement("div");
        attributionsItem.className = "startMenuItem";
        attributionsItem.onclick = (e) => window.CloseStartMenu(e, "Attr");
        attributionsItem.innerHTML = `<i class="fa-solid fa-circle-info"></i><span>${strings.attributions}</span>`;
        startMenu.appendChild(attributionsItem);
        const gamesItem = document.createElement("div");
        gamesItem.className = "startMenuItem";
        gamesItem.onclick = (e) => window.ToggleGamesMenu(e);
        gamesItem.innerHTML = `<i class="fa-solid fa-gamepad"></i><span>${strings.games}</span><i class="fa-solid fa-chevron-right"></i>`;
        startMenu.appendChild(gamesItem);
        const gamesSubMenu = document.createElement("div");
        gamesSubMenu.id = "gamesSubMenu";
        gamesSubMenu.className = "d-none";
        const minesweeperItem = document.createElement("div");
        minesweeperItem.className = "startMenuItem";
        minesweeperItem.onclick = (e) => window.CloseStartMenu(e, "Buscaminas");
        minesweeperItem.innerHTML = `<i class="fa-solid fa-bomb"></i><span>${strings.minesweeper}</span>`;
        gamesSubMenu.appendChild(minesweeperItem);
        const solitaireItem = document.createElement("div");
        solitaireItem.className = "startMenuItem";
        solitaireItem.onclick = (e) => window.CloseStartMenu(e, "Solitario");
        solitaireItem.innerHTML = `<i class="fa-solid fa-heart"></i><span>${strings.solitaire}</span>`;
        gamesSubMenu.appendChild(solitaireItem);
        const spaceCadetItem = document.createElement("div");
        spaceCadetItem.className = "startMenuItem";
        spaceCadetItem.onclick = (e) => window.CloseStartMenu(e, "SpaceCadet");
        spaceCadetItem.innerHTML = `<i class="fa-solid fa-shuttle-space"></i><span>${strings.spaceCadet}</span>`;
        gamesSubMenu.appendChild(spaceCadetItem);
        startMenu.appendChild(gamesSubMenu);
    }
    const windowsButton = document.getElementById("windowsButton");
    if (windowsButton) {
        windowsButton.setAttribute("aria-label", strings.startMenuLabel);
    }
}
function ToggleDescription() {
    const everyDescription = document.querySelectorAll(".carousel-caption");
    everyDescription.forEach((desc) => {
        desc.classList.toggle("d-none");
    });
}
function CloseModal() {
    const modal = document.getElementById("modalWindow");
    if (modal)
        modal.classList.add("d-none");
    const imgWrapper = document.getElementById("innerCarousel");
    if (imgWrapper)
        imgWrapper.innerHTML = "";
}
function ToggleStartMenu(e) {
    e.stopPropagation();
    const startMenu = document.getElementById("startMenu");
    if (startMenu)
        startMenu.classList.toggle("d-none");
    const gamesSubMenu = document.getElementById("gamesSubMenu");
    if (gamesSubMenu)
        gamesSubMenu.classList.add("d-none");
}
function ToggleGamesMenu(e) {
    e.stopPropagation();
    const gamesSubMenu = document.getElementById("gamesSubMenu");
    if (gamesSubMenu)
        gamesSubMenu.classList.toggle("d-none");
}
function CloseStartMenu(e, toCall) {
    const startMenu = document.getElementById("startMenu");
    if (startMenu)
        startMenu.classList.add("d-none");
    const gamesSubMenu = document.getElementById("gamesSubMenu");
    if (gamesSubMenu)
        gamesSubMenu.classList.add("d-none");
    if (toCall) {
        window.OpenModal(e, toCall);
    }
}
function OpenModal(e, modal) {
    const projects = getProjects(lang);
    const project = projects[modal];
    if (!project)
        return;
    const modalWindow = document.getElementById("modalWindow");
    if (modalWindow)
        modalWindow.classList.remove("d-none");
    const titleEl = document.getElementById("topModalTitleText");
    if (titleEl)
        titleEl.innerText = project.title;
    const tabImage = document.getElementById("tabImage");
    if (tabImage) {
        if (project.iconType === "fa") {
            tabImage.outerHTML = `<i id="tabImage" class="fa-solid ${project.icon} small"></i>`;
        }
        else {
            tabImage.src = project.icon;
        }
    }
    const textModal = document.getElementById("textModal");
    if (textModal) {
        const paragraphs = project.description.map(p => `<p>${p}</p>`).join("");
        const links = project.links.map(l => `<a target="_blank" class="linkButton" href="${l.url}">${l.label}</a>`).join("");
        textModal.innerHTML = paragraphs + links;
    }
    const imgWrapper = document.getElementById("innerCarousel");
    if (imgWrapper) {
        const imgS = project.photos.map(l => {
            const active = l.first ? " active" : "";
            if (l.type === "game") {
                return `<div class="item gameIframeItem${active}"><iframe src="${l.url}" alt="${l.label}" allowfullscreen></iframe></div>`;
            }
            else if (l.type !== "video") {
                return `<div class="item${active}"><img src="${l.url}" alt="${l.label}"><div class="carousel-caption"><p>${l.label}</p></div></div>`;
            }
            else {
                return `<div class="item${active}" style="height:400px;"><iframe src="${l.url}" alt="${l.label}" height:500px allowfullscreen></iframe></div>`;
            }
        }).join("");
        imgWrapper.innerHTML = imgS;
    }
    const circles = document.getElementById("circles");
    if (circles) {
        let circlesHtml = "";
        for (let i = 0; i < project.photos.length; i++) {
            if (i === 0) {
                circlesHtml = '<li data-target="#myCarousel" data-slide-to="0" class="active"></li>';
            }
            else {
                circlesHtml += `<li data-target="#myCarousel" data-slide-to="${i}"></li>`;
            }
        }
        circles.innerHTML = circlesHtml;
        const nextCarousel = document.getElementById("next-carousel");
        const prevCarousel = document.getElementById("prev-carousel");
        if (project.photos.length > 1) {
            circles.classList.remove("d-none");
            if (nextCarousel)
                nextCarousel.classList.remove("d-none");
            if (prevCarousel)
                prevCarousel.classList.remove("d-none");
        }
        else {
            circles.classList.add("d-none");
            if (nextCarousel)
                nextCarousel.classList.add("d-none");
            if (prevCarousel)
                prevCarousel.classList.add("d-none");
        }
    }
}
function mousedown(e) {
    window.addEventListener("pointermove", mousemove);
    window.addEventListener("pointerup", mouseup);
    const target = e.target;
    const xwindow = target.parentElement;
    if (!xwindow)
        return;
    let prevX = e.clientX - parseInt(xwindow.style.left || "0");
    let prevY = e.clientY - parseInt(xwindow.style.top || "0");
    function mousemove(e) {
        let newX = e.clientX - prevX;
        let newY = e.clientY - prevY;
        if (xwindow) {
            xwindow.style.left = newX + "px";
            xwindow.style.top = newY + "px";
        }
    }
    function mouseup() {
        window.removeEventListener("pointermove", mousemove);
        window.removeEventListener("pointerup", mouseup);
    }
}
function OrganizeFolders() {
    const folders = document.querySelectorAll(".folders");
    const appsContainer = document.getElementById("apps");
    if (!appsContainer)
        return;
    const containerWidth = appsContainer.clientWidth;
    const containerHeight = appsContainer.clientHeight;
    const GAP_REM_IN_PX = 8;
    let currentLeft = 0;
    let currentTop = GAP_REM_IN_PX;
    let currentColumnWidth = 0;
    folders.forEach((folder) => {
        const folderWidth = folder.offsetWidth;
        const folderHeight = folder.offsetHeight;
        if (currentTop + folderHeight > containerHeight && currentTop > 0) {
            currentLeft += currentColumnWidth + GAP_REM_IN_PX;
            currentTop = GAP_REM_IN_PX;
            currentColumnWidth = 0;
        }
        currentColumnWidth = Math.max(currentColumnWidth, folderWidth);
        if (currentLeft + folderWidth > containerWidth) {
            folder.style.left = `${Math.max(0, containerWidth - folderWidth)}px`;
        }
        else {
            folder.style.left = `${currentLeft}px`;
        }
        folder.style.top = `${currentTop}px`;
        currentTop += folderHeight + GAP_REM_IN_PX;
    });
}
window.OpenModal = OpenModal;
window.CloseModal = CloseModal;
window.ToggleStartMenu = ToggleStartMenu;
window.ToggleGamesMenu = ToggleGamesMenu;
window.CloseStartMenu = CloseStartMenu;
window.mousedown = mousedown;
class Weather {
    constructor(latitude, longitude) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.iconArray = [
            { code: 0, label: "Cloud development not observed or not observable", icon: "fa-sun" },
            { code: 1, label: "Clouds generally dissolving or becoming less developed", icon: "fa-cloud-sun" },
            { code: 2, label: "State of sky on the whole unchanged", icon: "fa-sun" },
            { code: 3, label: "Clouds generally forming or developing", icon: "fa-cloud-sun" },
            { code: 4, label: "Visibility reduced by smoke", icon: "fa-smog" },
            { code: 5, label: "Haze", icon: "fa-smog" },
            { code: 6, label: "Widespread dust in suspension in the air", icon: "fa-wind" },
            { code: 7, label: "Dust or sand raised by wind", icon: "fa-wind" },
            { code: 8, label: "Well developed dust whirls or sand whirls", icon: "fa-wind" },
            { code: 9, label: "Duststorm or sandstorm within sight or at station", icon: "fa-wind" },
            { code: 10, label: "Mist", icon: "fa-smog" },
            { code: 11, label: "Patches of shallow fog or ice fog", icon: "fa-smog" },
            { code: 12, label: "More or less continuous shallow fog or ice fog", icon: "fa-smog" },
            { code: 13, label: "Lightning visible, no thunder heard", icon: "fa-bolt" },
            { code: 14, label: "Precipitation within sight, not reaching the ground", icon: "fa-cloud-sun-rain" },
            { code: 15, label: "Precipitation distant (> 5 km)", icon: "fa-cloud-sun-rain" },
            { code: 16, label: "Precipitation near to, but not at station", icon: "fa-cloud-rain" },
            { code: 17, label: "Thunderstorm, but no precipitation", icon: "fa-cloud-bolt" },
            { code: 18, label: "Squalls at or within sight of station", icon: "fa-wind" },
            { code: 19, label: "Funnel cloud(s) (tornado or waterspout)", icon: "fa-tornado" },
            { code: 20, label: "Recent drizzle or snow grains", icon: "fa-cloud-rain" },
            { code: 21, label: "Recent rain (not freezing)", icon: "fa-cloud-rain" },
            { code: 22, label: "Recent snow", icon: "fa-snowflake" },
            { code: 23, label: "Recent rain and snow or ice pellets", icon: "fa-cloud-meatball" },
            { code: 24, label: "Recent freezing drizzle or freezing rain", icon: "fa-icicles" },
            { code: 25, label: "Recent shower(s) of rain", icon: "fa-cloud-showers-heavy" },
            { code: 26, label: "Recent shower(s) of snow / rain and snow", icon: "fa-snowflake" },
            { code: 27, label: "Recent shower(s) of hail", icon: "fa-cloud-meatball" },
            { code: 28, label: "Recent fog or ice fog", icon: "fa-smog" },
            { code: 29, label: "Recent thunderstorm", icon: "fa-cloud-bolt" },
            { code: 30, label: "Slight/moderate duststorm/sandstorm (decreased)", icon: "fa-wind" },
            { code: 31, label: "Slight/moderate duststorm/sandstorm (no change)", icon: "fa-wind" },
            { code: 32, label: "Slight/moderate duststorm/sandstorm (begun/increased)", icon: "fa-wind" },
            { code: 33, label: "Severe duststorm/sandstorm (decreased)", icon: "fa-wind" },
            { code: 34, label: "Severe duststorm/sandstorm (no change)", icon: "fa-wind" },
            { code: 35, label: "Severe duststorm/sandstorm (begun/increased)", icon: "fa-wind" },
            { code: 36, label: "Slight or moderate blowing snow (low)", icon: "fa-snowflake" },
            { code: 37, label: "Heavy drifting snow", icon: "fa-snowflake" },
            { code: 38, label: "Slight or moderate blowing snow (high)", icon: "fa-snowflake" },
            { code: 39, label: "Heavy drifting snow", icon: "fa-snowflake" },
            { code: 40, label: "Fog or ice fog at a distance", icon: "fa-smog" },
            { code: 41, label: "Fog or ice fog in patches", icon: "fa-smog" },
            { code: 42, label: "Fog or ice fog, sky visible (thinner)", icon: "fa-smog" },
            { code: 43, label: "Fog or ice fog, sky invisible", icon: "fa-smog" },
            { code: 44, label: "Fog or ice fog, sky visible (no change)", icon: "fa-smog" },
            { code: 45, label: "Fog or ice fog, sky invisible", icon: "fa-smog" },
            { code: 46, label: "Fog or ice fog, sky visible (thicker)", icon: "fa-smog" },
            { code: 47, label: "Fog or ice fog, sky invisible", icon: "fa-smog" },
            { code: 48, label: "Fog depositing rime, sky visible", icon: "fa-smog" },
            { code: 49, label: "Fog depositing rime, sky invisible", icon: "fa-smog" },
            { code: 50, label: "Drizzle, slight, intermittent", icon: "fa-cloud-rain" },
            { code: 51, label: "Drizzle, slight, continuous", icon: "fa-cloud-rain" },
            { code: 52, label: "Drizzle, moderate, intermittent", icon: "fa-cloud-rain" },
            { code: 53, label: "Drizzle, moderate, continuous", icon: "fa-cloud-rain" },
            { code: 54, label: "Drizzle, heavy, intermittent", icon: "fa-cloud-showers-heavy" },
            { code: 55, label: "Drizzle, heavy, continuous", icon: "fa-cloud-showers-heavy" },
            { code: 56, label: "Drizzle, freezing, slight", icon: "fa-icicles" },
            { code: 57, label: "Drizzle, freezing, moderate or heavy", icon: "fa-icicles" },
            { code: 58, label: "Drizzle and rain, slight", icon: "fa-cloud-rain" },
            { code: 59, label: "Drizzle and rain, moderate or heavy", icon: "fa-cloud-showers-heavy" },
            { code: 60, label: "Rain, slight, intermittent", icon: "fa-cloud-rain" },
            { code: 61, label: "Rain, slight, continuous", icon: "fa-cloud-rain" },
            { code: 62, label: "Rain, moderate, intermittent", icon: "fa-cloud-rain" },
            { code: 63, label: "Rain, moderate, continuous", icon: "fa-cloud-rain" },
            { code: 64, label: "Rain, heavy, intermittent", icon: "fa-cloud-showers-heavy" },
            { code: 65, label: "Rain, heavy, continuous", icon: "fa-cloud-showers-heavy" },
            { code: 66, label: "Rain, freezing, slight", icon: "fa-icicles" },
            { code: 67, label: "Rain, freezing, moderate or heavy", icon: "fa-icicles" },
            { code: 68, label: "Rain or drizzle and snow, slight", icon: "fa-cloud-meatball" },
            { code: 69, label: "Rain or drizzle and snow, moderate or heavy", icon: "fa-cloud-meatball" },
            { code: 70, label: "Intermittent snowflakes, slight", icon: "fa-snowflake" },
            { code: 71, label: "Continuous snowflakes, slight", icon: "fa-snowflake" },
            { code: 72, label: "Intermittent snowflakes, moderate", icon: "fa-snowflake" },
            { code: 73, label: "Continuous snowflakes, moderate", icon: "fa-snowflake" },
            { code: 74, label: "Intermittent snowflakes, heavy", icon: "fa-snowflake" },
            { code: 75, label: "Continuous snowflakes, heavy", icon: "fa-snowflake" },
            { code: 76, label: "Diamond dust", icon: "fa-snowflake" },
            { code: 77, label: "Snow grains", icon: "fa-snowflake" },
            { code: 78, label: "Isolated star-like snow crystals", icon: "fa-snowflake" },
            { code: 79, label: "Ice pellets", icon: "fa-icicles" },
            { code: 80, label: "Rain shower(s), slight", icon: "fa-cloud-sun-rain" },
            { code: 81, label: "Rain shower(s), moderate or heavy", icon: "fa-cloud-showers-heavy" },
            { code: 82, label: "Rain shower(s), violent", icon: "fa-cloud-showers-heavy" },
            { code: 83, label: "Shower(s) of rain and snow mixed, slight", icon: "fa-cloud-meatball" },
            { code: 84, label: "Shower(s) of rain and snow mixed, moderate or heavy", icon: "fa-cloud-meatball" },
            { code: 85, label: "Snow shower(s), slight", icon: "fa-snowflake" },
            { code: 86, label: "Snow shower(s), moderate or heavy", icon: "fa-snowflake" },
            { code: 87, label: "Shower(s) of snow pellets / small hail, slight", icon: "fa-cloud-meatball" },
            { code: 88, label: "Shower(s) of snow pellets / small hail, moderate or heavy", icon: "fa-cloud-meatball" },
            { code: 89, label: "Shower(s) of hail, slight", icon: "fa-cloud-meatball" },
            { code: 90, label: "Shower(s) of hail, moderate or heavy", icon: "fa-cloud-meatball" },
            { code: 91, label: "Slight rain with recent thunderstorm", icon: "fa-cloud-bolt" },
            { code: 92, label: "Moderate or heavy rain with recent thunderstorm", icon: "fa-cloud-bolt" },
            { code: 93, label: "Slight snow / rain and snow / hail with recent thunderstorm", icon: "fa-cloud-bolt" },
            { code: 94, label: "Moderate or heavy snow / hail with recent thunderstorm", icon: "fa-cloud-bolt" },
            { code: 95, label: "Thunderstorm, slight or moderate, with rain/snow", icon: "fa-cloud-bolt" },
            { code: 96, label: "Thunderstorm, slight or moderate, with hail", icon: "fa-cloud-bolt" },
            { code: 97, label: "Thunderstorm, heavy, with rain/snow", icon: "fa-cloud-bolt" },
            { code: 98, label: "Thunderstorm combined with duststorm/sandstorm", icon: "fa-cloud-bolt" },
            { code: 99, label: "Thunderstorm, heavy, with hail", icon: "fa-cloud-bolt" }
        ];
    }
    async ConsultApi() {
        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${this.latitude}&longitude=${this.longitude}&current=temperature_2m,weather_code&forecast_days=1`;
            const respuesta = await fetch(url);
            if (!respuesta.ok)
                throw new Error('Error en la red');
            const datos = await respuesta.json();
            const degreesElement = document.getElementById("degrees");
            if (degreesElement) {
                degreesElement.innerText = `${datos.current.temperature_2m}ºC`;
            }
            const weatherIconElement = document.getElementById("weatherIcon");
            if (weatherIconElement) {
                const iconData = this.iconArray[datos.current.weather_code];
                weatherIconElement.innerHTML = `<i class='fa-solid ${iconData.icon}'></i>`;
            }
        }
        catch (error) {
            console.error('Hubo un problema:', error);
        }
    }
}
const spanish = {
    error: "Para consultar el tiempo de tu localidad, necesito acceso a tu posición.",
};
const english = {
    error: "To check the weather in your area, I need access to your location.",
};
const languageTexts = {
    "es": spanish,
    "en": english
};
const now = new Date();
function ChangeDate() {
    setInterval(function () {
        now.setTime(Date.now());
        const hourElement = document.getElementById("hour");
        if (hourElement) {
            hourElement.innerText = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        }
        const dateElement = document.getElementById("date");
        if (dateElement) {
            dateElement.innerText = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
        }
    }, 1000);
}
function ChangeWeather() {
    if ("geolocation" in navigator) {
        const geo = navigator.geolocation;
        geo.getCurrentPosition((position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const weather = new Weather(latitude, longitude);
            weather.ConsultApi();
            setInterval(() => {
                weather.ConsultApi();
            }, 180000);
        }, (error) => {
            switch (error.code) {
                case 1:
                    alert(languageTexts[lang].error);
                    break;
                case 2:
                    console.error("Location information is unavailable.");
                    break;
                case 3:
                    alert(languageTexts[lang].error);
                    break;
                default:
                    console.error("An unknown error occurred.");
            }
        }, {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0
        });
    }
    else {
        console.error("Geolocation is not supported by this browser.");
    }
}
function GetBattery() {
    try {
        const navWithBattery = navigator;
        if (navWithBattery.getBattery) {
            navWithBattery.getBattery().then((battery) => {
                ChangeBatteryLevels(battery);
                battery.addEventListener("levelchange", () => {
                    ChangeBatteryLevels(battery);
                });
            });
        }
    }
    catch (err) {
    }
}
function ChangeBatteryLevels(battery) {
    const batteryElement = document.getElementById("battery");
    if (!batteryElement)
        return;
    if (battery.level >= 0.75) {
        batteryElement.innerHTML = "<i class='fa-solid fa-battery-full'></i>";
    }
    else if (battery.level <= 0.25) {
        batteryElement.innerHTML = "<i class='fa-solid fa-battery-quarter'></i>";
    }
    else {
        batteryElement.innerHTML = "<i class='fa-solid fa-battery-half'></i>";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    initUI();
    OrganizeFolders();
    ChangeDate();
    ChangeWeather();
    GetBattery();
});
window.addEventListener("resize", OrganizeFolders);
//# sourceMappingURL=portfolio.js.map