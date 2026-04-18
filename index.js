let progress = document.querySelector(".progress-bar");
let pert = document.querySelector(".per-text");
let btn = document.querySelector(".download-btn");

let count = 0;
let duration = 2; // seconds
let interval;

btn.addEventListener("click", function () {
    btn.disabled = true;
    btn.textContent = "Downloading...";

    interval = setInterval(function () {
        progress.style.width = count + "%";
        pert.textContent = count + "%";

        if (count >= 100) {
            clearInterval(interval);
            btn.textContent = "Downloaded ✅";
        }

        count++;
    }, (duration * 1000) / 100);
});