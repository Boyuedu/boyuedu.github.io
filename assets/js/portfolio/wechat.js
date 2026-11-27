(() => {
  const trigger = document.getElementById('wechatButton');
  const dialog = document.getElementById('wechatModal');
  const close = document.getElementById('wechatClose');
  if (!trigger || !dialog || !close) return;

  trigger.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger.focus());

  dialog.addEventListener('click', (event) => {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
})();
