(function () {
  // 1. Password Gate (1515)
  const PASS = '1515';
  const STORAGE_KEY = 'casanova_priv_unlocked';
  const authGate = document.getElementById('authGate');
  const protectedContent = document.getElementById('protectedContent');
  const authForm = document.getElementById('authForm');
  const authInput = document.getElementById('authInput');
  const authError = document.getElementById('authError');

  function unlock() {
    if (authGate) authGate.classList.add('is-hidden');
    if (protectedContent) protectedContent.hidden = false;
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const urlKey = params.get('clave');
  let isUnlocked = false;
  try {
    isUnlocked = sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch (_) {}

  if (isUnlocked || urlKey === PASS) {
    unlock();
  } else if (authInput) {
    authInput.focus();
  }

  if (authForm) {
    authForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if ((authInput.value || '').trim() === PASS) {
        authError.textContent = '';
        unlock();
      } else {
        authError.textContent = 'Contraseña incorrecta. Inténtalo de nuevo.';
        authInput.value = '';
        authInput.focus();
      }
    });
  }

  // 2. Sticky header transition
  const header = document.getElementById('siteHeader');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  // 3. Lightbox gallery for La Sirenita
  const sirenitaPhotos = [
    { src: 'images/sirenita/sirenita-general.jpg', caption: 'La Sirenita · Vista general desde el sofá' },
    { src: 'images/sirenita/sirenita-dormitorio.jpg', caption: 'La Sirenita · Dormitorio con cama doble' },
    { src: 'images/sirenita/sirenita-cocina-1.jpg', caption: 'La Sirenita · Cocina completa desde el comedor' },
    { src: 'images/sirenita/sirenita-cocina-2.jpg', caption: 'La Sirenita · Cocina con ventana al jardín' },
    { src: 'images/sirenita/sirenita-comedor.jpg', caption: 'La Sirenita · Mesa de comedor con vistas al jardín' },
    { src: 'images/sirenita/sirenita-bano.jpg', caption: 'La Sirenita · Baño completo y privado' },
    { src: 'images/sirenita/sirenita-patio-1.jpg', caption: 'La Sirenita · Entrada al patio y terracita' },
    { src: 'images/sirenita/sirenita-patio-2.jpg', caption: 'La Sirenita · Terracita exterior' },
    { src: 'images/sirenita/sirenita-patio-montanas-1.jpg', caption: 'La Sirenita · Vistas a las montañas desde el patio' },
    { src: 'images/sirenita/sirenita-patio-montanas-2.jpg', caption: 'La Sirenita · Entorno y montañas del Montseny' }
  ];

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const btnClose = document.getElementById('lightboxClose');
  const btnPrev = document.getElementById('lightboxPrev');
  const btnNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function showPhoto(index) {
    currentIndex = (index + sirenitaPhotos.length) % sirenitaPhotos.length;
    const item = sirenitaPhotos[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = `${item.caption} (${currentIndex + 1} / ${sirenitaPhotos.length})`;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-lightbox-index'), 10) || 0;
      openLightbox(idx);
    });
  });

  if (btnClose) btnClose.addEventListener('click', closeLightbox);
  if (btnPrev) btnPrev.addEventListener('click', () => showPhoto(currentIndex - 1));
  if (btnNext) btnNext.addEventListener('click', () => showPhoto(currentIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
  });
})();
