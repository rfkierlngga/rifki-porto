/* ==========================================================================
   SLIDER — left/right arrow navigation for the portfolio slider
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.slider-track');
  const prev = document.querySelector('.arrow-btn.prev');
  const next = document.querySelector('.arrow-btn.next');
  if (!track || !prev || !next) return;

  const step = () => {
    const card = track.querySelector('.slide-card');
    return card ? card.getBoundingClientRect().width + 22 : 320;
  };

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  // Drag-to-scroll for mouse users
  let isDown = false, startX, scrollStart;
  track.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX;
    scrollStart = track.scrollLeft;
    track.style.cursor = 'grabbing';
  });
  window.addEventListener('mouseup', () => { isDown = false; track.style.cursor = ''; });
  window.addEventListener('mousemove', e => {
    if (!isDown) return;
    track.scrollLeft = scrollStart - (e.pageX - startX);
  });
});
