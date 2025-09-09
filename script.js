const audio = document.getElementById("audio");
const progress = document.getElementById("progress");
const playBtn = document.querySelector(".controls button:nth-child(2)");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const songs = [
    {
        title: "Hard to find",
        artist: "Chike",
        src: "music/song1.mp3"
    },
    {
        title: "Sample Song 2",
        artist: "Artist 2",
        src: "music/song2.mp3"
    },
    {
        title: "Sample Song 3",
        artist: "Artist 3",
        src: "music/song3.mp3"
    },
];

let currentSong = 0;

function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    audio.load();
}

function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";

    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length ) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
}

audio.addEventListener("timeupdate", () => {
    progress.value = audio.currentTime;
    progress.max = audio.duration;
});

progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
});

audio.addEventListener("ended", () => {
    nextSong();
});

window.onload = () => {
    loadSong(currentSong);
};