const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
const navLinks = [...document.querySelectorAll('.nav a')];
const topButton = document.querySelector('.to-top');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('open');
  document.body.classList.remove('nav-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
  document.body.classList.toggle('nav-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const revealItems = document.querySelectorAll('.intro-grid, .about-stats, .project-card, .cap-grid, .timeline article, .contact-grid');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item, index) => {
    item.setAttribute('data-reveal', '');
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 90}ms`;
    revealObserver.observe(item);
  });
}

const projectArtwork = document.querySelectorAll('.project-art');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  projectArtwork.forEach((artwork) => {
    artwork.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = artwork.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      artwork.style.setProperty('--spot-x', `${x * 100}%`);
      artwork.style.setProperty('--spot-y', `${y * 100}%`);
      artwork.style.setProperty('--tilt-x', `${(x - 0.5) * 4}deg`);
      artwork.style.setProperty('--tilt-y', `${(0.5 - y) * 3}deg`);
    });
    artwork.addEventListener('pointerleave', () => {
      artwork.style.removeProperty('--spot-x');
      artwork.style.removeProperty('--spot-y');
      artwork.style.removeProperty('--tilt-x');
      artwork.style.removeProperty('--tilt-y');
    });
  });
}

const sections = [...document.querySelectorAll('main section[id]')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener('scroll', () => {
  topButton.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) {
    status.textContent = 'Please check the fields above and try again.';
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio hello from ${data.get('name')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  window.location.href = `mailto:sahanawk23@gmail.com?subject=${subject}&body=${body}`;
  status.textContent = 'Your email app should open with your message ready.';
});
