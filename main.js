/*=============== MOBILE MENU ===============*/
const menu = document.getElementById('nav-menu');
document.getElementById('nav-toggle').addEventListener('click', () => menu.classList.add('show-menu'));
document.getElementById('nav-close').addEventListener('click', () => menu.classList.remove('show-menu'));
document.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => menu.classList.remove('show-menu')));

/*=============== HOME SPLIT TEXT ===============*/
try {
  const { animate, splitText, stagger } = anime;
  const { chars } = splitText('.home__name', { chars: { wrap: 'clip' } });
  animate(chars, { y: [{ to: ['100%', '0%'] }], duration: 700, ease: 'out(3)', delay: stagger(40) });
} catch (e) { /* anime.js blocked/offline: text just shows normally */ }

/*=============== SWIPER PROJECTS ===============*/
new Swiper('.projects__swiper', {
  slidesPerView: 1, spaceBetween: 24, grabCursor: true,
  pagination: { el: '.swiper-pagination', clickable: true },
  breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
});

/*=============== WORK TABS ===============*/
const tabBtns = document.querySelectorAll('.work__button');
const tabPanes = document.querySelectorAll('.work__data');
tabBtns.forEach(btn => btn.addEventListener('click', () => {
  tabPanes.forEach(p => p.classList.remove('work__show'));
  tabBtns.forEach(b => b.classList.remove('work__active'));
  document.querySelector(btn.dataset.target).classList.add('work__show');
  btn.classList.add('work__active');
}));

/*=============== SERVICES ACCORDION ===============*/
document.querySelectorAll('.services__header').forEach(h => h.addEventListener('click', () => {
  const card = h.parentElement, open = card.classList.toggle('open');
  h.setAttribute('aria-expanded', open);
}));

/*=============== TESTIMONIALS DUPLICATE CARDS (infinite scroll) ===============*/
const track = document.querySelector('.testimonials__track');
if (track) [...track.children].forEach(c => track.appendChild(c.cloneNode(true)));

/*=============== COPY EMAIL ===============*/
const copyBtn = document.getElementById('copy-email'), msg = document.getElementById('copy-msg');
copyBtn.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  try { await navigator.clipboard.writeText(email); msg.textContent = 'Email copied!'; }
  catch { msg.textContent = 'Copy failed — ' + email; }
  setTimeout(() => (msg.textContent = email), 2500);
});

/*=============== FOOTER YEAR ===============*/
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();
/*=============== SCROLL ACTIVE LINK ===============*/
const secs = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  secs.forEach(s => {
    const link = document.querySelector('.nav__link[href="#' + s.id + '"]');
    if (link) link.classList.toggle('active-link', y >= s.offsetTop && y < s.offsetTop + s.offsetHeight);
  });
});

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', e => { cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`; });
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('big'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
});

/*=============== SCROLL REVEAL ===============*/
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const sr = ScrollReveal({ origin: 'bottom', distance: '40px', duration: 1000, delay: 150 });
  sr.reveal('.home__img, .about__img, .section__title');
  sr.reveal('.about__data, .projects__container, .work__container, .services__card, .contact__data, .contact__info', { interval: 100 });
}
