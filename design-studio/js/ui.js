/* ============================================================
   UI CONTROLLERS
   ============================================================ */

let pickerState = { h: 340, s: 77, l: 54, a: 100 };

function initColorPicker() {
  const satLight = $('#satLight');
  const hueSlider = $('#hueSlider');
  const alphaSlider = $('#alphaSlider');
  if (!satLight) return;

  updatePickerUI();

  satLight.addEventListener('mousedown', e => {
    const move = ev => {
      const rect = satLight.getBoundingClientRect();
      const x = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      const y = clamp((ev.clientY - rect.top) / rect.height, 0, 1);
      pickerState.s = Math.round(x * 100);
      pickerState.l = Math.round((1 - y) * 100);
      syncFromPicker();
    };
    move(e);
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  });

  hueSlider.addEventListener('mousedown', e => {
    const move = ev => {
      const rect = hueSlider.getBoundingClientRect();
      const x = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      pickerState.h = Math.round(x * 360);
      syncFromPicker();
    };
    move(e);
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  });

  alphaSlider.addEventListener('mousedown', e => {
    const move = ev => {
      const rect = alphaSlider.getBoundingClientRect();
      const x = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      pickerState.a = Math.round(x * 100);
      syncFromPicker();
    };
    move(e);
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  });

  $('#hexInput')?.addEventListener('change', e => {
    let v = e.target.value.trim();
    if (!v.startsWith('#')) v = '#' + v;
    if (/^#[0-9A-Fa-f]{6}$/.test(v)) {
      const { r, g, b } = hexToRgb(v);
      const hsl = rgbToHsl(r, g, b);
      pickerState.h = hsl.h; pickerState.s = hsl.s; pickerState.l = hsl.l;
      syncFromPicker();
    }
  });

  ['rInput', 'gInput', 'bInput'].forEach(id => {
    $(`#${id}`)?.addEventListener('change', () => {
      const r = +$('#rInput').value, g = +$('#gInput').value, b = +$('#bInput').value;
      const hsl = rgbToHsl(r, g, b);
      pickerState.h = hsl.h; pickerState.s = hsl.s; pickerState.l = hsl.l;
      syncFromPicker();
    });
  });

  ['hInput', 'sInput', 'lInput'].forEach(id => {
    $(`#${id}`)?.addEventListener('change', () => {
      pickerState.h = +$('#hInput').value;
      pickerState.s = +$('#sInput').value;
      pickerState.l = +$('#lInput').value;
      syncFromPicker();
    });
  });

  $('#alphaInput')?.addEventListener('input', e => {
    pickerState.a = +e.target.value;
    $('#alphaValue').textContent = pickerState.a + '%';
    syncFromPicker();
  });

  $('#randomColorBtn')?.addEventListener('click', () => {
    const hex = randomVibrantHex();
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    pickerState = { h: hsl.h, s: hsl.s, l: hsl.l, a: 100 };
    syncFromPicker();
  });
}

function syncFromPicker() {
  const hex = hslToHex(pickerState.h, pickerState.s, pickerState.l);
  DesignState.colors.primary = hex;
  updatePickerUI();
  applyStateToDOM();
}

function updatePickerUI() {
  const { h, s, l, a } = pickerState;
  const hex = hslToHex(h, s, l);
  const { r, g, b } = hslToRgb(h, s, l);

  const satLight = $('#satLight');
  if (satLight) {
    satLight.style.backgroundColor = `hsl(${h}, 100%, 50%)`;
    const cursor = $('#satLightCursor');
    if (cursor) {
      cursor.style.left = s + '%';
      cursor.style.top = (100 - l) + '%';
    }
  }

  const hueCursor = $('#hueCursor');
  if (hueCursor) hueCursor.style.left = (h / 360 * 100) + '%';

  const alphaCursor = $('#alphaCursor');
  if (alphaCursor) alphaCursor.style.left = a + '%';

  const preview = $('#pickerPreview');
  if (preview) {
    preview.style.background = hex;
    preview.style.opacity = a / 100;
  }

  if ($('#hexInput')) $('#hexInput').value = hex;
  if ($('#rInput')) $('#rInput').value = r;
  if ($('#gInput')) $('#gInput').value = g;
  if ($('#bInput')) $('#bInput').value = b;
  if ($('#hInput')) $('#hInput').value = h;
  if ($('#sInput')) $('#sInput').value = s;
  if ($('#lInput')) $('#lInput').value = l;
  if ($('#alphaInput')) { $('#alphaInput').value = a; $('#alphaValue').textContent = a + '%'; }
}

