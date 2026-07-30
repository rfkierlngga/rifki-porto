/* ==========================================================================
   MODAL — opens a detail view when a portfolio card is clicked
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const backdrop = document.querySelector('.modal-backdrop');
  if (!backdrop) return;

  const modalMedia = backdrop.querySelector('[data-modal-media]');
  const modalTitle = backdrop.querySelector('[data-modal-title]');
  const modalTag = backdrop.querySelector('[data-modal-tag]');
  const modalDesc = backdrop.querySelector('[data-modal-desc]');
  const closeBtn = backdrop.querySelector('.modal-close');

  const openModal = (card) => {
    const media = card.querySelector('svg');
    modalMedia.innerHTML = media ? media.outerHTML : '';
    modalTitle.textContent = card.getAttribute('data-title') || 'Untitled Work';
    modalTag.textContent = card.getAttribute('data-category') || '';
    modalDesc.textContent = card.getAttribute('data-desc') || '';
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.slide-card, .mason-item').forEach(card => {
    card.addEventListener('click', () => openModal(card));
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
