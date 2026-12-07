(() => {
  const hero = document.getElementById('hero-header');
  const bar = document.getElementById('sticky-bar');
  const links = [...bar.querySelectorAll('.section-nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let framePending = false;

  function syncNavigation() {
    framePending = false;
    const visible = hero.getBoundingClientRect().bottom <= 0;
    bar.classList.toggle('is-visible', visible);
    bar.inert = !visible;
    bar.setAttribute('aria-hidden', String(!visible));
    let active = -1;
    const activationLine = Math.max(80, window.innerHeight * 0.45);
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= activationLine) active = index;
    });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
    links.forEach((link, index) => {
      if (index === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleNavigation() {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(syncNavigation);
    }
  }
  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  window.addEventListener('pageshow', scheduleNavigation);
  window.addEventListener('load', scheduleNavigation);
  syncNavigation();

  const copy = document.getElementById('copy-bibtex');
  const label = copy.querySelector('span');
  const status = document.getElementById('copy-status');
  let resetCopy;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(resetCopy);
    const code = document.getElementById('bibtex-code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = 'Copied';
      status.textContent = 'BibTeX citation copied to the clipboard.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Selected';
      status.textContent = 'Automatic copying is unavailable. The citation is selected; press Command-C or Control-C to copy.';
    }
    resetCopy = setTimeout(() => { label.textContent = 'Copy'; status.textContent = ''; }, 2200);
  });

  const projectVideo = document.getElementById('video');
  const playProject = document.getElementById('play-project-video');
  projectVideo.controls = false;
  playProject.hidden = false;
  playProject.addEventListener('click', () => {
    projectVideo.controls = true;
    playProject.hidden = true;
    projectVideo.play().catch(() => { projectVideo.controls = true; });
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const demoVideos = [...document.querySelectorAll('.demo video')];
  const controlUpdates = demoVideos.map(video => {
    function updateControls() {
      // Touchscreens, paused videos, and keyboard users keep an accessible player.
      video.controls = !hover.matches || video.paused || motion.matches ||
        video.matches(':hover') || video.matches(':focus-visible');
    }
    ['pointerenter', 'pointerleave', 'focus', 'blur', 'play', 'pause'].forEach(event => {
      video.addEventListener(event, updateControls);
    });
    updateControls();
    return updateControls;
  });
  hover.addEventListener('change', () => controlUpdates.forEach(update => update()));
  function respectReducedMotion() {
    demoVideos.forEach(video => {
      video.autoplay = false;
      video.loop = !motion.matches;
      if (motion.matches) video.pause();
    });
    controlUpdates.forEach(update => update());
  }
  motion.addEventListener('change', respectReducedMotion);
  respectReducedMotion();
})();
