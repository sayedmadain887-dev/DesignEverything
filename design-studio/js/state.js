/* ============================================================
   GLOBAL DESIGN SYSTEM STATE
   ============================================================ */

const DesignState = {
  colors: {
    primary: '#E4306B',
    secondary: '#6366F1',
    accent: '#F59E0B',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    background: '#0A0A0B',
    surface: '#111113',
    card: '#161618',
    text: '#FAFAFA',
    muted: '#A1A1AA',
    border: '#27272A'
  },
  locked: {
    primary: false,
    secondary: false,
    accent: false
  },
  typography: {
    heading: 'Fraunces',
    body: 'Inter',
    mono: 'JetBrains Mono',
    headingWeight: 600,
    bodySize: 16,
    lineHeight: 1.6,
    letterSpacing: 0
  },
  radius: 12,
  shadow: {
    x: 0, y: 8, blur: 24, spread: 0, opacity: 0.15, inset: false, color: '#000000'
  },
  gradient: {
    type: 'linear',
    angle: 135,
    stops: [
      { color: '#E4306B', pos: 0 },
      { color: '#6366F1', pos: 100 }
    ]
  },
  animation: {
    type: 'fadeIn',
    duration: 0.6,
    delay: 0,
    ease: 'power2.out'
  },
  currentHarmony: 'complementary',
  currentPage: 'home',
  device: 'desktop',
  theme: 'dark',
  lockedFonts: { heading: false }
};

/* ---------- Presets ---------- */
const PRESETS = {
  default: {
    colors: { primary: '#E4306B', secondary: '#6366F1', accent: '#F59E0B' },
    typography: { heading: 'Fraunces', body: 'Inter', headingWeight: 600 },
    radius: 12
  },
  luxury: {
    colors: { primary: '#C9A962', secondary: '#8B7355', accent: '#D4AF37' },
    typography: { heading: 'Playfair Display', body: 'DM Sans', headingWeight: 500 },
    radius: 4
  },
  tech: {
    colors: { primary: '#00F0FF', secondary: '#7B61FF', accent: '#00FF88' },
    typography: { heading: 'Space Grotesk', body: 'Inter', headingWeight: 600 },
    radius: 8
  },
  corporate: {
    colors: { primary: '#2563EB', secondary: '#1E40AF', accent: '#3B82F6' },
    typography: { heading: 'Inter', body: 'Inter', headingWeight: 600 },
    radius: 8
  },
  editorial: {
    colors: { primary: '#1A1A1A', secondary: '#E63946', accent: '#F4A261' },
    typography: { heading: 'Playfair Display', body: 'DM Sans', headingWeight: 700 },
    radius: 2
  },
  minimal: {
    colors: { primary: '#18181B', secondary: '#71717A', accent: '#A1A1AA' },
    typography: { heading: 'Inter', body: 'Inter', headingWeight: 500 },
    radius: 6
  },
  creative: {
    colors: { primary: '#FF3D00', secondary: '#FFD600', accent: '#00E5FF' },
    typography: { heading: 'Outfit', body: 'Manrope', headingWeight: 700 },
    radius: 20
  },
  saas: {
    colors: { primary: '#6366F1', secondary: '#8B5CF6', accent: '#22D3EE' },
    typography: { heading: 'Inter', body: 'Inter', headingWeight: 600 },
    radius: 10
  },
  medical: {
    colors: { primary: '#0D9488', secondary: '#0F766E', accent: '#14B8A6' },
    typography: { heading: 'Manrope', body: 'Inter', headingWeight: 600 },
    radius: 12
  },
  ecommerce: {
    colors: { primary: '#E11D48', secondary: '#BE123C', accent: '#FB7185' },
    typography: { heading: 'Outfit', body: 'Inter', headingWeight: 700 },
    radius: 12
  }
};

function applyPreset(name) {
  const p = PRESETS[name];
  if (!p) return;
  if (p.colors) {
    Object.assign(DesignState.colors, p.colors);
  }
  if (p.typography) {
    Object.assign(DesignState.typography, p.typography);
  }
  if (p.radius !== undefined) DesignState.radius = p.radius;
  applyStateToDOM();
  showToast(`Applied "${name}" preset`);
}

