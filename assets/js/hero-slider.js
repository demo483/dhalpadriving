/**
 * hero-slider.js
 * ---------------------------------------------------------------------------
 * Home page hero slideshow.
 *  - EDIT THE SLIDES in HERO_SLIDES below. `file` lives in assets/images/.
 *    Until the file exists, the slide shows the brand illustration (`art`).
 *  - `focus` is a CSS object-position: it chooses which part of a photo stays
 *    visible when the photo is cropped to the 4:3 slider (e.g. 'center 70%').
 *  - The "Watch video" button under the slider plays HERO_VIDEO (a YouTube video)
 *    inside the slider. The video is only downloaded when the visitor presses the
 *    button. Press it again ("Close video"), use the arrows/dots, or press Escape
 *    to go back to the photos. Change the video by editing `youtubeId`.
 *  - If the page is opened as a plain file (file://), YouTube cannot play embedded
 *    videos, so the player area explains how to run the site with start-website.bat.
 *  - Auto-advances every SLIDE_MS. Pauses on hover, focus, the pause button, and the
 *    whole time the video is open. Does not auto-advance when "reduce motion" is on.
 *  - Arrow keys work while the slideshow has focus.
 */
const HERO_VIDEO = {
  youtubeId: 'kTnJw7SqNJ0',          // https://www.youtube.com/watch?v=kTnJw7SqNJ0
  title: 'Dhalpa Driving Center'
};

const HERO_SLIDES = [
  { file: 'practice-ground-sunset.webp',  focus: 'center center', art: 'ground',  title: 'Dhalpa Driving Center', text: 'Training ground in Kirtipur.',          alt: 'Practice ground with traffic cones at sunset, with mountains behind' },
  { file: 'car-cream-maruti.webp',        focus: 'center 72%',    art: 'car',     title: 'Car training',          text: 'Steering, clutch and gear control.',    alt: 'Training car parked on the practice ground' },
  { file: 'bike-lesson-instructor.webp',  focus: 'center 80%',    art: 'bike',    title: 'Bike training',         text: 'Balance, braking and road confidence.', alt: 'An instructor guiding a learner on a training motorcycle' },
  { file: 'scooter-red.webp',             focus: 'center 72%',    art: 'scooter', title: 'Scooter training',      text: 'Easy scooter lessons for beginners.',   alt: 'Red training scooter on the practice ground' },
  { file: 'circle-track-riders.webp',     focus: 'center 62%',    art: 'ground',  title: 'Wide practice ground',  text: 'Plenty of space to learn the basics.',  alt: 'Learners riding around the circle practice track' }
];
const SLIDE_MS = 5500;

/**
 * Builds the markup for one photo slide.
 * @param {object} slide - Entry from HERO_SLIDES.
 * @param {number} index - Position in HERO_SLIDES.
 * @returns {string} HTML string.
 */
function heroSlideHTML(slide, index) {
  const focusStyle = slide.focus ? ` style="object-position:${escapeHtml(slide.focus)}"` : '';
  return `
    <figure class="hs-slide" data-slide aria-roledescription="slide" aria-label="${index + 1} of ${HERO_SLIDES.length}">
      ${DD_ART.svg(slide.art)}
      <img src="assets/images/${escapeHtml(slide.file)}" alt="${escapeHtml(slide.alt)}" ${index === 0 ? '' : 'loading="lazy"'} decoding="async"${focusStyle}>
      <figcaption class="hs-cap"><strong>${escapeHtml(slide.title)}</strong><span>${escapeHtml(slide.text)}</span></figcaption>
    </figure>`;
}

