// Active nav highlight (based on filename)
const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

document.querySelectorAll('.nav a, .mobileNav a').forEach(a => {
  const href = (a.getAttribute('href') || '').toLowerCase();
  if (href === path) a.setAttribute('aria-current', 'page');
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hasAttribute('hidden');

    if (isHidden) {
      mobileNav.removeAttribute('hidden');
    } else {
      mobileNav.setAttribute('hidden', '');
    }

    menuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Gallery filter (only on gallery page)
const pills = document.querySelectorAll('.pill');
const shots = document.querySelectorAll('.shot');

function applyGalleryFilter(filterTag) {
  if (!pills.length || !shots.length) return;

  pills.forEach(p => {
    const pillTag = p.dataset.tag;
    p.classList.toggle('is-active', pillTag === filterTag);
  });

  shots.forEach(s => {
    const tag = s.dataset.tag;
    const show = (filterTag === 'all') || (tag === filterTag);
    s.style.display = show ? '' : 'none';
  });
}

if (pills.length && shots.length) {
  pills.forEach(p => {
    p.addEventListener('click', () => {
      const filterTag = p.dataset.tag || 'all';
      applyGalleryFilter(filterTag);
    });
  });

  // Open gallery with preset filter from URL
  const params = new URLSearchParams(window.location.search);
  const tagFromUrl = params.get('tag');

  if (tagFromUrl) {
    applyGalleryFilter(tagFromUrl);
  } else {
    applyGalleryFilter('all');
  }
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');

function openLb(src, alt) {
  if (!lightbox || !lbImg) return;
  lbImg.src = src;
  lbImg.alt = alt || '';
  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLb() {
  if (!lightbox) return;
  lightbox.setAttribute('hidden', '');
  document.body.style.overflow = '';
  if (lbImg) lbImg.src = '';
}

if (shots.length) {
  shots.forEach(s => {
    const img = s.querySelector('img');
    if (!img) return;

    s.addEventListener('click', () => openLb(img.src, img.alt));
  });
}

if (lbClose) {
  lbClose.addEventListener('click', closeLb);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox && !lightbox.hasAttribute('hidden')) {
    closeLb();
  }
});