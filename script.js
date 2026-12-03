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
document.getElementById('year').textContent = new Date().getFullYear();


// Achievement photo lightbox
const photoLightbox = document.getElementById('photo-lightbox');
if (photoLightbox) {
  const lightboxImage = photoLightbox.querySelector('img');
  const lightboxCaption = photoLightbox.querySelector('p');
  const closeLightbox = photoLightbox.querySelector('.lightbox-close');

  document.querySelectorAll('[data-lightbox]').forEach(button => {
    button.addEventListener('click', () => {
      const imagePath = button.getAttribute('data-lightbox');
      const caption = button.getAttribute('data-caption') || '';
      lightboxImage.src = imagePath;
      lightboxImage.alt = caption || 'Enlarged achievement photograph';
      lightboxCaption.textContent = caption;

      if (typeof photoLightbox.showModal === 'function') {
        photoLightbox.showModal();
      } else {
        photoLightbox.setAttribute('open', '');
      }
    });
  });

  if (closeLightbox) {
    closeLightbox.addEventListener('click', () => photoLightbox.close());
  }

  photoLightbox.addEventListener('click', event => {
    if (event.target === photoLightbox) photoLightbox.close();
  });

  photoLightbox.addEventListener('close', () => {
    lightboxImage.src = '';
    lightboxCaption.textContent = '';
  });
}
