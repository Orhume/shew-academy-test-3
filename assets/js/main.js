
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
const y = document.querySelector('[data-year]');
if (y) y.textContent = new Date().getFullYear();

document.querySelectorAll('.mailto-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const recipient = form.dataset.recipient || 'shewacademy002@gmail.com';
    const subject = form.dataset.subject || 'SHEW Academy Enquiry';
    const fields = Array.from(form.elements).filter(el => el.name && !['submit','button'].includes(el.type));
    const body = fields.map(el => `${el.name}: ${el.value || ''}`).join('\n');
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const status = form.querySelector('.form-status');
    if (status) status.textContent = 'Opening your email app with your message. If it does not open, email shewacademy002@gmail.com directly.';
    window.location.href = mailto;
  });
});
