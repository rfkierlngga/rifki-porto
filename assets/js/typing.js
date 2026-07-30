/* ==========================================================================
   TYPING — cycles through role phrases in the hero
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const el = document.querySelector('[data-typing]');
  if (!el) return;

  const phrases = JSON.parse(el.getAttribute('data-typing') || '[]');
  if (!phrases.length) return;

  const caret = document.createElement('span');
  caret.className = 'typing-caret';
  el.after(caret);

  let phraseIndex = 0, charIndex = 0, deleting = false;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  };

  tick();
});
