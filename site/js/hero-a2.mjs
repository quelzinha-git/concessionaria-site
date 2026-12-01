import { HERO_MEDIA } from './hero-config.mjs?v=a2-1';

const section = document.querySelector('.hero-scroll');
const stage = document.querySelector('.hero-stage');
const lastFrame = document.querySelector('.hero-final');
const progressBar = document.querySelector('.hero-progress i');
const video = document.querySelector('#hero-video');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let progress = 0;
let scheduled = false;

export function scrollProgress(top, scrollDistance) {
  return Math.max(0, Math.min(1, -top / Math.max(1, scrollDistance)));
}

function seekVideo() {
  if (!video || !Number.isFinite(video.duration) || video.seeking) return;
  const target = progress * Math.max(0, video.duration - 0.04);
  if (Math.abs(video.currentTime - target) > 0.025) video.currentTime = target;
}

function render() {
  scheduled = false;
  if (!section || !stage) return;
  const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
  progress = reduceMotion.matches ? 0 : scrollProgress(section.getBoundingClientRect().top - navHeight, section.offsetHeight - stage.offsetHeight);
  // Temporary image-only preview. It is documented as pending the real video requirement.
  if (lastFrame) lastFrame.style.opacity = String(progress);
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
  section.dataset.progress = progress.toFixed(3);
  seekVideo();
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(render);
}

if (section) {
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  reduceMotion.addEventListener('change', schedule);
  if (video && HERO_MEDIA.videoUrl) {
    video.muted = true;
    video.src = new URL(HERO_MEDIA.videoUrl, import.meta.url).href;
    video.addEventListener('loadeddata', () => { video.classList.add('is-ready'); schedule(); });
    video.addEventListener('seeked', seekVideo);
    video.addEventListener('error', () => video.classList.remove('is-ready'));
  }
  schedule();
}
