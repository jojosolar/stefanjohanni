const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  nav.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const modal = document.querySelector(".platform-modal");
const modalTitle = document.querySelector("#platform-modal-title");
const modalCover = document.querySelector(".modal-cover");
const spotifyLink = document.querySelector(".spotify-link");
const youtubeLink = document.querySelector(".youtube-link");
const appleLink = document.querySelector(".apple-link");

function openPlatformModal(trackName, youtubeUrl, coverUrl) {
  const query = encodeURIComponent(`Stefan Johanni ${trackName}`);
  modalTitle.textContent = trackName;
  modalCover.src = coverUrl || "assets/artist-photo.png";
  modalCover.alt = `${trackName} Cover`;

  spotifyLink.href = trackName === "Seite an Seite"
    ? "https://open.spotify.com/search/seite%20an%20seite"
    : `https://open.spotify.com/search/${query}`;
  youtubeLink.href = youtubeUrl || `https://www.youtube.com/results?search_query=${query}`;
  appleLink.href = trackName === "Seite an Seite"
    ? "https://music.apple.com/de/album/seite-an-seite-single/6835945795"
    : `https://music.apple.com/de/search?term=${query}`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
  modal.querySelector(".modal-close").focus();
}

function closePlatformModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
}

modal.querySelector(".modal-close").addEventListener("click", closePlatformModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closePlatformModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closePlatformModal();
});

document.querySelectorAll(".tracklist li").forEach((track) => {
  const activateTrack = () => {
    document.querySelectorAll(".tracklist li").forEach((item) => item.classList.remove("active"));
    track.classList.add("active");
    openPlatformModal(track.dataset.track, track.dataset.url, track.dataset.cover);
  };

  track.querySelector("button").addEventListener("click", activateTrack);
  track.querySelector(".track-name").addEventListener("click", (event) => {
    event.stopPropagation();
    activateTrack();
  });
});

document.querySelector(".cover-play").addEventListener("click", () => {
  openPlatformModal("Seite an Seite", "https://www.youtube.com/watch?v=SmzZAdzuBrM", "assets/seite-an-seite-cover.svg");
});
