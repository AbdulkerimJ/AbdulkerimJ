// Lets the CSS collapse the menu only when JavaScript is available
document.documentElement.classList.add('js');

const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
}

toggle.addEventListener('click', () => setMenu(!isOpen()));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen()) {
    setMenu(false);
    toggle.focus();
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
