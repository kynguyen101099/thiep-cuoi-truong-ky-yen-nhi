const timer = document.querySelector('#timer');
function updateCountdown() {
  const seconds = Math.max(0, Math.floor((Date.parse('2026-12-27T09:00:00+07:00') - Date.now()) / 1000));
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  timer.innerHTML = values.map((v,i) => '<div><strong>' + String(v).padStart(2,'0') + '</strong><small>' + ['ngày','giờ','phút','giây'][i] + '</small></div>').join('');
}
updateCountdown();
setInterval(updateCountdown, 1000);
const light = document.querySelector('#light');
document.querySelectorAll('[data-photo]').forEach(button => button.addEventListener('click', () => {
  light.querySelector('img').src = button.dataset.photo;
  light.showModal();
}));
light.querySelector('button').addEventListener('click', () => light.close());
light.addEventListener('click', event => { if (event.target === light) light.close(); });
