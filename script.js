(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let selected = null;
  function render() {
    const dark = selected ? selected === 'dark' : system.matches;
    if (selected) root.dataset.theme = selected; else delete root.dataset.theme;
    button.textContent = dark ? 'Light appearance' : 'Dark appearance';
    button.setAttribute('aria-label', dark ? 'Switch to light appearance' : 'Switch to dark appearance');
  }
  button.addEventListener('click', () => { selected = (selected ? selected === 'dark' : system.matches) ? 'light' : 'dark'; render(); });
  system.addEventListener('change', render);
  render();
  button.hidden = false;
})();
