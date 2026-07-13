function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');

  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  const hoverTargets = document.querySelectorAll('a, button, .nav__dot');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });

  const cardTargets = document.querySelectorAll('.project-card');
  cardTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('on-card');
      cursor.classList.remove('expanded');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('on-card');
    });
  });

  if ('ontouchstart' in window) {
    cursor.style.display = 'none';
    dot.style.display = 'none';
  }
}