function randomizeDesign() {
  if (!DesignState.locked.primary) {
    DesignState.colors.primary = randomVibrantHex();
  }
  if (!DesignState.locked.secondary) {
    DesignState.colors.secondary = randomVibrantHex();
  }
  if (!DesignState.locked.accent) {
    DesignState.colors.accent = randomVibrantHex();
  }
  if (!DesignState.lockedFonts.heading) {
    const headings = ['Fraunces', 'Playfair Display', 'Space Grotesk', 'Outfit', 'Inter'];
    DesignState.typography.heading = headings[Math.floor(Math.random() * headings.length)];
  }
  const bodies = ['Inter', 'DM Sans', 'Manrope', 'Outfit'];
  DesignState.typography.body = bodies[Math.floor(Math.random() * bodies.length)];
  DesignState.radius = [4, 6, 8, 10, 12, 16, 20][Math.floor(Math.random() * 7)];
  DesignState.shadow.y = 4 + Math.floor(Math.random() * 16);
  DesignState.shadow.blur = 12 + Math.floor(Math.random() * 30);
  DesignState.shadow.opacity = 0.08 + Math.random() * 0.2;
  applyStateToDOM();
  showToast('Design randomized');
}

function applyStateToDOM() {
  const root = document.documentElement;
  const c = DesignState.colors;
  const t = DesignState.typography;
  const s = DesignState.shadow;

  root.style.setProperty('--color-primary', c.primary);
  root.style.setProperty('--color-primary-hover', adjustBrightness(c.primary, -12));
  root.style.setProperty('--color-secondary', c.secondary);
  root.style.setProperty('--color-accent', c.accent);
  root.style.setProperty('--color-success', c.success);
  root.style.setProperty('--color-warning', c.warning);
  root.style.setProperty('--color-error', c.error);
  root.style.setProperty('--color-info', c.info);

  // Generate primary scale
  const scale = generateScale(c.primary);
  Object.entries(scale).forEach(([k, v]) => {
    root.style.setProperty(`--primary-${k}`, v);
  });

  root.style.setProperty('--font-heading', `'${t.heading}', Georgia, serif`);
  root.style.setProperty('--font-body', `'${t.body}', system-ui, sans-serif`);
  root.style.setProperty('--font-mono', `'${t.mono}', ui-monospace, monospace`);
  root.style.setProperty('--font-weight-heading', t.headingWeight);
  root.style.setProperty('--font-size-body', t.bodySize + 'px');
  root.style.setProperty('--line-height-body', t.lineHeight);
  root.style.setProperty('--letter-spacing-body', t.letterSpacing + 'em');

  root.style.setProperty('--radius-base', DesignState.radius + 'px');
  root.style.setProperty('--radius-md', Math.max(4, DesignState.radius - 2) + 'px');
  root.style.setProperty('--radius-lg', DesignState.radius + 2 + 'px');
  root.style.setProperty('--radius-xl', DesignState.radius + 8 + 'px');

  const inset = s.inset ? 'inset ' : '';
  const shadowStr = `${inset}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px rgba(0,0,0,${s.opacity})`;
  root.style.setProperty('--shadow-custom', shadowStr);

  // Gradient
  updateGradientCSS();

  // Preview website theme — derived from selected colors so EVERYTHING changes
  applyPreviewTheme(c.primary, c.secondary);

  // Update UI controls to match state
  syncControlsFromState();

  // Update preview
  if (typeof renderPreview === 'function') renderPreview();

  // Update palette display
  if (typeof renderPalette === 'function') renderPalette();

  // Update tokens panel
  if (typeof renderTokens === 'function') renderTokens();
}

/**
 * Build a full coherent theme for the Live Website Preview
 * from the current primary/secondary so the whole mini-site
 * (bg, surfaces, text, borders, cards) changes with the palette.
 */
