// =================================
// FUNCION DE LAS CARTITAS
// =================================

const letterButton = document.getElementById("letter-button");

const letterMessage = document.getElementById("letter-message");

let letterOpened = false;

letterButton.addEventListener("click", function() {

    if (!letterOpened) {

        letterMessage.textContent =
            "Quiero que sepas que este pequeño espacio fue creado pensando en ti. Cada detalle tiene un poquito de mi cariño. ♡";

        letterButton.textContent = "Cartita abierta 💗";

        letterOpened = true;

    } else {

        letterMessage.textContent =
            "Tengo algo que quisiera decirte...";

        letterButton.textContent = "Abrir cartita ♡";

        letterOpened = false;
    }

});


// =================================
// FUNCION DE LA SORPRESA
// =================================

const surpriseButton = document.getElementById("surprise-button");

const surpriseMessage = document.getElementById("surprise-message");

surpriseButton.addEventListener("click", function() {

    surpriseMessage.classList.toggle("hidden");

    if (surpriseMessage.classList.contains("hidden")) {

        surpriseButton.textContent = "Descubrir sorpresa ✨";

    } else {

        surpriseButton.textContent = "Cerrar sorpresa ♡";

    }

});


// =================================
// MENSAJE EN LA CONSOLA
// =================================

console.log("Bienvenida a este pequeño universo ♡");

// ==================================
// REPRODUCTOR MUSICAL
// ==================================

let musicPlayer;

function onYouTubeIframeAPIReady() {
    musicPlayer = new YT.Player("youtube-player", {
        height: "200",
        width: "100%",
        playerVars: {
            listType: "playlist",
            list: "PLMCf7EBPGXyY",
            controls: 0,
            autoplay: 0,
            rel: 0,
            origin: window.location.origin
        },
        events: {
            onReady: function() {
                document.getElementById("music-status").textContent =
                    "Nuestra playlist está lista ♡";
            },
            onStateChange: function(event) {
                if (event.data === YT.PlayerState.PLAYING) {
                    document.getElementById("music-play").textContent = "⏸";
                } else {
                    document.getElementById("music-play").textContent = "▶";
                }
            }
        }
    });
}

// Cargar la API de YouTube
let youtubeScript = document.createElement("script");
youtubeScript.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(youtubeScript);

// Botón reproducir y pausar
document.getElementById("music-play").addEventListener("click", function() {
    if (!musicPlayer) return;

    if (musicPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
        musicPlayer.pauseVideo();
    } else {
        musicPlayer.playVideo();
    }
});

// Canción siguiente
document.getElementById("music-next").addEventListener("click", function() {
    if (musicPlayer) musicPlayer.nextVideo();
});

// Canción anterior
document.getElementById("music-prev").addEventListener("click", function() {
    if (musicPlayer) musicPlayer.previousVideo();
});