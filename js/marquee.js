function initMarquees() {
  const marquees = [
    { selector: '#marquee-1', speed: 60, direction: 1 },
    { selector: '#marquee-2', speed: 45, direction: -1 },
  ];

  marquees.forEach(({ selector, speed, direction }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    const inner = el.innerHTML;
    el.innerHTML = inner + inner + inner;

    const totalW = el.scrollWidth / 3;

    gsap.to(el, {
      x: direction > 0 ? -totalW : totalW,
      duration: totalW / speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % totalW * direction),
      },
    });
  });
}
