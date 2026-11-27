(() => {
  /** Keep section anchors clear of the sticky navigation. */
  function initPortfolioNavigation() {
    const nav = document.querySelector('.portfolio-nav');
    if (!nav) return;

    const root = document.documentElement;
    const backToTop = document.querySelector('.back-to-top');
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
    let frame = 0;

    function updateNavigation() {
      frame = 0;
      const navHeight = nav.offsetHeight;
      const maxScroll = root.scrollHeight - root.clientHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      const current = sections.findLastIndex((section) => section.getBoundingClientRect().top <= navHeight + 16);

      root.style.setProperty('--portfolio-nav-height', `${navHeight}px`);
      nav.style.setProperty('--reading-progress', progress);
      backToTop.hidden = window.scrollY < window.innerHeight && document.activeElement !== backToTop;

      links.forEach((link, index) => {
        if (index === Math.max(current, 0)) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateNavigation);
    }

    updateNavigation();
    const layout = new ResizeObserver(scheduleUpdate);
    layout.observe(nav);
    layout.observe(document.querySelector('main'));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    backToTop.addEventListener('blur', scheduleUpdate);
  }

  /** Fade in each subsequent portfolio heading once as it enters view. */
  function initPortfolioHeadingReveal() {
    const headings = document.querySelectorAll(
      '.page-portfolio main > section:not(:first-child) > .container > h2:first-child, ' +
      '.page-portfolio main > section:not(:first-child) > h1:first-child'
    );
    if (!headings.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('section-heading-revealed');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -24px 0px' });

    headings.forEach((heading) => observer.observe(heading));
  }

  initPortfolioNavigation();
  initPortfolioHeadingReveal();

  document.querySelectorAll('[data-zoomable]').forEach((image) => {
    image.addEventListener('dblclick', () => image.classList.toggle('zoomed'));
  });
})();
