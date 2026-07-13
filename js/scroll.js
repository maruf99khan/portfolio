function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // ===== CHAPTER TRANSITION: PINNED CURTAIN REVEAL =====
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#chapter-transition',
      pin: true,
      scrub: 1.5,
      start: 'top top',
      end: '+=250%',
    }
  });

  tl.to('.transition__curtain--left', { width: '20%', duration: 1, ease: 'power2.inOut' }, 0)
    .to('.transition__curtain--right', { width: '20%', duration: 1, ease: 'power2.inOut' }, 0)
    .to('.sig-path', { strokeDashoffset: 0, duration: 1.5, ease: 'power2.out' }, 0.5);

  // ===== CHAPTER STATEMENT: WORD REVEAL =====
  const words = document.querySelectorAll('#chapter-statement .word');

  gsap.to(words, {
    scrollTrigger: {
      trigger: '#chapter-statement',
      start: 'top 70%',
      end: 'top 20%',
      toggleActions: 'play none none reverse',
    },
    y: 0,
    opacity: 1,
    duration: 0.9,
    stagger: {
      each: 0.06,
      from: 'start',
    },
    ease: 'power3.out',
  });

  gsap.to('#chapter-statement .statement__sub', {
    scrollTrigger: {
      trigger: '#chapter-statement',
      start: 'top 40%',
      toggleActions: 'play none none reverse',
    },
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power2.out',
  });

  ScrollTrigger.create({
    trigger: '#chapter-statement',
    start: 'top center',
    end: 'bottom center',
    onEnter: () => gsap.to('body', { backgroundColor: '#080810', duration: 1, ease: 'power2.inOut' }),
    onLeave: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1, ease: 'power2.inOut' }),
    onEnterBack: () => gsap.to('body', { backgroundColor: '#080810', duration: 1, ease: 'power2.inOut' }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1, ease: 'power2.inOut' }),
  });

  // ===== CHAPTER GRIND: SCATTERED CARDS + COUNTER =====
  ScrollTrigger.create({
    trigger: '#chapter-grind',
    start: 'top center',
    end: 'bottom center',
    onEnter: () => gsap.to('body', { backgroundColor: '#0A1628', duration: 1, ease: 'power2.inOut' }),
    onLeave: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1, ease: 'power2.inOut' }),
    onEnterBack: () => gsap.to('body', { backgroundColor: '#0A1628', duration: 1, ease: 'power2.inOut' }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#080810', duration: 1, ease: 'power2.inOut' }),
  });

  gsap.to('#chapter-grind .grind__chapter-label', {
    scrollTrigger: { trigger: '#chapter-grind', start: 'top 80%' },
    opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
  });

  const grindCards = document.querySelectorAll('.grind__card');
  grindCards.forEach((card, i) => {
    gsap.to(card, {
      scrollTrigger: { trigger: '#chapter-grind', start: 'top 60%' },
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay: i * 0.18,
      ease: 'power3.out',
    });

    const speed = 0.05 + (i * 0.02);
    gsap.to(card, {
      scrollTrigger: {
        trigger: '#chapter-grind',
        start: 'top bottom',
        end: 'bottom top',
        scrub: speed * 8,
      },
      y: (i % 2 === 0) ? -30 : 30,
    });
  });

  const counterEl = document.getElementById('counter-problems');
  if (counterEl) {
    ScrollTrigger.create({
      trigger: '#stat-problems',
      start: 'top 80%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 575,
          duration: 2.5,
          ease: 'power2.out',
          onUpdate: () => { counterEl.textContent = Math.floor(obj.val) + '+'; },
        });
      },
    });
  }

  gsap.to('#chapter-grind .grind__quote', {
    scrollTrigger: { trigger: '#chapter-grind', start: 'top 30%' },
    opacity: 1, duration: 1.5, ease: 'power2.out',
  });

  // ===== CHAPTER RESEARCH =====
  ScrollTrigger.create({
    trigger: '#chapter-research',
    start: 'top center',
    end: 'bottom center',
    onEnter: () => gsap.to('body', { backgroundColor: '#060412', duration: 1.2 }),
    onLeave: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1.2 }),
    onEnterBack: () => gsap.to('body', { backgroundColor: '#060412', duration: 1.2 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#0A1628', duration: 1.2 }),
  });

  gsap.to('#chapter-research .research__chapter-label', {
    scrollTrigger: { trigger: '#chapter-research', start: 'top 80%' },
    opacity: 1, y: 0, duration: 0.8,
  });

  gsap.to('.research__project-name', {
    scrollTrigger: { trigger: '#chapter-research', start: 'top 70%' },
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
  });
  gsap.to('.research__sub', {
    scrollTrigger: { trigger: '#chapter-research', start: 'top 65%' },
    opacity: 1, duration: 0.8, delay: 0.2,
  });

  gsap.to('.research__arch-node', {
    scrollTrigger: { trigger: '.research__arch', start: 'top 75%' },
    opacity: 1, x: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out',
  });
  gsap.to('.research__arch-arrows, .research__arch-arrow-out', {
    scrollTrigger: { trigger: '.research__arch', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.4,
  });
  gsap.to('.research__arch-fusion', {
    scrollTrigger: { trigger: '.research__arch', start: 'top 70%' },
    opacity: 1, scale: 1, duration: 0.8, delay: 0.5, ease: 'power3.out',
  });
  gsap.to('.research__arch-output', {
    scrollTrigger: { trigger: '.research__arch', start: 'top 70%' },
    opacity: 1, duration: 0.8, delay: 0.7,
  });

  gsap.to('.research__target', {
    scrollTrigger: { trigger: '.research__target', start: 'top 85%' },
    opacity: 1, y: 0, duration: 0.8,
  });
  gsap.to('.research__pills', {
    scrollTrigger: { trigger: '.research__pills', start: 'top 85%' },
    opacity: 1, y: 0, duration: 0.8,
  });

  // ===== CHAPTER PROJECTS =====
  ScrollTrigger.create({
    trigger: '#chapter-projects',
    start: 'top center',
    end: 'bottom center',
    onEnter: () => gsap.to('body', { backgroundColor: '#030308', duration: 1 }),
    onLeave: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1 }),
    onEnterBack: () => gsap.to('body', { backgroundColor: '#030308', duration: 1 }),
    onLeaveBack: () => gsap.to('body', { backgroundColor: '#060412', duration: 1 }),
  });

  gsap.from('.projects__header', {
    scrollTrigger: { trigger: '#chapter-projects', start: 'top 70%' },
    y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
  });

  gsap.to('.project-card', {
    scrollTrigger: { trigger: '.projects__grid', start: 'top 75%' },
    opacity: 1, y: 0, duration: 0.8,
    stagger: { each: 0.15, from: 'start' },
    ease: 'power3.out',
  });

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotX = (-y / rect.height) * 8;
      const rotY = (x / rect.width) * 8;
      gsap.to(card, {
        rotationX: rotX, rotationY: rotY,
        transformPerspective: 800,
        duration: 0.4, ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' });
    });
  });

  // ===== CHAPTER CONTACT =====
  ScrollTrigger.create({
    trigger: '#chapter-contact',
    start: 'top center',
    onEnter: () => gsap.to('body', { backgroundColor: '#04050D', duration: 1.5 }),
  });

  gsap.from('.contact__word--white, .contact__word--cyan', {
    scrollTrigger: { trigger: '#chapter-contact', start: 'top 70%' },
    y: 60, opacity: 0, duration: 1.2,
    stagger: 0.15, ease: 'power3.out',
  });

  gsap.to('.contact__name-block, .contact__cta, .contact__links-grid, .contact__bottom', {
    scrollTrigger: { trigger: '#chapter-contact', start: 'top 50%' },
    opacity: 1, y: 0, duration: 1,
    stagger: 0.2, ease: 'power2.out',
  });
}
