(() => {
  /** Home page PCB navigation highlight */
  function initHomeNavigation() {
    const map = document.querySelector('map[name="pcblinks"]');
    const highlight = document.getElementById('hoverHighlight');
    const image = document.querySelector('img.hero-pcb');
    if (!map || !highlight || !image) return;

    map.querySelector('[data-home-link]').addEventListener('click', () => {
      alert("You're already on the homepage. Try another button?");
    });

    const areas = Array.from(map.querySelectorAll('area'), (area) => ({
      area,
      originalCoords: area.coords.split(',').map(Number),
    }));
    const updateHitAreas = () => {
      const scale = image.clientWidth / 960;
      areas.forEach(({ area, originalCoords }) => {
        area.coords = originalCoords.map((value) => Math.round(value * scale)).join(',');
      });
      highlight.style.display = 'none';
    };
    updateHitAreas();
    new ResizeObserver(updateHitAreas).observe(image);

    areas.forEach(({ area }) => {
      const showHighlight = () => {
        const coords = area.coords.split(',').map(Number);
        const [x1, y1, x2, y2] = coords;
        const imgRect = image.getBoundingClientRect();
        highlight.style.left = `${imgRect.left + window.scrollX + image.clientLeft + x1}px`;
        highlight.style.top = `${imgRect.top + window.scrollY + image.clientTop + y1}px`;
        highlight.style.width = `${x2 - x1}px`;
        highlight.style.height = `${y2 - y1}px`;
        highlight.style.display = 'block';
      };
      const hideHighlight = () => {
        highlight.style.display = 'none';
      };
      area.addEventListener('mouseenter', showHighlight);
      area.addEventListener('focus', showHighlight);
      area.addEventListener('mouseleave', hideHighlight);
      area.addEventListener('blur', hideHighlight);
    });
  }

  initHomeNavigation();
})();
