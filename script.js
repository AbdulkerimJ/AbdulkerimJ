// Mobile navigation.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
    navigation.classList.toggle('is-open', !open);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      navigation.classList.remove('is-open');
    });
  });
}

// Keep the footer year current.
const yearElement = document.querySelector('#current-year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Add your shareable Google Docs URL below to activate both resume links.
const RESUME_URL = 'ADD_YOUR_GOOGLE_DOCS_RESUME_URL_HERE';
document.querySelectorAll('[data-resume-link]').forEach((link) => {
  if (RESUME_URL.startsWith('https://docs.google.com/document/')) {
    link.href = RESUME_URL;
    link.removeAttribute('aria-disabled');
    const status = link.querySelector('small');
    if (status) status.textContent = '↗';
  } else {
    link.href = '#resume-note';
    link.setAttribute('aria-disabled', 'true');
    link.addEventListener('click', (event) => event.preventDefault());
  }
});