function applyPreviewTheme(primaryHex, secondaryHex) {
  const root = document.documentElement;
  const { r, g, b } = hexToRgb(primaryHex);
  const hsl = rgbToHsl(r, g, b);

  // Light, tinted neutrals based on primary hue
  // so the site feels "of" that color family
  const bg = hslToHex(hsl.h, Math.min(12, hsl.s * 0.15), 97);
  const surface = hslToHex(hsl.h, Math.min(10, hsl.s * 0.12), 100);
  const surface2 = hslToHex(hsl.h, Math.min(14, hsl.s * 0.18), 94);
  const border = hslToHex(hsl.h, Math.min(16, hsl.s * 0.2), 88);
  const text = hslToHex(hsl.h, Math.min(20, hsl.s * 0.25), 12);
  const muted = hslToHex(hsl.h, Math.min(12, hsl.s * 0.15), 42);

  root.style.setProperty('--pv-bg', bg);
  root.style.setProperty('--pv-surface', surface);
  root.style.setProperty('--pv-surface-2', surface2);
  root.style.setProperty('--pv-border', border);
  root.style.setProperty('--pv-text', text);
  root.style.setProperty('--pv-muted', muted);
  root.style.setProperty('--pv-hero-bg', `linear-gradient(180deg, ${surface} 0%, ${bg} 100%)`);

  // Also keep studio surface tokens in sync if needed for components in preview context
  // (preview is independent but shares primary/secondary/fonts/radius/shadow)
}

function adjustBrightness(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(
    clamp(r + amount, 0, 255),
    clamp(g + amount, 0, 255),
    clamp(b + amount, 0, 255)
  );
}

function updateGradientCSS() {
  const g = DesignState.gradient;
  const stops = g.stops.map(s => `${s.color} ${s.pos}%`).join(', ');
  let css;
  if (g.type === 'linear') {
    css = `linear-gradient(${g.angle}deg, ${stops})`;
  } else if (g.type === 'radial') {
    css = `radial-gradient(circle, ${stops})`;
  } else {
    css = `conic-gradient(from ${g.angle}deg, ${stops})`;
  }
  document.documentElement.style.setProperty('--gradient-primary', css);
  const preview = $('#gradientPreview');
  if (preview) preview.style.background = css;
  const codeEl = $('#gradientCSS');
  if (codeEl) codeEl.textContent = `background: ${css};`;
}

function syncControlsFromState() {
  // Color inputs
  const hex = $('#hexInput');
  if (hex) hex.value = DesignState.colors.primary;

  // Fonts
  const hf = $('#headingFontSelect');
  if (hf) hf.value = DesignState.typography.heading;
  const bf = $('#bodyFontSelect');
  if (bf) bf.value = DesignState.typography.body;

  // Radius
  const rb = $('#radiusBase');
  if (rb) {
    rb.value = DesignState.radius;
    const rv = $('#radiusVal');
    if (rv) rv.textContent = DesignState.radius + 'px';
  }

  // Shadow
  const sx = $('#shadowX'), sy = $('#shadowY'), sb = $('#shadowBlur'), ss = $('#shadowSpread'), so = $('#shadowOpacity');
  if (sx) { sx.value = DesignState.shadow.x; $('#shadowXVal').textContent = DesignState.shadow.x; }
  if (sy) { sy.value = DesignState.shadow.y; $('#shadowYVal').textContent = DesignState.shadow.y; }
  if (sb) { sb.value = DesignState.shadow.blur; $('#shadowBlurVal').textContent = DesignState.shadow.blur; }
  if (ss) { ss.value = DesignState.shadow.spread; $('#shadowSpreadVal').textContent = DesignState.shadow.spread; }
  if (so) { so.value = DesignState.shadow.opacity; $('#shadowOpacityVal').textContent = DesignState.shadow.opacity; }

  updateShadowCSS();
}

function updateShadowCSS() {
  const s = DesignState.shadow;
  const inset = s.inset ? 'inset ' : '';
  const str = `${inset}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px rgba(0,0,0,${s.opacity})`;
  const demo = $('#shadowDemo');
  if (demo) demo.style.boxShadow = str;
  const code = $('#shadowCSS');
  if (code) code.textContent = `box-shadow: ${str};`;
  document.documentElement.style.setProperty('--shadow-custom', str);
}
