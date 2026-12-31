window.addEventListener("DOMContentLoaded", () => {
    updateWebsiteInfo();
    updateLastPlayed();
    updateDiscord();
});
async function updateDiscord() {
    const presenceLabel = document.getElementById("presenceLabel");
    const presenceIcon = document.getElementById("presenceIcon");
    const statusLabel = document.getElementById("statusLabel");
    const discordSection = document.getElementById("discordSection");
    try {
        const res = await fetch("https://poi.sn/api/discord");
        if (!res.ok) {
            presenceLabel.innerHTML = "STATUS";
            presenceLabel.className = "danger";
            presenceIcon.className = "icon inline-left danger";
            presenceIcon.src = "assets/branding/discord.png";
            statusLabel.innerHTML = "<small class='danger'><img class='icon inline-left' src='/assets/icons/error.png'>api error</small>"
            discordSection.className = "danger";
            throw new Error("Failed to fetch.");
        }
        const resJSON = await res.json();
        const status = resJSON.status;
        const activities = resJSON.activities;
        const statusText = resJSON.text;
        if (status == "online" || status == "idle") {
            presenceLabel.innerHTML = "ONLINE";
            presenceLabel.className = "success";
            presenceIcon.className = "icon inline-left success";
            presenceIcon.src = "assets/icons/status-online.png";
            discordSection.className = "success";
        } else if (status == "offline" || status == "dnd") {
            presenceLabel.innerHTML = "OFFLINE";
            presenceLabel.className = "danger";
            presenceIcon.className = "icon inline-left danger";
            presenceIcon.src = "assets/icons/status-offline.png";
            discordSection.className = "danger";
        }
        let statusLabelText = statusText + "<hr>";
        for (let i = 0; i < activities.length; i++) {
            if (activities[i] != "music") {
                statusLabelText += "<small>in " + activities[i].replace("<", "&lt;").replace(">", "&gt;") + ".</small><br>";
            }
        }
        if (statusLabelText != "" && status != "offline" && status != "dnd") {
            statusLabel.innerHTML = statusLabelText;
        } else {
            statusLabel.innerHTML = "";
        }
    } catch (error) {
        console.error(error);
    }
    setTimeout("updateDiscord()", 10000);
}
async function updateLastPlayed() {
    const titleLabel = document.getElementById("titleLabel");
    const artistLabel = document.getElementById("artistLabel");
    const playingLabel = document.getElementById("playingLabel");
    const playTimeLabel = document.getElementById("playTimeLabel");
    try {
        const res = await fetch("https://poi.sn/api/music");
        if (!res.ok) {
            titleLabel.innerHTML = "<span class='danger'>api error</span>";
            artistLabel.innerHTML = "<span class='danger'>api error</span>";
            throw new Error("Failed to fetch.");
        }
        const resJSON = await res.json();
        titleLabel.innerHTML = resJSON.title;
        artistLabel.innerHTML = resJSON.artist;
        const timestamp = resJSON.timestamp;
        if (timestamp == "now") {
            playingLabel.innerHTML = "listening to";
        } else {
            playingLabel.innerHTML = "listened to";
            const timeSince = Math.floor(new Date().getTime() / 1000) - parseInt(timestamp);
            if (timeSince <= 3600) {
                var timeFormatted = Math.floor(timeSince / 60);
                if (timeFormatted == 1)
                    timeFormatted = "a minute ago";
                else
                    timeFormatted += " minutes ago";
            } else if (timeSince <= 86400) {
                var timeFormatted = Math.floor(timeSince / 3600);
                if (timeFormatted == 1)
                    timeFormatted = "an hour ago";
                else
                    timeFormatted += " hours ago";
            } else {
                var timeFormatted = Math.floor(timeSince / 86400);
                if (timeFormatted == 1)
                    timeFormatted = "yesterday";
                else
                    timeFormatted += " days ago";
            }
            playTimeLabel.innerHTML = timeFormatted;
        }
    } catch (error) {
        console.error(error);
    }
    setTimeout("updateLastPlayed()", 10000);
}
async function updateWebsiteInfo() {
    let secondsSince = Math.floor(Date.now() / 1000) - 1708578000;
    let yearsSince = Math.floor(secondsSince / 31556952);
    let monthsSince = Math.floor(secondsSince % 31556952 / 2629746);
    document.getElementById("timesincecreation").innerHTML = yearsSince + " Y " + monthsSince + " M";
    try {
        const res = await fetch("https://api.github.com/repos/poisonaivi/poi.sn/commits/main");
        if (!res.ok) {
            document.getElementById("commithash").innerHTML = "<span class='danger'>API_ERROR</span>";
            document.getElementById("versionnumber").innerHTML = "<span class='danger'>API_ERROR</span>";
            throw new Error("Failed to fetch.");
        }
        let resJSON = await res.json();
        let date = new Date(resJSON.commit.committer.date);
        document.getElementById("versionnumber").innerHTML = "6." + date.getUTCFullYear().toString().substring(2, 4) + "." + (date.getUTCMonth() + 1) + "." + (date.getUTCDate());
        document.getElementById("commithash").innerHTML = resJSON.sha.toUpperCase().substring(33, 40);
    } catch (error) {
        console.error(error);
    }   
    try {
        const res = await fetch("https://api.github.com/repos/poisonaivi/poi.sn/commits?sha=main&per_page=1&page=1");
        if (!res.ok) {
            document.getElementById("changelogCommitId").innerHTML = "<span class='danger'>API   ERROR</span>";
            throw new Error("Failed to fetch.");
        }
        const resHeaders = await res.headers.get("link");
        document.getElementById("commitcount").innerHTML = parseInt(resHeaders.substring(176, 181));
    } catch (error) {
        console.error(error);
    }   
}