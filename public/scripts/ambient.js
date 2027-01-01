startWeather();

function startWeather() {
    window.addEventListener("DOMContentLoaded", () => {
        let weatherE = document.getElementById("weather");
        if (!weatherE) {
            return;
        }
        setTimeout(() => {
            weatherE.style.position = "absolute";
            weatherE.style.height = document.body.scrollHeight + "px";
        }, 500);
    });
}