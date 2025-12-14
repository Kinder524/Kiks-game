self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("kiks-game").then(cache => {
      return cache.addAll([
        "./",
        "./index.html",
        "./manifest.json",
        "./images/player.png",
        "./images/background.png"
      ]);
    })
  );
});