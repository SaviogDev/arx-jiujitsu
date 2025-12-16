// ===============================
// NAVBAR MOBILE - ARX JIU-JITSU
// ===============================

const toggle = document.querySelector('.navbar__toggle');
const menu = document.querySelector('.navbar__menu');
const links = document.querySelectorAll('.navbar__menu a');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}
