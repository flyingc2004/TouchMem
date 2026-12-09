(() => {
  // Add uploaded filenames here (e.g. 'assets/demos/sim-piano.mp4') to auto-activate video slots:
  const UPLOADED_SLOT_VIDEOS = new Set([
    // 'assets/demos/sim-weight.mp4',
    // 'assets/demos/sim-roughness.mp4',
    // 'assets/demos/sim-hardness.mp4',
    // 'assets/demos/sim-compositional.mp4',
    // 'assets/demos/sim-piano.mp4',
    // 'assets/demos/sim-blind.mp4',
    // 'assets/demos/sim-strap.mp4',
    // 'assets/demos/lift-can.mp4',
  ]);

  document.querySelectorAll('.video-slot[data-slot-file]').forEach(slot => {
    const src = slot.getAttribute('data-slot-file');
    if (!UPLOADED_SLOT_VIDEOS.has(src)) return;
    const figure = slot.closest('.demo');
    const title = figure?.querySelector('h4')?.textContent || 'Task demonstration';
    const shell = document.createElement('div');
    shell.className = 'video-shell';
    shell.innerHTML =
      `<video class="demo-media" muted loop playsinline preload="metadata" width="960" height="540" aria-label="${title} demonstration">` +
      `<source src="${src}" type="video/mp4"></video>` +
      `<button class="video-pill" type="button" aria-label="Toggle video playback">Play</button>`;
    slot.replaceWith(shell);
    figure?.classList.remove('is-slot');
  });

  // Sticky top navigation & accurate scroll-spy across all sections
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
    const activationLine = Math.max(88, window.innerHeight * 0.42);
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= activationLine) active = index;
    });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = sections.length - 1;
    }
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

  // BibTeX one-click copy
  const copy = document.getElementById('copy-bibtex');
  if (copy) {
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
        status.textContent = 'Citation selected; press Command-C or Control-C to copy.';
      }
      resetCopy = setTimeout(() => { label.textContent = 'Copy'; status.textContent = ''; }, 2200);
    });
  }

  // Hero overview video overlay
  const projectVideo = document.getElementById('video');
  const playProject = document.getElementById('play-project-video');
  if (projectVideo && playProject) {
    projectVideo.controls = false;
    playProject.hidden = false;
    playProject.addEventListener('click', () => {
      projectVideo.controls = true;
      playProject.hidden = true;
      projectVideo.play().catch(() => { projectVideo.controls = true; });
    });
    projectVideo.addEventListener('ended', () => {
      projectVideo.controls = false;
      playProject.hidden = false;
    });
  }

  // Clean viewport smart-autoplay & click-to-toggle for silent demo clips
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const shells = [...document.querySelectorAll('.video-shell')];

  shells.forEach(shell => {
    const video = shell.querySelector('video');
    const pill = shell.querySelector('.video-pill');
    if (!video || !pill) return;
    video.controls = false;

    function syncPill() {
      pill.textContent = video.paused ? 'Play' : 'Pause';
      pill.setAttribute('aria-label', video.paused ? 'Play demonstration clip' : 'Pause demonstration clip');
    }

    function togglePlay(event) {
      event.preventDefault();
      if (video.paused) {
        video.dataset.userPaused = 'false';
        video.play().catch(() => {});
      } else {
        video.dataset.userPaused = 'true';
        video.pause();
      }
    }

    shell.addEventListener('click', togglePlay);
    video.addEventListener('play', syncPill);
    video.addEventListener('pause', syncPill);
    syncPill();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (motion.matches) return;
        if (entry.isIntersecting) {
          if (video.dataset.userPaused !== 'true') {
            video.play().catch(() => {});
          }
        } else if (!video.paused) {
          video.pause();
        }
      });
    }, { threshold: 0.45 });

    document.querySelectorAll('.video-shell video').forEach(video => observer.observe(video));
  }

  function respectReducedMotion() {
    document.querySelectorAll('.video-shell video').forEach(video => {
      video.loop = !motion.matches;
      if (motion.matches) video.pause();
    });
  }
  motion.addEventListener('change', respectReducedMotion);
  respectReducedMotion();

  // Figure lightbox modal
  const lightbox = document.getElementById('figure-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && typeof lightbox.showModal === 'function') {
    document.querySelectorAll('.zoomable-figure').forEach(anchor => {
      anchor.addEventListener('click', event => {
        event.preventDefault();
        const img = anchor.querySelector('img');
        lightboxImg.src = anchor.getAttribute('href');
        lightboxImg.alt = img ? img.alt : '';
        lightboxCaption.textContent = anchor.dataset.caption || '';
        lightbox.showModal();
      });
    });
    lightboxClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) lightbox.close();
    });
  }
})();
