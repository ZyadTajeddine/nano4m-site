(() => {
  const root = document.documentElement;
  const systemMode = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'nano4m-theme';
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch {
    preference = null;
  }

  function renderTheme() {
    const mode = preference === 'dark' || (!preference && systemMode.matches) ? 'dark' : 'light';
    root.dataset.theme = mode;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.textContent = mode === 'dark' ? 'Light mode' : 'Dark mode';
      button.setAttribute('aria-pressed', String(mode === 'dark'));
    });
    document.querySelectorAll('img[data-light][data-dark]').forEach(image => {
      const file = image.dataset[mode];
      if (image.getAttribute('src') !== file) image.setAttribute('src', file);
    });
  }

  systemMode.addEventListener('change', renderTheme);
  renderTheme();
  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.menu');
    const navigation = document.getElementById('model-nav');
    if (menu && navigation) {
      function showMenu(open) {
        navigation.classList.toggle('open', open);
        menu.setAttribute('aria-expanded', String(open));
      }
      menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
      navigation.addEventListener('click', event => {
        if (event.target.closest('a')) showMenu(false);
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
          showMenu(false);
          menu.focus();
        }
      });
    }

    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(key, preference);
        } catch {
          // The current page can still switch themes.
        }
        renderTheme();
      });
    });
    renderTheme();
  });
})();
