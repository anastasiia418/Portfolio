(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  const root = document.documentElement;
  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, label, summary';

  const orb = document.createElement('div');
  orb.className = 'cursor-orb';
  orb.setAttribute('aria-hidden', 'true');

  const halo = document.createElement('span');
  halo.className = 'cursor-orb__halo';

  const sphere = document.createElement('span');
  sphere.className = 'cursor-orb__sphere';

  orb.append(halo, sphere);
  document.body.appendChild(orb);
  root.classList.add('custom-cursor-active');

  let lastX = -200;
  let lastY = -200;
  let isVisible = false;
  let isHovering = false;
  let scrollCheckQueued = false;

  const setPosition = (x, y) => {
    orb.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const setHover = (target) => {
    const nextHover = Boolean(target && target.closest && target.closest(interactiveSelector));
    if (nextHover !== isHovering) {
      isHovering = nextHover;
      orb.classList.toggle('is-hovering', isHovering);
    }
  };

  const show = (x, y, target) => {
    lastX = x;
    lastY = y;
    setPosition(x, y);
    if (!isVisible) {
      isVisible = true;
      orb.classList.add('is-visible');
    }
    if (target) {
      setHover(target);
    }
  };

  const hide = () => {
    if (!isVisible) return;
    isVisible = false;
    isHovering = false;
    orb.classList.remove('is-visible', 'is-hovering', 'is-pressed');
  };

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const x = event.clientX;
    const y = event.clientY;
    if (isVisible && x === lastX && y === lastY) return;
    show(x, y, isVisible ? null : event.target);
  }, { passive: true, capture: true });

  window.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch') return;
    setHover(event.target);
  }, { passive: true, capture: true });

  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') return;
    show(event.clientX, event.clientY, event.target);
    orb.classList.add('is-pressed');
  }, { passive: true, capture: true });

  window.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'touch') return;
    orb.classList.remove('is-pressed');
  }, { passive: true, capture: true });

  window.addEventListener('pointercancel', () => {
    orb.classList.remove('is-pressed');
  }, { passive: true, capture: true });

  // Keep hover state accurate when elements scroll under a stationary cursor.
  window.addEventListener('scroll', () => {
    if (!isVisible || scrollCheckQueued) return;
    scrollCheckQueued = true;
    window.requestAnimationFrame(() => {
      scrollCheckQueued = false;
      if (!isVisible) return;
      setHover(document.elementFromPoint(lastX, lastY));
    });
  }, { passive: true, capture: true });

  root.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    hide();
  });

  window.addEventListener('blur', hide);
})();
