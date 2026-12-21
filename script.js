const screens = [...document.querySelectorAll('.screen')];
let current = 0;
const labels = ['Cover', 'Birthday letter', 'The girl I admire', 'Quarter 25'];
const pageCount = document.getElementById('pageCount');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
function showScreen(index) {
  current = Math.max(0, Math.min(index, screens.length - 1));
  screens.forEach((screen, i) => screen.classList.toggle('active', i === current));
  pageCount.textContent = labels[current];
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === screens.length - 1;
  nextBtn.textContent = current === 0 ? 'Open the book →' : current === screens.length - 1 ? 'The End ♥' : 'Turn the page →';
}
document.getElementById('openBook').addEventListener('click', () => showScreen(1));
prevBtn.addEventListener('click', () => showScreen(current - 1));
nextBtn.addEventListener('click', () => showScreen(current + 1));
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
document.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 65) showScreen(current + (dx < 0 ? 1 : -1));
}, {passive:true});
const voiceFile = document.getElementById('voiceFile');
const voicePlayer = document.getElementById('voicePlayer');
voiceFile.addEventListener('change', () => {
  const file = voiceFile.files && voiceFile.files[0];
  if (!file) return;
  voicePlayer.src = URL.createObjectURL(file);
  voicePlayer.hidden = false;
});
showScreen(0);
