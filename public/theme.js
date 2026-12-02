(() => {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let theme;

  try {
    theme = localStorage.getItem('theme');
  } catch {
    // The toggle still works when storage is unavailable.
  }

  root.dataset.theme = theme === 'dark' || theme === 'light'
    ? theme
    : preference.matches ? 'dark' : 'light';

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-theme-toggle]')) return;

    root.dataset.themeAnimated = '';
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // Keep the current page preference for this visit.
    }
  });
})();
