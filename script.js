const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
reveals.forEach(el => observer.observe(el));

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const modal = document.getElementById('booking-modal');
document.querySelectorAll('.open-booking').forEach(btn => {
  btn.addEventListener('click', () => {
    modal.showModal();
    document.body.classList.add('modal-open');
  });
});
document.querySelector('.modal-close').addEventListener('click', () => {
  modal.close();
});
modal.addEventListener('close', () => document.body.classList.remove('modal-open'));
modal.addEventListener('click', (event) => {
  const rect = modal.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right ||
                  event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) modal.close();
});

const form = document.getElementById('booking-form');
const success = document.querySelector('.success-message');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.hidden = true;
  success.hidden = false;
});

const orb = document.querySelector('.cursor-orb');
window.addEventListener('pointermove', (event) => {
  orb.style.left = `${event.clientX}px`;
  orb.style.top = `${event.clientY}px`;
});