const PALETTE_KEYS = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'accent', label: 'Accent' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'error', label: 'Error' },
  { key: 'info', label: 'Info' }
];

function renderPalette() {
  const grid = $('#paletteGrid');
  if (!grid) return;
  grid.innerHTML = '';
  PALETTE_KEYS.forEach(({ key, label }) => {
    const hex = DesignState.colors[key] || '#888';
    const scale = generateScale(hex);
    const card = document.createElement('div');
    card.className = 'color-card' + (DesignState.locked[key] ? ' locked' : '');
    card.innerHTML = `
      <div class="color-card-swatch" style="background:${hex}"></div>
      <div class="color-card-info">
        <div class="color-card-name">${label}</div>
        <div class="color-card-hex">${hex}</div>
        <div class="shade-strip">
          ${[50,100,200,300,400,500,600,700,800,900,950].map(n =>
            `<span style="background:${scale[n]}" title="${n}: ${scale[n]}"></span>`
          ).join('')}
        </div>
      </div>
    `;
    card.addEventListener('click', () => copyToClipboard(hex));
    card.addEventListener('contextmenu', e => {
      e.preventDefault();
      DesignState.locked[key] = !DesignState.locked[key];
      renderPalette();
      showToast(DesignState.locked[key] ? `Locked ${label}` : `Unlocked ${label}`);
    });
    grid.appendChild(card);
  });
}

function renderHarmony() {
  const preview = $('#harmonyPreview');
  if (!preview) return;
  const fn = HARMONY_FNS[DesignState.currentHarmony];
  if (!fn) return;
  const colors = fn(DesignState.colors.primary);
  preview.innerHTML = colors.map(c =>
    `<div class="harmony-swatch" style="background:${c}" data-hex="${c}"><span>${c}</span></div>`
  ).join('');
  preview.querySelectorAll('.harmony-swatch').forEach(el => {
    el.addEventListener('click', () => copyToClipboard(el.dataset.hex));
  });
}

function initHarmony() {
  $$('.harmony-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.harmony-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      DesignState.currentHarmony = tab.dataset.harmony;
      renderHarmony();
    });
  });
  $('#applyHarmonyBtn')?.addEventListener('click', () => {
    const fn = HARMONY_FNS[DesignState.currentHarmony];
    if (!fn) return;
    const colors = fn(DesignState.colors.primary);
    if (colors[1]) DesignState.colors.secondary = colors[1];
    if (colors[2]) DesignState.colors.accent = colors[2];
    applyStateToDOM();
    showToast('Harmony applied');
  });
  renderHarmony();
}

