// =====================
// LIGHTBOX
// =====================
function openLightbox(src, pages) {
  const content = document.getElementById('lightbox-content');
  const list = pages && pages.length ? pages : [src];
  content.innerHTML = '';
  list.forEach(function (pageSrc, i) {
    const img = document.createElement('img');
    img.src = pageSrc;
    img.alt = list.length > 1 ? 'Page ' + (i + 1) : '';
    content.appendChild(img);
  });
  content.classList.toggle('multi', list.length > 1);
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
  content.scrollTop = 0;
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox when clicking outside image
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) closeLightbox();
});

// Close lightbox with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// =====================
// MORE PROJECTS TOGGLE
// =====================
// Cards are hidden by JS on load (progressive enhancement: without JS
// every project stays visible). Change this number to show more/fewer.
const PROJECTS_INITIALLY_VISIBLE = 4;

const moreProjectsBtn = document.getElementById('more-projects-btn');
const projectCards = Array.from(document.querySelectorAll('#projects .project-card'));
const extraProjectCards = projectCards.slice(PROJECTS_INITIALLY_VISIBLE);

if (moreProjectsBtn && extraProjectCards.length > 0) {
  const setExpanded = (expanded) => {
    extraProjectCards.forEach(card => {
      card.classList.toggle('hidden', !expanded);
      if (expanded) {
        card.removeAttribute('aria-hidden');
      } else {
        card.setAttribute('aria-hidden', 'true');
      }
    });
    moreProjectsBtn.setAttribute('aria-expanded', String(expanded));
    moreProjectsBtn.textContent = expanded
      ? 'Show Less ↑'
      : 'Show More Projects (+' + extraProjectCards.length + ') ↓';
  };

  setExpanded(false);
  moreProjectsBtn.addEventListener('click', function () {
    setExpanded(moreProjectsBtn.getAttribute('aria-expanded') !== 'true');
  });
} else if (moreProjectsBtn) {
  moreProjectsBtn.style.display = 'none';
}

// =====================
// SMOOTH SCROLL (fallback for older browsers)
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =====================
// ACTIVE NAV HIGHLIGHT
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#111';
      link.style.fontWeight = '600';
    } else {
      link.style.fontWeight = '400';
    }
  });
});

// =====================
// THEME TOGGLE (DARK MODE)
// =====================
const themeToggle = document.getElementById('theme-toggle');
const setThemeIcon = () => {
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
};

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.body.classList.add('dark');
}
setThemeIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  setThemeIcon();
});

// =====================
// BACK TO TOP
// =====================
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 300);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =====================
// REVEAL ON SCROLL
// =====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =====================
// AWARD SLIDESHOW
// =====================
document.querySelectorAll('[data-award-slideshow]').forEach(function (show) {
  const slides = Array.from(show.querySelectorAll('.award-slide'));
  const dots = Array.from(show.querySelectorAll('[data-award-dot]'));
  const prevBtn = show.querySelector('[data-award-prev]');
  const nextBtn = show.querySelector('[data-award-next]');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
      if (i === current) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  function startAuto() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () {
      if (!document.hidden) goTo(current + 1);
    }, 4000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function manualGoTo(index) {
    goTo(index);
    stopAuto();
    startAuto();
  }

  if (prevBtn) prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current - 1);
  });
  if (nextBtn) nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current + 1);
  });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function (e) {
      e.stopPropagation();
      manualGoTo(i);
    });
  });

  show.addEventListener('mouseenter', stopAuto);
  show.addEventListener('mouseleave', startAuto);
  show.addEventListener('focusin', stopAuto);
  show.addEventListener('focusout', startAuto);

  goTo(0);
  startAuto();
});

// =====================
// GALLERY SLIDESHOW
// =====================
document.querySelectorAll('[data-gallery-slideshow]').forEach(function (show) {
  const slides = Array.from(show.querySelectorAll('.gallery-slide'));
  const thumbs = Array.from(show.querySelectorAll('[data-gallery-thumb]'));
  const prevBtn = show.querySelector('[data-gallery-prev]');
  const nextBtn = show.querySelector('[data-gallery-next]');
  const stage = show.querySelector('[data-gallery-stage]');
  const captionEl = show.querySelector('[data-gallery-caption]');
  const counterEl = show.querySelector('[data-gallery-counter]');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle('is-active', i === current);
      if (i === current) {
        thumb.setAttribute('aria-current', 'true');
        // Keep the active thumbnail visible by scrolling only the thumb row,
        // never the page itself.
        const row = show.querySelector('.gallery-thumbs');
        if (row && typeof row.scrollTo === 'function') {
          const rowRect = row.getBoundingClientRect();
          const thumbRect = thumb.getBoundingClientRect();
          const delta = (thumbRect.left - rowRect.left) - (rowRect.width - thumbRect.width) / 2;
          row.scrollTo({ left: row.scrollLeft + delta, behavior: 'smooth' });
        }
      } else {
        thumb.removeAttribute('aria-current');
      }
    });
    if (captionEl) captionEl.textContent = slides[current].dataset.caption || '';
    if (counterEl) counterEl.textContent = (current + 1) + ' / ' + slides.length;
  }

  function startAuto() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () {
      if (!document.hidden) goTo(current + 1);
    }, 5000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function manualGoTo(index) {
    goTo(index);
    stopAuto();
    startAuto();
  }

  if (prevBtn) prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current - 1);
  });
  if (nextBtn) nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current + 1);
  });
  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () { manualGoTo(i); });
  });
  if (stage) stage.addEventListener('click', function () {
    openLightbox(slides[current].getAttribute('src'));
  });

  show.addEventListener('mouseenter', stopAuto);
  show.addEventListener('mouseleave', startAuto);
  show.addEventListener('focusin', stopAuto);
  show.addEventListener('focusout', startAuto);

  goTo(0);
  startAuto();
});