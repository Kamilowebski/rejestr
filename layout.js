(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const label = document.getElementById('themeLabel');
  function setTheme(theme) {
    root.dataset.theme = theme;
    label.textContent = theme === 'dark' ? 'Jasny motyw' : 'Ciemny motyw';
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111519' : '#f5f6f8';
    try { localStorage.setItem('rejestr-theme', theme); } catch {}
  }
  let saved;
  try { saved = localStorage.getItem('rejestr-theme'); } catch {}
  setTheme(saved === 'dark' || saved === 'light' ? saved : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  for (const [source, target] of [['railPing','pg'],['railSettings','cfgBtn'],['railLogout','logoutBtn']]) {
    document.getElementById(source).addEventListener('click', () => document.getElementById(target).click());
  }
})();