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
const photoDialog = document.getElementById('photo-lightbox');
if (photoDialog) {
  const dialogImage = photoDialog.querySelector('img');
  const dialogCaption = photoDialog.querySelector('p');
  document.querySelectorAll('[data-lightbox]').forEach(button => {
    button.addEventListener('click', () => {
      dialogImage.src = button.querySelector('img').src;
      dialogImage.alt = button.querySelector('img').alt;
      dialogCaption.textContent = button.dataset.caption || '';
      photoDialog.showModal();
    });
  });
  photoDialog.querySelector('.lightbox-close').addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', event => {
    if (event.target === photoDialog) photoDialog.close();
  });
}
