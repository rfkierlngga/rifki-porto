# Vesper — Dark Gothic Luxury Portfolio

A single-page graphic designer portfolio built with plain HTML5, CSS3, and
vanilla ES6 — no frameworks, no build step. Open `index.html` in a browser.

## Design direction

The brief asked to keep the reference's layout concept (floating lanyard,
Instagram phone mockup, portfolio tabs, portfolio slider, contact section,
premium spacing) while making the visual execution original. This version
diverges from the reference in a few deliberate ways:

- **Palette:** near-black ink with warm ivory text, violet as the primary
  accent, and an antiqued gold as a second accent for hairlines, seals, and
  ornament — rather than a pure purple/white duotone.
- **Signature element:** "The Sigil" — a slow-rotating occult seal ring with
  a breathing glow behind the floating ID card, standing in for a generic
  ambient blur.
- **Typography:** Cinzel for structural headings, Cormorant Garamond
  (italic) for the more intimate hero greeting and captions, Inter for body
  and UI text.
- **Motion:** CSS + IntersectionObserver scroll reveals, a mouse-reactive
  tilt on the ID card, drifting ember particles instead of generic floating
  dots, and a lagging cursor dot that expands over interactive elements.

## Structure

```
portfolio/
  index.html
  assets/
    css/
      style.css        design tokens, layout, components
      animation.css     loader, scroll-reveal, keyframes
      responsive.css    laptop / tablet / mobile breakpoints
    js/
      main.js           navbar, cursor glow, embers, parallax, reveal, ripple
      typing.js         typewriter effect for the hero role line
      counter.js        animated stat counters
      portfolio.js      tab filtering for the slider + masonry gallery
      slider.js         arrow + drag navigation for the portfolio slider
      modal.js          portfolio detail modal
      cursor.js         custom lagging cursor dot
```

## Notes / what's included vs. trimmed

All ten signature elements called out in the brief are implemented: the
floating lanyard card, the phone-mockup Instagram section, the six-category
portfolio tabs, the arrow-driven slider, the contact section with floating
testimonial cards, the dark gothic theme with violet/gold lighting,
glassmorphism panels, the animated grid background, hover effects, and
scroll/loader/typing/counter animation.

To keep the single response focused and dependency-free, the pricing table,
workflow timeline, and FAQ accordion sections from the original spec were
left out — the component patterns already in the CSS (`.service-card`,
`.tab-btn`, `.contact-link`) extend cleanly to those if you want them added
next. Portfolio and Instagram imagery are inline SVG placeholders — swap the
`<svg>` blocks in `index.html` for real photography/artwork when available.

GSAP, Lenis, and AOS were left out in favor of vanilla IntersectionObserver
and CSS transitions, to keep the demo self-contained and framework-free;
they can be dropped in via CDN and wired into `main.js` if you'd like
heavier scroll choreography.
