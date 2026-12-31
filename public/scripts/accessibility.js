function accMenuOpen() {
    const menu = document.getElementById("acc-menu");
    menu.style.opacity = 1;
    menu.style.visibility = "visible";
}
function accMenuClose() {
    const menu = document.getElementById("acc-menu");
    menu.style.opacity = 0;
    menu.style.visibility = "hidden";
}
function accRecall() {
    optionIds = ["nocrt", "noweather", "contrast", "monofont"];
    options = [false, false, false, false];
    for (let i = 0; i < options.length; i++) {
        if (localStorage.getItem(optionIds[i])) {
            options[i] = true;
        }
    }
}
function accUpdateCheckboxes() {
    for (let i = 0; i < options.length; i++) {
        if (options[i]) {
            document.getElementById(optionIds[i]).checked = true;
        }
    }
}
function accChange() {
    for (let i = 0; i < options.length; i++) {
        if (document.getElementById(optionIds[i]).checked) {
            options[i] = true;
            localStorage.setItem(optionIds[i], true);
        } else {
            options[i] = false;
            localStorage.removeItem(optionIds[i]);
        }
    }
    accApply();
}
function accApply() {
    const mainEle = document.querySelector("main:not(.accessory)");
    const root = document.querySelector(":root");
    if (options[0]) {
        root.style.setProperty('--crt-filter', 'none');
        root.style.setProperty('--crt-overlay', 'none');
        root.style.setProperty('--flicker-anim', 'none');
    } else {
        root.style.setProperty('--crt-filter', 'var(--d-crt-filter)');
        root.style.setProperty('--crt-overlay', 'var(--d-crt-overlay)');
        root.style.setProperty('--flicker-anim', 'var(--d-flicker-anim');
    }
    if (options[1]) {
        document.getElementById("weather").hidden = true;
    } else {
        document.getElementById("weather").hidden = false;
    }
    if (options[2]) {
        root.style.setProperty('--border', '#858');
        root.style.setProperty('--border-b', '#212');
        root.style.setProperty('--small-text', '#888');
        root.style.setProperty('--text-b', '#222');
        root.style.setProperty('--link-b', '#102');
        root.style.setProperty('--accent-b', '#202');
        root.style.setProperty('--success-b', '#021');
        root.style.setProperty('--warning-b', '#221');
        root.style.setProperty('--danger-b', '#201');
        root.style.setProperty('--hidden-border-width', '1px');
    } else {
        root.style.setProperty('--border', 'var(--d-border)');
        root.style.setProperty('--border-b', 'var(--d-border-b)');
        root.style.setProperty('--small-text', 'var(--d-small-text)');
        root.style.setProperty('--text-b', 'var(--d-text-b)');
        root.style.setProperty('--link-b', 'var(--d-link-b)');
        root.style.setProperty('--accent-b', 'var(--d-accent-b)');
        root.style.setProperty('--success-b', 'var(--d-success-b)');
        root.style.setProperty('--warning-b', 'var(--d-warning-b)');
        root.style.setProperty('--danger-b', 'var(--d-danger-b)');
        root.style.setProperty('--hidden-border-width', '0px');
    }
    if (options[3]) {
        root.style.setProperty('--font-family', "acc-monospace");
        root.style.setProperty('--font-family-s', "acc-monospace");
    } else {
        root.style.setProperty('--font-family', 'var(--d-font-family)');
        root.style.setProperty('--font-family-s', 'var(--d-font-family-s)');
    }
}
function accLoaded() {
    accUpdateCheckboxes();
    document.getElementById("accessibility").hidden = false;
}

loadElement("accMenu.html", "accessibility");
var options;
var optionIds;
accRecall();
accApply();
addEventListener("keydown", (event) => {
    if (event.key == "Escape")
        accMenuClose();
});