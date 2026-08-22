/* ============================================================
   APP ENTRY POINT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Reduced motion
  if (prefersReducedMotion()) {
    document.body.classList.add('reduced-motion');
  }

  // Core systems
  initNav();
  initColorPicker();
  initHarmony();
  initTypography();
  initGradient();
  initShadow();
  initRadiusSpacing();
  initPresets();
  initComponentDemos();
  initTokens();
  initAnimations();
  initPreview();
  initExport();
  initCursor();

  // Apply initial state
  applyStateToDOM();
  renderPalette();
  renderHarmony();
  renderTokens();
  updateGradientCSS();
  updateShadowCSS();

  // GSAP (after layout)
  requestAnimationFrame(() => {
    initHeroAnimations();
    initGSAP();
  });

  console.log('%c Design Everything Studio ', 'background:#E4306B;color:#fff;padding:4px 8px;border-radius:4px;font-weight:600;');
  console.log('Design system state ready. Everything is connected.');
});
