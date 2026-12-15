const video = document.getElementById('spark-video');

function unlockVideo() {
  // iOS will not decode video until a gesture has happened. Start the decoder,
  // but do not reveal a frame: the page opens on black here too.
  if (video) video.play().catch(() => {});
  document.removeEventListener('touchstart', unlockVideo);
}

if (video) {
  document.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
}
