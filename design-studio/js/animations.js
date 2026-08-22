/* ============================================================
   ANIMATION LAB + GSAP
   ============================================================ */

const ANIM_PRESETS = {
  fadeIn: { opacity: 0, y: 0 },
  slideUp: { opacity: 0, y: 40 },
  slideLeft: { opacity: 0, x: 40 },
  scale: { opacity: 0, scale: 0.7 },
  rotate: { opacity: 0, rotation: 15 },
  blur: { opacity: 0, filter: 'blur(10px)' },
  bounce: { opacity: 0, y: 40 },
  elastic: { opacity: 0, scale: 0.5 },
  stagger: { opacity: 0, y: 30 },
  reveal: { opacity: 0, y: 20 }
};

function initAnimations() {
  $$('.anim-item').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.anim-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      DesignState.animation.type = btn.dataset.anim;
      updateAnimCode();
    });
  });

  $('#animDuration')?.addEventListener('input', e => {
    DesignState.animation.duration = +e.target.value;
    $('#animDurVal').textContent = e.target.value + 's';
    updateAnimCode();
  });
  $('#animDelay')?.addEventListener('input', e => {
    DesignState.animation.delay = +e.target.value;
    $('#animDelayVal').textContent = e.target.value + 's';
    updateAnimCode();
  });
  $('#animEase')?.addEventListener('change', e => {
    DesignState.animation.ease = e.target.value;
    updateAnimCode();
  });

  $('#playAnimBtn')?.addEventListener('click', playAnimation);
  $('#copyAnimCode')?.addEventListener('click', () => {
    copyToClipboard($('#animCode')?.textContent || '');
  });

  updateAnimCode();
}

function playAnimation() {
  const target = $('#animTarget');
  if (!target || typeof gsap === 'undefined') return;
  const a = DesignState.animation;
  const from = ANIM_PRESETS[a.type] || ANIM_PRESETS.fadeIn;

  gsap.killTweensOf(target);
  gsap.fromTo(target, from, {
    opacity: 1, x: 0, y: 0, scale: 1, rotation: 0, filter: 'blur(0px)',
    duration: a.duration,
    delay: a.delay,
    ease: a.ease
  });
}

function updateAnimCode() {
  const a = DesignState.animation;
  const from = ANIM_PRESETS[a.type] || {};
  const props = Object.entries(from).map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`).join(', ');
  const code = `gsap.from('.element', {
  ${props},
  duration: ${a.duration},
  delay: ${a.delay},
  ease: '${a.ease}'
});`;
  const el = $('#animCode');
  if (el) el.textContent = code;
}

/* ---------- GSAP Section ---------- */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Scroll reveal cards
  gsap.utils.toArray('.reveal-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      duration: 0.7,
      delay: i * 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // Parallax layers
  gsap.to('.layer-1', {
    y: -40,
    ease: 'none',
    scrollTrigger: { trigger: '#parallaxBox', scrub: 1, start: 'top bottom', end: 'bottom top' }
  });
  gsap.to('.layer-2', {
    y: -70,
    ease: 'none',
    scrollTrigger: { trigger: '#parallaxBox', scrub: 1.5, start: 'top bottom', end: 'bottom top' }
  });
  gsap.to('.layer-3', {
    y: -100,
    ease: 'none',
    scrollTrigger: { trigger: '#parallaxBox', scrub: 2, start: 'top bottom', end: 'bottom top' }
  });

  // Magnetic button
  const magBtn = $('#magneticDemo');
  if (magBtn) {
    magBtn.addEventListener('mousemove', e => {
      const rect = magBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(magBtn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    magBtn.addEventListener('mouseleave', () => {
      gsap.to(magBtn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  }

  // Horizontal scroll
  const track = $('#hScrollTrack');
  if (track) {
    const panels = track.querySelectorAll('.h-scroll-panel');
    const totalWidth = panels.length * 300;
    gsap.to(track, {
      x: () => -(totalWidth - window.innerWidth * 0.6),
      ease: 'none',
      scrollTrigger: {
        trigger: '.horizontal-scroll-section',
        start: 'top 60%',
        end: () => '+=' + totalWidth,
        scrub: 1,
        pin: false
      }
    });
  }
}

/* ---------- Hero animations ---------- */
function initHeroAnimations() {
  if (typeof gsap === 'undefined' || prefersReducedMotion()) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.6 })
    .from('.title-line', { opacity: 0, y: 40, duration: 0.8, stagger: 0.12 }, '-=0.3')
    .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.5 }, '-=0.4')
    .from('.hero-desc', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
    .from('.hero-cta', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
    .from('.stat', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.3');

  // Floating cards
  gsap.from('.floating-card', {
    opacity: 0,
    y: 60,
    scale: 0.9,
    duration: 0.9,
    stagger: 0.15,
    delay: 0.6,
    ease: 'power3.out'
  });

  // Continuous float
  gsap.to('.card-1', { y: -12, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.card-2', { y: 10, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.3 });
  gsap.to('.card-3', { y: -8, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.6 });
  gsap.to('.card-4', { y: 14, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.2 });

  // Counter animation
  $$('.stat-value').forEach(el => {
    const target = +el.dataset.count;
    gsap.to(el, {
      innerText: target,
      duration: 1.5,
      delay: 1,
      snap: { innerText: 1 },
      ease: 'power2.out'
    });
  });

  // Magnetic buttons in hero
  $$('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/* ---------- Custom Cursor ---------- */
function initCursor() {
  if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;
  const cursor = $('#cursor');
  const follower = $('#cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  $$('a, button, .color-card, .export-card, .preset-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}
