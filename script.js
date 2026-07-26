const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
menuButton.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

document.querySelectorAll('.work').forEach(card => card.addEventListener('click', () => {
  const link = card.dataset.video;
  if (link && link !== '#') window.open(link, '_blank', 'noopener');
  else alert('Замените временную ссылку data-video на ссылку реального видео.');
}));

document.querySelectorAll('.work video').forEach(video => {
  const card = video.closest('.work');
  card.addEventListener('mouseenter', () => video.play().catch(() => {}));
  card.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});
