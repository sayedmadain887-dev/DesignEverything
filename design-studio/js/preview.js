/* ============================================================
   LIVE WEBSITE PREVIEW
   ============================================================ */

function renderPreview() {
  const site = $('#previewSite');
  if (!site) return;
  const page = DesignState.currentPage || 'home';
  const pages = {
    home: renderHomePage,
    about: renderAboutPage,
    services: renderServicesPage,
    pricing: renderPricingPage,
    contact: renderContactPage
  };
  const fn = pages[page] || renderHomePage;
  site.innerHTML = fn();
}

function pvNav(active = 'home') {
  return `
    <nav class="pv-nav">
      <div class="pv-logo">Studio<span>.</span></div>
      <div class="pv-links">
        <a href="#" class="${active==='home'?'active':''}" data-pv="home">Home</a>
        <a href="#" class="${active==='about'?'active':''}" data-pv="about">About</a>
        <a href="#" class="${active==='services'?'active':''}" data-pv="services">Services</a>
        <a href="#" class="${active==='pricing'?'active':''}" data-pv="pricing">Pricing</a>
        <a href="#" class="${active==='contact'?'active':''}" data-pv="contact">Contact</a>
      </div>
      <button class="pv-nav-cta">Get Started</button>
    </nav>
  `;
}

function renderHomePage() {
  return `
    ${pvNav('home')}
    <div class="pv-accent-bar"></div>
    <section class="pv-hero">
      <h1>Design Everything</h1>
      <p>Build beautiful digital products with a complete design system that adapts in real time.</p>
      <div class="pv-hero-btns">
        <button class="pv-btn pv-btn-primary">Explore Studio</button>
        <button class="pv-btn pv-btn-secondary">Secondary</button>
        <button class="pv-btn pv-btn-outline">View Work</button>
      </div>
    </section>
    <div class="pv-strip">Powered by your <strong>design tokens</strong> — colors, type & radius update live</div>
    <section class="pv-section">
      <h2 class="pv-section-title">What we offer</h2>
      <p class="pv-section-desc">Everything you need to craft a cohesive visual identity.</p>
      <div class="pv-cards">
        <div class="pv-card">
          <div class="pv-card-icon">🎨</div>
          <h4>Color Systems</h4>
          <p>Generate scales, harmonies and accessible palettes in seconds.</p>
        </div>
        <div class="pv-card">
          <div class="pv-card-icon">Aa</div>
          <h4>Typography</h4>
          <p>Pair fonts, control scales and preview every text style live.</p>
        </div>
        <div class="pv-card">
          <div class="pv-card-icon">✦</div>
          <h4>Components</h4>
          <p>Buttons, cards, forms and more — all token-driven.</p>
        </div>
      </div>
    </section>
    <footer class="pv-footer">© 2026 Design Everything Studio</footer>
  `;
}

function renderAboutPage() {
  return `
    ${pvNav('about')}
    <section class="pv-section">
      <h2 class="pv-section-title">About the Studio</h2>
      <p class="pv-section-desc">We build interactive design systems for modern teams.</p>
      <div class="pv-cards">
        <div class="pv-card">
          <h4>Our Mission</h4>
          <p>Make design systems accessible, interactive and delightful to use.</p>
        </div>
        <div class="pv-card">
          <h4>Approach</h4>
          <p>Tokens first. Real-time feedback. Everything connected.</p>
        </div>
      </div>
    </section>
    <footer class="pv-footer">© 2026 Design Everything Studio</footer>
  `;
}

function renderServicesPage() {
  return `
    ${pvNav('services')}
    <section class="pv-section">
      <h2 class="pv-section-title">Services</h2>
      <p class="pv-section-desc">From brand identity to complete UI systems.</p>
      <div class="pv-cards">
        <div class="pv-card"><div class="pv-card-icon">1</div><h4>Brand Identity</h4><p>Logo, colors, typography and guidelines.</p></div>
        <div class="pv-card"><div class="pv-card-icon">2</div><h4>UI Systems</h4><p>Component libraries and design tokens.</p></div>
        <div class="pv-card"><div class="pv-card-icon">3</div><h4>Motion Design</h4><p>Micro-interactions and GSAP experiences.</p></div>
      </div>
    </section>
    <footer class="pv-footer">© 2026 Design Everything Studio</footer>
  `;
}

function renderPricingPage() {
  return `
    ${pvNav('pricing')}
    <section class="pv-section">
      <h2 class="pv-section-title">Pricing</h2>
      <p class="pv-section-desc">Simple plans for every stage.</p>
      <div class="pv-pricing">
        <div class="pv-price-card">
          <div class="pv-price-name">Starter</div>
          <div class="pv-price-amount">$29<span>/mo</span></div>
          <div class="pv-price-desc">For individuals</div>
          <ul class="pv-price-features">
            <li>Color & type tools</li>
            <li>Basic components</li>
            <li>Export CSS</li>
          </ul>
          <button class="pv-btn pv-btn-outline" style="width:100%">Choose</button>
        </div>
        <div class="pv-price-card featured">
          <div class="pv-price-name">Pro</div>
          <div class="pv-price-amount">$79<span>/mo</span></div>
          <div class="pv-price-desc">For teams</div>
          <ul class="pv-price-features">
            <li>Everything in Starter</li>
            <li>Full component library</li>
            <li>GSAP animations</li>
            <li>Priority support</li>
          </ul>
          <button class="pv-btn pv-btn-primary" style="width:100%">Choose</button>
        </div>
        <div class="pv-price-card">
          <div class="pv-price-name">Enterprise</div>
          <div class="pv-price-amount">Custom</div>
          <div class="pv-price-desc">For organizations</div>
          <ul class="pv-price-features">
            <li>Everything in Pro</li>
            <li>Custom tokens</li>
            <li>Dedicated support</li>
          </ul>
          <button class="pv-btn pv-btn-outline" style="width:100%">Contact</button>
        </div>
      </div>
    </section>
    <footer class="pv-footer">© 2026 Design Everything Studio</footer>
  `;
}

function renderContactPage() {
  return `
    ${pvNav('contact')}
    <section class="pv-section">
      <h2 class="pv-section-title">Contact</h2>
      <p class="pv-section-desc">Let's build something great together.</p>
      <div class="pv-contact">
        <div class="pv-form-group">
          <label>Name</label>
          <input type="text" placeholder="Your name" />
        </div>
        <div class="pv-form-group">
          <label>Email</label>
          <input type="email" placeholder="you@company.com" />
        </div>
        <div class="pv-form-group">
          <label>Message</label>
          <textarea rows="4" placeholder="Tell us about your project..."></textarea>
        </div>
        <button class="pv-btn pv-btn-primary" style="width:100%">Send Message</button>
      </div>
    </section>
    <footer class="pv-footer">© 2026 Design Everything Studio</footer>
  `;
}

function initPreview() {
  $$('.device-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.device-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      DesignState.device = btn.dataset.device;
      const frame = $('#previewFrame');
      if (frame) frame.dataset.device = btn.dataset.device;
    });
  });

  $$('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.page-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      DesignState.currentPage = btn.dataset.page;
      renderPreview();
    });
  });

  // Internal nav links inside preview
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-pv]');
    if (link) {
      e.preventDefault();
      DesignState.currentPage = link.dataset.pv;
      $$('.page-btn').forEach(b => b.classList.toggle('active', b.dataset.page === link.dataset.pv));
      renderPreview();
    }
  });

  renderPreview();
}
