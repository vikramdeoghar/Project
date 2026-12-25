const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const contactEmail = 'vikramdeoghar@gmail.com';

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('#main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const message = document.querySelector('#form-message');
  const button = form.querySelector('button');
  const subject = `New coaching enquiry from ${formData.get('name')}`;
  const body = [
    `Name: ${formData.get('name')}`,
    `Email: ${formData.get('email')}`,
    `Mobile number: ${formData.get('mobile')}`,
    `Preparing for: ${formData.get('moment')}`
  ].join('\n');

  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  message.textContent = 'Your email app is opening with the enquiry details.';
  message.style.color = '#eb734b';
  button.innerHTML = 'Email prepared <span>✓</span>';
});





