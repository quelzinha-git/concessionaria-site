/* Quadros extraídos do MP4: a rolagem determina diretamente a imagem exibida.
 * Script clássico para funcionar sem depender de imports ES Modules da Hero. */
(() => {
  'use strict';
  const section = document.querySelector('.hero-scroll');
  const stage = document.querySelector('.hero-stage');
  const canvas = document.querySelector('#hero-sequence');
  const toggle = document.querySelector('#hero-motion-toggle');
  const status = document.querySelector('#hero-motion-status');
  const bar = document.querySelector('.hero-progress i');
  if (!section || !stage || !canvas || !toggle) return;

  const context = canvas.getContext('2d', { alpha: false });
  if (!context) {
    toggle.hidden = true;
    status.textContent = 'Seu navegador não pôde exibir a animação.';
    status.hidden = false;
    return;
  }
  status.textContent = 'Carregando animação...';
  status.hidden = false;
  const frameCount = Number(section.dataset.frameCount);
  const frameBase = section.dataset.frameBase;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cache = new Map();
  const CACHE_LIMIT = 24;
  let enabled = !motionPreference.matches;
  let userChoseMotion = false;
  let requestedFrame = 0;
  let displayedFrame = -1;
  let pending = false;

  function updateMotionState() {
    document.body.classList.toggle('hero-motion-enabled', enabled);
    document.body.classList.toggle('hero-motion-paused', !enabled);
    toggle.textContent = enabled ? 'Pausar animação' : 'Ativar animação';
    toggle.setAttribute('aria-pressed', String(enabled));
    section.dataset.motion = enabled ? 'enabled' : 'paused';
  }

  function pruneCache() {
    if (cache.size <= CACHE_LIMIT) return;
    const farthest = [...cache.keys()].sort((a, b) => Math.abs(b - requestedFrame) - Math.abs(a - requestedFrame));
    for (const index of farthest) {
      if (cache.size <= CACHE_LIMIT) break;
      if (index === requestedFrame || index === displayedFrame) continue;
      const entry = cache.get(index);
      entry.image.onload = null;
      entry.image.onerror = null;
      cache.delete(index);
    }
  }

  function paintAvailableFrame() {
    const available = [...cache.entries()]
      .filter(([, entry]) => entry.loaded)
      .sort(([a], [b]) => Math.abs(a - requestedFrame) - Math.abs(b - requestedFrame));
    if (!available.length) return;
    const [index, entry] = available[0];
    if (index !== displayedFrame) {
      context.drawImage(entry.image, 0, 0, canvas.width, canvas.height);
      displayedFrame = index;
      canvas.dataset.frame = String(index);
    }
    canvas.classList.add('is-ready');
    section.dataset.mediaState = 'ready';
    if (index === requestedFrame) status.hidden = true;
  }

  function loadFrame(index) {
    if (index < 0 || index >= frameCount || cache.has(index)) return;
    const image = new Image();
    image.decoding = 'async';
    const entry = { image, loaded: false };
    cache.set(index, entry);
    image.onload = () => {
      entry.loaded = true;
      paintAvailableFrame();
      pruneCache();
    };
    image.onerror = () => {
      cache.delete(index);
      if (index === requestedFrame) {
        section.dataset.mediaState = 'error';
        status.textContent = 'A animação não carregou. Recarregue a página.';
        status.hidden = false;
      }
    };
    image.src = `${frameBase}frame-${String(index).padStart(3, '0')}.webp`;
  }

  function render() {
    pending = false;
    const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
    const top = section.getBoundingClientRect().top - navHeight;
    const distance = Math.max(1, section.offsetHeight - stage.offsetHeight);
    const progress = enabled ? Math.max(0, Math.min(1, -top / distance)) : 0;
    requestedFrame = Math.round(progress * (frameCount - 1));
    section.dataset.progress = progress.toFixed(3);
    section.dataset.requestedFrame = String(requestedFrame);
    if (bar) bar.style.transform = `scaleX(${progress})`;
    loadFrame(requestedFrame);
    for (let offset = 1; offset <= 4; offset += 1) {
      loadFrame(requestedFrame + offset);
      loadFrame(requestedFrame - offset);
    }
    paintAvailableFrame();
    pruneCache();
  }

  function schedule() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(render);
  }

  toggle.addEventListener('click', () => {
    userChoseMotion = true;
    enabled = !enabled;
    updateMotionState();
    schedule();
  });
  motionPreference.addEventListener('change', () => {
    if (userChoseMotion) return;
    enabled = !motionPreference.matches;
    updateMotionState();
    schedule();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  document.addEventListener('scroll', schedule, { passive: true, capture: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  updateMotionState();
  loadFrame(0);
  schedule();
})();
