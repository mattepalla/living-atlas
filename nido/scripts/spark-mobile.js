const video = document.getElementById('spark-video');
const text  = document.getElementById('spark-text');

function unlockVideo() {
  video.play().catch(()=>{});
  video.style.opacity = 1;   // reveal first frame
  text.style.opacity  = 1;   // reveal text
  document.removeEventListener('touchstart', unlockVideo);
}

document.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
video.setAttribute('playsinline', '');
video.setAttribute('webkit-playsinline', '');
