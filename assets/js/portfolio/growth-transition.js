(() => {
  /** Let the lake ripples take on the shape of growth rings as the reader scrolls. */
  function initGrowthTransition() {
    const canvas = document.querySelector('.growth-rings');
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function drawRings() {
      frame = 0;
      const { width, height, top } = canvas.getBoundingClientRect();
      if (!width || !height) return;

      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * scale);
      const pixelHeight = Math.round(height * scale);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      const viewport = window.innerHeight;
      const progress = reducedMotion.matches ? 1 : Math.max(0, Math.min(1,
        (viewport * 0.85 - top - height / 2) / (viewport * 0.55)));
      const growth = progress * progress * (3 - 2 * progress);
      const warmth = growth * growth;
      const dissolve = reducedMotion.matches ? 0 : Math.max(0, (progress - 0.83) / 0.17);
      const radius = Math.min(width * (0.48 - growth * 0.1), height * (1.72 - growth * 0.93));
      const rise = 0.10 + growth * 0.38;
      const centerX = width * (0.47 - growth * 0.024);
      const centerY = height * (0.5 + growth * 0.04);

      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      const tone = [
        Math.round(190 + 60 * warmth),
        Math.round(208 - 1 * warmth),
        Math.round(212 - 59 * warmth),
      ].join(', ');
      const sheen = context.createLinearGradient(centerX - radius, centerY, centerX + radius, centerY);
      sheen.addColorStop(0, `rgba(${tone}, 0)`);
      sheen.addColorStop(0.24, `rgba(${tone}, 0.82)`);
      sheen.addColorStop(0.49, `rgba(${tone}, 0.67)`);
      sheen.addColorStop(0.74, `rgba(${tone}, 0.73)`);
      sheen.addColorStop(1, `rgba(${tone}, 0)`);
      context.strokeStyle = sheen;
      const rings = [0.35, 0.49, 0.62, 0.81, 1];
      rings.forEach((spacing, ring) => {
        context.beginPath();
        context.lineWidth = ring % 2 === 0 ? 1.35 : 0.95;
        const edgeDissolve = dissolve ** (1.8 - ring * 0.23);
        context.globalAlpha = (1 - ring * 0.085) * (1 - edgeDissolve * 0.67);
        const ringRadius = radius * spacing;
        for (let step = 0; step <= 100; step += 1) {
          const angle = step / 100 * Math.PI * 2;
          const contour = 1 + (0.2 + growth * 0.8) * (
            0.10 * Math.sin(3 * angle + 0.27 * ring) +
            0.032 * Math.cos(7 * angle - 0.32 * ring));
          const x = centerX + Math.cos(angle) * ringRadius * contour + growth * ring * 1.4;
          const y = centerY + Math.sin(angle) * ringRadius * rise * contour - growth * ring * 0.55;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
        context.stroke();
      });
      context.globalAlpha = 1;
    }

    function requestDraw() {
      if (!frame) frame = window.requestAnimationFrame(drawRings);
    }

    function drawWhileVisible() {
      const { top, bottom } = canvas.getBoundingClientRect();
      if (!reducedMotion.matches && top < window.innerHeight && bottom > 0) requestDraw();
    }

    window.addEventListener('scroll', drawWhileVisible, { passive: true });
    window.addEventListener('resize', requestDraw);
    reducedMotion.addEventListener('change', requestDraw);
    requestDraw();
  }

  initGrowthTransition();
})();