function initTypography() {
  $('#headingFontSelect')?.addEventListener('change', e => {
    DesignState.typography.heading = e.target.value;
    applyStateToDOM();
  });
  $('#bodyFontSelect')?.addEventListener('change', e => {
    DesignState.typography.body = e.target.value;
    applyStateToDOM();
  });
  $('#monoFontSelect')?.addEventListener('change', e => {
    DesignState.typography.mono = e.target.value;
    applyStateToDOM();
  });
  $('#headingWeight')?.addEventListener('input', e => {
    DesignState.typography.headingWeight = +e.target.value;
    $('#headingWeightVal').textContent = e.target.value;
    applyStateToDOM();
  });
  $('#bodySize')?.addEventListener('input', e => {
    DesignState.typography.bodySize = +e.target.value;
    $('#bodySizeVal').textContent = e.target.value + 'px';
    applyStateToDOM();
  });
  $('#lineHeight')?.addEventListener('input', e => {
    DesignState.typography.lineHeight = +e.target.value;
    $('#lineHeightVal').textContent = e.target.value;
    applyStateToDOM();
  });
  $('#letterSpacing')?.addEventListener('input', e => {
    DesignState.typography.letterSpacing = +e.target.value;
    $('#letterSpacingVal').textContent = e.target.value;
    applyStateToDOM();
  });
  $('#randomPairBtn')?.addEventListener('click', () => {
    const headings = ['Fraunces', 'Playfair Display', 'Space Grotesk', 'Outfit'];
    const bodies = ['Inter', 'DM Sans', 'Manrope', 'Outfit'];
    if (!DesignState.lockedFonts.heading) {
      DesignState.typography.heading = headings[Math.floor(Math.random() * headings.length)];
    }
    DesignState.typography.body = bodies[Math.floor(Math.random() * bodies.length)];
    applyStateToDOM();
    showToast('New font pairing');
  });
  $('#lockHeadingBtn')?.addEventListener('click', () => {
    DesignState.lockedFonts.heading = !DesignState.lockedFonts.heading;
    showToast(DesignState.lockedFonts.heading ? 'Heading locked' : 'Heading unlocked');
  });
}

function initGradient() {
  $$('.grad-type').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.grad-type').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      DesignState.gradient.type = btn.dataset.type;
      updateGradientCSS();
    });
  });
  $('#gradAngle')?.addEventListener('input', e => {
    DesignState.gradient.angle = +e.target.value;
    $('#gradAngleVal').textContent = e.target.value + '°';
    updateGradientCSS();
  });
  $('#copyGradCSS')?.addEventListener('click', () => {
    copyToClipboard($('#gradientCSS')?.textContent || '');
  });
  renderStops();
  $('#addStopBtn')?.addEventListener('click', () => {
    DesignState.gradient.stops.push({ color: randomVibrantHex(), pos: 50 });
    renderStops();
    updateGradientCSS();
  });
}

function renderStops() {
  const list = $('#stopsList');
  if (!list) return;
  list.innerHTML = '';
  DesignState.gradient.stops.forEach((stop, i) => {
    const el = document.createElement('div');
    el.className = 'stop-item';
    el.innerHTML = `
      <input type="color" value="${stop.color}" data-i="${i}" />
      <input type="number" value="${stop.pos}" min="0" max="100" data-i="${i}" class="pos-input" />
      <button class="btn btn-xs btn-ghost remove-stop" data-i="${i}">×</button>
    `;
    el.querySelector('input[type="color"]').addEventListener('input', e => {
      DesignState.gradient.stops[i].color = e.target.value;
      updateGradientCSS();
    });
    el.querySelector('.pos-input').addEventListener('change', e => {
      DesignState.gradient.stops[i].pos = +e.target.value;
      updateGradientCSS();
    });
    el.querySelector('.remove-stop').addEventListener('click', () => {
      if (DesignState.gradient.stops.length <= 2) return;
      DesignState.gradient.stops.splice(i, 1);
      renderStops();
      updateGradientCSS();
    });
    list.appendChild(el);
  });
}

function initShadow() {
  const map = {
    shadowX: 'x', shadowY: 'y', shadowBlur: 'blur',
    shadowSpread: 'spread', shadowOpacity: 'opacity'
  };
  Object.entries(map).forEach(([id, key]) => {
    $(`#${id}`)?.addEventListener('input', e => {
      DesignState.shadow[key] = +e.target.value;
      $(`#${id}Val`).textContent = e.target.value;
      updateShadowCSS();
    });
  });
  $('#shadowInset')?.addEventListener('change', e => {
    DesignState.shadow.inset = e.target.checked;
    updateShadowCSS();
  });
  $('#copyShadowCSS')?.addEventListener('click', () => {
    copyToClipboard($('#shadowCSS')?.textContent || '');
  });
}

