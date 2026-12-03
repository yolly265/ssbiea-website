// Mobile navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Full-screen achievement photo viewer. Delegated click handling is robust
// even if the gallery markup is changed or inserted after this script loads.
document.addEventListener('click', (event) => {
  const photoButton = event.target.closest('.achievement-image[data-lightbox]');
  if (!photoButton) return;

  event.preventDefault();
  const imagePath = photoButton.getAttribute('data-lightbox');
  if (!imagePath) return;

  const viewer = document.getElementById('photo-lightbox');
  if (!viewer) {
    window.open(imagePath, '_blank', 'noopener');
    return;
  }

  const viewerImage = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  if (!viewerImage) {
    window.open(imagePath, '_blank', 'noopener');
    return;
  }

  viewerImage.src = imagePath;
  viewerImage.alt = photoButton.querySelector('img')?.alt || 'Achievement photograph';
  if (caption) caption.textContent = photoButton.getAttribute('data-caption') || '';

  if (typeof viewer.showModal === 'function') {
    if (!viewer.open) viewer.showModal();
  } else {
    // Older browser fallback: open the original image directly.
    window.open(imagePath, '_blank', 'noopener');
  }
});

// Close control and tap-outside behavior.
const photoViewer = document.getElementById('photo-lightbox');
if (photoViewer) {
  const closeButton = photoViewer.querySelector('.lightbox-close');
  if (closeButton) closeButton.addEventListener('click', () => photoViewer.close());

  photoViewer.addEventListener('click', (event) => {
    if (event.target === photoViewer) photoViewer.close();
  });

  photoViewer.addEventListener('close', () => {
    const img = photoViewer.querySelector('img');
    const caption = photoViewer.querySelector('p');
    if (img) img.removeAttribute('src');
    if (caption) caption.textContent = '';
  });
}
