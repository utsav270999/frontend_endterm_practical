
const tiles = document.querySelectorAll(".tile");
const lightbox = document.getElementById("lightbox");
const bigTile = document.getElementById("bigTile");
const close = document.getElementById("close");

tiles.forEach(function(tile) {
    tile.addEventListener("click", function() {
        bigTile.textContent = tile.textContent;
        bigTile.style.background = tile.style.background;
        lightbox.classList.remove("hidden");
    });
});

close.addEventListener("click", function() {
    lightbox.classList.add("hidden");
});

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.classList.add("hidden");
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        lightbox.classList.add("hidden");
    }
});
