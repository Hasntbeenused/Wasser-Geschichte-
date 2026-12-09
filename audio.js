document.addEventListener("play", event => {
  if (event.target instanceof HTMLAudioElement) {
    for (const player of document.querySelectorAll("audio")) {
      if (player !== event.target) player.pause();
    }
  }
}, true);
