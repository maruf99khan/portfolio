// MAIN INIT FILE — HERMES BUILD v1

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('DOMContentLoaded', () => {
  // === PRELOADER ===
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloader-bar');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
          preloader.style.display = 'none';
          document.body.style.overflow = 'auto';
          playHeroEntrance();
        }, 800);
      }, 400);
    }
    bar.style.width = Math.min(progress, 100) + '%';
  }, 120);

  document.body.style.overflow = 'hidden';

  // === NAV SCROLL BEHAVIOR ===
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  const sections = document.querySelectorAll('.chapter');
  const navDots = document.querySelectorAll('.nav__dot');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navDots.forEach(dot => {
          dot.classList.remove('active');
          if (dot.getAttribute('href') === '#' + id) {
            dot.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));

  initCursor();
  initHero();
  initMarquees();
  initScrollAnimations();
});

function initCursor() {}
function initHero() {}
function initMarquees() {}
function initScrollAnimations() {}

function playHeroEntrance() {
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('.hero__monogram', { opacity: 0.7, duration: 0.6, ease: 'power2.out' })
    .to('.hero__name-line', {
      y: 0, opacity: 1,
      duration: 1.2,
      stagger: 0.15,
      ease: 'power4.out',
    }, '-=0.2')
    .to('.hero__tagline', {
      opacity: 1, y: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.6')
    .to('.hero__card-stat', {
      opacity: 1, y: 0,
      duration: 0.7,
      ease: 'power2.out',
    }, '-=0.4')
    .to('.hero__scroll-hint', {
      opacity: 1,
      duration: 0.6,
    }, '-=0.3');
}
