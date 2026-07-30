/* ==========================================================================
   CURSOR — small lagging dot that scales up over interactive elements
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (!matchMedia('(hover: hover)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  Object.assign(dot.style, {
    position: 'fixed', top: '0', left: '0', width: '8px', height: '8px',
    borderRadius: '50%', background: 'var(--gold-soft, #d9bb7f)',
    pointerEvents: 'none', zIndex: '200', mixBlendMode: 'difference',
    transform: 'translate(-50%, -50%)', transition: 'width .25s, height .25s, opacity .25s',
    opacity: '0'
  });
  document.body.appendChild(dot);

  let mx = 0, my = 0, dx = 0, dy = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => dot.style.opacity = '0');

  const render = () => {
    dx += (mx - dx) * 0.2;
    dy += (my - dy) * 0.2;
    dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
    requestAnimationFrame(render);
  };
  render();

  document.querySelectorAll('a, button, .slide-card, .mason-item').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.style.width = '22px'; dot.style.height = '22px'; });
    el.addEventListener('mouseleave', () => { dot.style.width = '8px'; dot.style.height = '8px'; });
  });
});
