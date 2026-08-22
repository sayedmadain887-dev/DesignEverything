/* ============================================================
   EXPORT
   ============================================================ */

function initExport() {
  $$('.export-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.dataset.export;
      switch (type) {
        case 'css': exportCSS(); break;
        case 'json': exportJSON(); break;
        case 'palette': exportPalette(); break;
        case 'typography': exportTypography(); break;
        case 'full': exportFull(); break;
      }
    });
  });
}

function exportCSS() {
  const c = DesignState.colors;
  const t = DesignState.typography;
  const scale = generateScale(c.primary);
  let scaleCSS = Object.entries(scale).map(([k, v]) => `  --primary-${k}: ${v};`).join('\n');

  const css = `/* Design Everything — Design Tokens */
:root {
  /* Colors */
  --color-primary: ${c.primary};
  --color-secondary: ${c.secondary};
  --color-accent: ${c.accent};
  --color-success: ${c.success};
  --color-warning: ${c.warning};
  --color-error: ${c.error};
  --color-info: ${c.info};

  /* Primary Scale */
${scaleCSS}

  /* Typography */
  --font-heading: '${t.heading}', Georgia, serif;
  --font-body: '${t.body}', system-ui, sans-serif;
  --font-mono: '${t.mono}', ui-monospace, monospace;
  --font-weight-heading: ${t.headingWeight};
  --font-size-body: ${t.bodySize}px;
  --line-height-body: ${t.lineHeight};
  --letter-spacing-body: ${t.letterSpacing}em;

  /* Radius */
  --radius-base: ${DesignState.radius}px;
  --radius-sm: ${Math.max(4, DesignState.radius - 6)}px;
  --radius-md: ${DesignState.radius}px;
  --radius-lg: ${DesignState.radius + 4}px;
  --radius-xl: ${DesignState.radius + 10}px;
  --radius-full: 9999px;

  /* Shadow */
  --shadow-custom: ${document.documentElement.style.getPropertyValue('--shadow-custom') || '0 8px 24px rgba(0,0,0,0.15)'};

  /* Gradient */
  --gradient-primary: ${document.documentElement.style.getPropertyValue('--gradient-primary') || 'linear-gradient(135deg, #E4306B, #6366F1)'};
}
`;
  downloadFile('design-tokens.css', css, 'text/css');
}

function exportJSON() {
  const data = {
    name: 'Design Everything Tokens',
    version: '1.0.0',
    colors: DesignState.colors,
    primaryScale: generateScale(DesignState.colors.primary),
    typography: DesignState.typography,
    radius: DesignState.radius,
    shadow: DesignState.shadow,
    gradient: DesignState.gradient
  };
  downloadFile('design-tokens.json', JSON.stringify(data, null, 2), 'application/json');
}

function exportPalette() {
  const lines = ['Color Palette — Design Everything', ''];
  Object.entries(DesignState.colors).forEach(([key, hex]) => {
    const { r, g, b } = hexToRgb(hex);
    const hsl = rgbToHsl(r, g, b);
    lines.push(`${key}: ${hex}  |  RGB(${r}, ${g}, ${b})  |  HSL(${hsl.h}°, ${hsl.s}%, ${hsl.l}%)`);
  });
  lines.push('', 'Primary Scale:');
  const scale = generateScale(DesignState.colors.primary);
  Object.entries(scale).forEach(([k, v]) => lines.push(`  ${k}: ${v}`));
  downloadFile('color-palette.txt', lines.join('\n'));
}

function exportTypography() {
  const t = DesignState.typography;
  const content = `Typography System — Design Everything

Heading Font: ${t.heading}
Body Font: ${t.body}
Mono Font: ${t.mono}
Heading Weight: ${t.headingWeight}
Body Size: ${t.bodySize}px
Line Height: ${t.lineHeight}
Letter Spacing: ${t.letterSpacing}em
`;
  downloadFile('typography-system.txt', content);
}

function exportFull() {
  // Export both CSS and JSON
  exportCSS();
  setTimeout(() => exportJSON(), 300);
  showToast('Full package downloaded');
}
