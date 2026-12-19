// Replace your existing soundTwitchAlert() and soundOmgMemeGameOver()
// functions with these. Keep the two MP3 files in a folder named "sounds"
// beside index.html.

const blastSound = new Audio("sounds/sound7_twitch_alert.mp3");
const gameOverSound = new Audio("sounds/sound22_omg.mp3");
blastSound.preload = "auto";
gameOverSound.preload = "auto";

function soundTwitchAlert() {
  if (!soundEnabled) return;
  blastSound.currentTime = 0;
  blastSound.play().catch(() => {});
}

function soundOmgMemeGameOver() {
  if (!soundEnabled) return;
  gameOverSound.currentTime = 0;
  gameOverSound.play().catch(() => {});
}