function initRadiusSpacing() {
  $('#radiusBase')?.addEventListener('input', e => {
    DesignState.radius = +e.target.value;
    $('#radiusVal').textContent = e.target.value + 'px';
    applyStateToDOM();
    updateRadiusDemos();
  });
  updateRadiusDemos();
  renderSpacingScale();
}

function updateRadiusDemos() {
  const map = {
    none: 0, sm: Math.max(4, DesignState.radius - 6),
    md: DesignState.radius, lg: DesignState.radius + 4,
    xl: DesignState.radius + 10, full: 9999
  };
  $$('.radius-demo').forEach(el => {
    el.style.borderRadius = map[el.dataset.r] + 'px';
  });
}

function renderSpacingScale() {
  const el = $('#spacingScale');
  if (!el) return;
  const spaces = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120];
  el.innerHTML = spaces.map(s => `
    <div class="space-row">
      <span class="space-label">${s}px</span>
      <div class="space-bar" style="width:${Math.min(s * 2, 280)}px"></div>
    </div>
  `).join('');
}

function initNav() {
  const links = $$('.nav-link');
  const sections = links.map(l => $(l.getAttribute('href'))).filter(Boolean);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => observer.observe(s));

  const toggle = $('#mobileNavToggle');
  const mobileNav = $('#mobileNav');
  if (toggle && mobileNav) {
    const container = mobileNav.querySelector('.mobile-nav-links');
    container.innerHTML = links.map(l =>
      `<a href="${l.getAttribute('href')}" class="nav-link" data-section="${l.dataset.section}">${l.textContent}</a>`
    ).join('');
    toggle.addEventListener('click', () => mobileNav.classList.toggle('open'));
    container.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  $('#themeToggle')?.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    DesignState.theme = next;
  });
}

function initPresets() {
  $$('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyPreset(btn.dataset.preset);
    });
  });
  $('#randomizeBtn')?.addEventListener('click', randomizeDesign);
  $('#generateDesignBtn')?.addEventListener('click', randomizeDesign);
  $('#generatePaletteBtn')?.addEventListener('click', () => {
    if (!DesignState.locked.primary) DesignState.colors.primary = randomVibrantHex();
    if (!DesignState.locked.secondary) DesignState.colors.secondary = randomVibrantHex();
    if (!DesignState.locked.accent) DesignState.colors.accent = randomVibrantHex();
    applyStateToDOM();
    showToast('Palette generated');
  });
}

function initComponentDemos() {
  $$('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('open');
    });
  });
  $$('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

function renderTokens() {
  const code = $('#tokensCode');
  if (!code) return;
  const c = DesignState.colors;
  const t = DesignState.typography;
  code.textContent = `:root {
  /* Colors */
  --color-primary: ${c.primary};
  --color-secondary: ${c.secondary};
  --color-accent: ${c.accent};
  --color-success: ${c.success};
  --color-warning: ${c.warning};
  --color-error: ${c.error};
  --color-info: ${c.info};

  /* Typography */
  --font-heading: '${t.heading}', Georgia, serif;
  --font-body: '${t.body}', system-ui, sans-serif;
  --font-mono: '${t.mono}', monospace;
  --font-weight-heading: ${t.headingWeight};
  --font-size-body: ${t.bodySize}px;
  --line-height-body: ${t.lineHeight};

  /* Radius */
  --radius-base: ${DesignState.radius}px;

  /* Shadow */
  --shadow-custom: ${document.documentElement.style.getPropertyValue('--shadow-custom') || '0 8px 24px rgba(0,0,0,0.15)'};
}`;
}

function initTokens() {
  $$('.token-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.token-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTokens();
    });
  });
  $('#copyTokensBtn')?.addEventListener('click', () => {
    copyToClipboard($('#tokensCode')?.textContent || '');
  });
}