function initHeroSlider() {
  const root = document.querySelector('[data-hero-slider]');
  if (!root || !window.DD_ART) return;

  const viewport = root.querySelector('.hs-viewport');
  const dotsBox = root.querySelector('.hs-dots');
  const pauseBtn = root.querySelector('[data-hs-pause]');
  const watchBtn = root.querySelector('[data-hs-watch]');
  const watchLabel = root.querySelector('[data-hs-watch-label]');
  const watchLink = root.querySelector('[data-hs-watch-link]');
  let current = 0;
  let timer = null;
  let userPaused = PREFERS_REDUCED_MOTION;
  let videoOpen = false;   // true while the YouTube player is shown in the slider

  viewport.innerHTML = HERO_SLIDES.map(heroSlideHTML).join('');
  // A missing photo is removed so the illustration underneath stays visible.
  viewport.querySelectorAll('img').forEach((img) => img.addEventListener('error', () => img.remove(), { once: true }));

  dotsBox.innerHTML = HERO_SLIDES.map((s, i) =>
    `<button type="button" class="hs-dot" data-dot="${i}" aria-label="Show slide ${i + 1}: ${escapeHtml(s.title)}"></button>`).join('');

  const slides = [...viewport.querySelectorAll('[data-slide]')];
  const dots = [...dotsBox.querySelectorAll('.hs-dot')];

  // Fallback link shown while the video is open (for example if the video owner blocks embedding).
  if (watchLink) watchLink.href = youtubeWatchUrl(HERO_VIDEO.youtubeId);

  /** Removes the YouTube player (this also stops the video) and brings the photos back. */
  function closeVideo() {
    if (!videoOpen) return;
    viewport.querySelector('.hs-video-frame')?.remove();
    viewport.classList.remove('has-video');     
    watchBtn.classList.remove('is-open');
    watchLabel.textContent = 'Watch video';
    if (watchLink) watchLink.hidden = true;
  }

  /**
   * Loads the YouTube embed over the slider. The iframe attributes follow YouTube's
   * standard embed code. Auto-advance stays off while the video is open.
   */
  function openVideo() {
    if (videoOpen) return;
    stop();
    const frame = document.createElement('div');
    frame.className = 'hs-video-frame';

    if (OPENED_AS_FILE) {
      // Opened from a folder (file://): YouTube refuses to play embedded videos here, so explain
      // what to do right where the video would be. (On a web address this branch never runs.)
      frame.innerHTML = `<div class="hs-video-notice">
          <p><strong>The video can't play when the page is opened from a folder.</strong></p>
          <p>Double-click <b>start-website.bat</b> in the project folder and it will play right here.</p>
          <a class="btn btn-primary" href="${youtubeWatchUrl(HERO_VIDEO.youtubeId)}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
        </div>`;
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(HERO_VIDEO.youtubeId)}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = HERO_VIDEO.title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      viewport.classList.add('has-video'); 
    }

    viewport.appendChild(frame);
    videoOpen = true;
    watchBtn.classList.add('is-open');
    watchLabel.textContent = 'Close video';
    if (watchLink && !OPENED_AS_FILE) watchLink.hidden = false;
  }

  function show(index) {
    closeVideo();   // moving to another slide always stops the video
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      if (i === current) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });
  }
  function stop() { clearTimeout(timer); timer = null; }
  function start() {
    stop();
    if (userPaused || videoOpen || slides.length < 2) return;
    timer = setTimeout(() => { show(current + 1); start(); }, SLIDE_MS);
  }
  function setPaused(paused) {
    userPaused = paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    viewport.setAttribute('aria-live', paused ? 'polite' : 'off');
    start();
  }

  root.querySelector('[data-hs-prev]').addEventListener('click', () => { show(current - 1); start(); });
  root.querySelector('[data-hs-next]').addEventListener('click', () => { show(current + 1); start(); });
  dotsBox.addEventListener('click', (e) => { const d = e.target.closest('[data-dot]'); if (d) { show(Number(d.dataset.dot)); start(); } });
  pauseBtn.addEventListener('click', () => setPaused(!userPaused));
  watchBtn.addEventListener('click', () => { if (videoOpen) { closeVideo(); start(); } else openVideo(); });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { show(current + 1); start(); }
    if (e.key === 'ArrowLeft') { show(current - 1); start(); }
    if (e.key === 'Escape' && videoOpen) { closeVideo(); watchBtn.focus(); }
  });

  show(0);
  setPaused(userPaused);
}

document.addEventListener('DOMContentLoaded', initHeroSlider);
