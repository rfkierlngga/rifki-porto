/* ==========================================================================
   PORTFOLIO — category tab filtering for slider + masonry gallery
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Slider tabs filter the slide-track --- */
  const sliderTabs = document.querySelectorAll('[data-slider-tabs] .tab-btn');
  const slides = document.querySelectorAll('.slide-card');

  sliderTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sliderTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.getAttribute('data-filter');

      slides.forEach(slide => {
        const match = category === 'all' || slide.getAttribute('data-category') === category;
        slide.style.display = match ? '' : 'none';
      });

      const track = document.querySelector('.slider-track');
      if (track) track.scrollTo({ left: 0, behavior: 'smooth' });
    });
  });

  /* --- Gallery tabs filter the masonry grid --- */
  const galleryTabs = document.querySelectorAll('[data-gallery-tabs] .tab-btn');
  const masonItems = document.querySelectorAll('.mason-item');

  galleryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      galleryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.getAttribute('data-filter');

      masonItems.forEach(item => {
        const match = category === 'all' || item.getAttribute('data-category') === category;
        item.classList.toggle('hide', !match);
      });
    });
  });

});
