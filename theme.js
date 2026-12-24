// Runs first, before the styles load, so the page is never drawn in the wrong mode
{
  let theme = 'dark';
  try {
    const saved = JSON.parse(localStorage.getItem('ps-shop'));
    if (saved && saved.v === 25 && saved.theme) theme = saved.theme;
  } catch {}
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="color-scheme"]').content = theme;

  // The files carry the pictures of the dark mode. In light mode each one is changed as soon as it is read, before it shows
  if (theme === 'light') {
    const swap = img => {
      const src = img.getAttribute('src');
      const light = src.replace('logo-on-dark', 'logo-on-light').replace('scene/vd-', 'scene/vl-').replace(/scene\/p(\d)/, 'scene/pl$1');
      if (light !== src) img.src = light;
    };
    const watch = new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => n.tagName === 'IMG' && n.closest('.logo, main') && swap(n))));
    watch.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', () => watch.disconnect());
  }
}
