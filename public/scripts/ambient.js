window.addEventListener("DOMContentLoaded", () => {
    const snow = document.getElementById("snow");
    const snowfar = document.getElementById("snowfar");
    const snowfarther = document.getElementById("snowfarther");
    const snowfarthest = document.getElementById("snowfarthest");
    setTimeout(() => {
        snow.style.position = "absolute";
        snowfar.style.position = "absolute";
        snowfarther.style.position = "absolute";
        snowfarthest.style.position = "absolute";
        let fullHeight = document.body.scrollHeight + "px";
        snow.style.height = fullHeight;
        snowfar.style.height = fullHeight;
        snowfarther.style.height = fullHeight;
        snowfarthest.style.height = fullHeight;
    }, 500);
});