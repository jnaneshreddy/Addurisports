// Initialize Vercel Analytics
import { inject } from '@vercel/analytics';
inject();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');
menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((item, index) => { item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`; revealObserver.observe(item); });

const sections = [...document.querySelectorAll('main section[id], header[id]')];
const navLinks = [...document.querySelectorAll('.site-nav a')];
const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); } }), { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach(section => activeObserver.observe(section));

if (!reducedMotion && matchMedia('(pointer:fine)').matches) {
  const heroBg = document.querySelector('.hero-bg');
  document.querySelector('.hero').addEventListener('pointermove', event => { const x = (event.clientX / innerWidth - .5) * 12; const y = (event.clientY / innerHeight - .5) * 8; heroBg.style.transform = `scale(1.045) translate(${x}px, ${y}px)`; });
  document.querySelector('.hero').addEventListener('pointerleave', () => heroBg.style.transform = 'scale(1.035)');
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', event => { const rect = card.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - .5; const y = (event.clientY - rect.top) / rect.height - .5; card.style.transform = `perspective(800px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-5px)`; });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
  addEventListener('scroll', () => { const y = Math.min(scrollY * .14, 55); document.querySelector('.hero-content').style.transform = `translateY(${-y}px)`; document.querySelector('.hero-content').style.opacity = String(Math.max(.15, 1 - scrollY / 650)); }, { passive: true });
}

const filterButtons = [...document.querySelectorAll('.filters button')];
const galleryItems = [...document.querySelectorAll('.gallery-item')];
filterButtons.forEach(button => button.addEventListener('click', () => { filterButtons.forEach(b => b.classList.remove('active')); button.classList.add('active'); galleryItems.forEach(item => item.classList.toggle('hidden', button.dataset.filter !== 'all' && item.dataset.category !== button.dataset.filter)); }));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
let currentImage = 0;
function showImage(index) { currentImage = (index + galleryItems.length) % galleryItems.length; lightboxImage.src = galleryItems[currentImage].dataset.image; lightboxImage.alt = galleryItems[currentImage].querySelector('img').alt; }
galleryItems.forEach((item, index) => item.addEventListener('click', () => { showImage(index); lightbox.showModal(); }));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentImage - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentImage + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') showImage(currentImage - 1); if (event.key === 'ArrowRight') showImage(currentImage + 1); });

const form = document.querySelector('.enquiry-form');
form.addEventListener('submit', event => {
  event.preventDefault(); let valid = true;
  form.querySelectorAll('[required], input[type=email]').forEach(field => { const error = field.parentElement.querySelector('.error'); if (!error) return; error.textContent = ''; if (field.required && !field.value.trim()) { error.textContent = 'This field is required.'; valid = false; } else if (field.type === 'email' && field.value && !field.validity.valid) { error.textContent = 'Enter a valid email address.'; valid = false; } else if (!field.validity.valid) { error.textContent = 'Check this value and try again.'; valid = false; } });
  const status = form.querySelector('.form-status'); if (!valid) { status.textContent = 'Please review the highlighted fields.'; status.className = 'form-status'; form.querySelector(':invalid')?.focus(); return; }
  const button = form.querySelector('.submit-button'); const original = button.innerHTML; button.disabled = true; button.textContent = 'Sending…'; status.textContent = '';
  setTimeout(() => { button.disabled = false; button.innerHTML = original; status.textContent = '✓ Thank you! Your enquiry has been received.'; status.className = 'form-status success'; form.reset(); }, 850);
});
form.querySelectorAll('input,select,textarea').forEach(field => field.addEventListener('input', () => { const error = field.parentElement.querySelector('.error'); if (error) error.textContent = ''; }));

document.querySelector('.subscribe').addEventListener('submit', event => { event.preventDefault(); const button = event.currentTarget.querySelector('button'); button.textContent = 'Subscribed ✓'; event.currentTarget.querySelector('input').value = ''; });
