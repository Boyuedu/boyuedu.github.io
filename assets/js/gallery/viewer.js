(() => {
  const dialog = document.querySelector('.exhibit-viewer');
  if (!dialog) return;

  const image = dialog.querySelector('.viewer-image');
  const video = dialog.querySelector('.viewer-video');
  let trigger;

  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    if (video) video.removeAttribute('src');
    trigger?.focus();
  });

  document.querySelectorAll('.exhibit-item').forEach((button) => {
    button.addEventListener('click', () => {
      trigger = button;
      if (image) {
        const thumbnail = button.querySelector('img');
        image.alt = thumbnail.alt;
        image.src = thumbnail.currentSrc || thumbnail.src;
      }
      if (video) {
        video.title = button.querySelector('.track-name').textContent;
        video.src = button.dataset.preview;
      }
      dialog.showModal();
    });
  });
})();
