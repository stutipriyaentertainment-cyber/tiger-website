document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Speed gauge interactive controls (49 - 65 km/h)
  const speedNeedle = document.getElementById('speedNeedle');
  const speedReadoutValue = document.getElementById('speedReadoutValue');
  const speedArc = document.getElementById('speedArc');
  const btnLow = document.getElementById('btnBurstLow');
  const btnPeak = document.getElementById('btnBurstPeak');

  function setSpeed(kmh) {
    // Map 0..80 km/h -> -90..+90 deg
    const angle = -90 + (kmh / 80) * 180;
    if (speedNeedle) {
      speedNeedle.setAttribute('transform', `rotate(${angle.toFixed(1)} 150 150)`);
    }
    if (speedArc) {
      const totalLen = 377;
      const offset = totalLen - (kmh / 80) * totalLen;
      speedArc.setAttribute('stroke-dashoffset', offset.toFixed(0));
    }
    if (speedReadoutValue) {
      speedReadoutValue.textContent = String(kmh);
    }
  }

  setSpeed(58);
  btnLow?.addEventListener('click', () => setSpeed(49));
  btnPeak?.addEventListener('click', () => setSpeed(65));

  // Anatomy hotspots
  const hotspots = document.querySelectorAll('.hotspot');
  const hotspotTitle = document.getElementById('hotspotTitle');
  const hotspotDesc = document.getElementById('hotspotDesc');

  hotspots.forEach((spot) => {
    spot.addEventListener('click', () => {
      if (hotspotTitle) hotspotTitle.textContent = spot.dataset.title || '';
      if (hotspotDesc) hotspotDesc.textContent = spot.dataset.desc || '';
    });
  });

  // Gallery filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activeIndex = 0;

  function visibleItems() {
    return galleryItems.filter((item) => !item.classList.contains('hidden'));
  }

  function showLightbox(idx) {
    const items = visibleItems();
    if (!items.length || !lightbox || !lightboxImg || !lightboxCaption) return;
    activeIndex = (idx + items.length) % items.length;
    const item = items[activeIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('figcaption');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    const title = caption?.querySelector('strong')?.textContent || '';
    const sub = caption?.querySelector('span')?.textContent || '';
    lightboxCaption.textContent = title && sub ? `${title} — ${sub}` : (caption?.textContent || img.alt);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const idx = visibleItems().indexOf(item);
      if (idx >= 0) showLightbox(idx);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => showLightbox(activeIndex - 1));
  lightboxNext?.addEventListener('click', () => showLightbox(activeIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(activeIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(activeIndex + 1);
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
});
