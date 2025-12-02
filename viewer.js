(function () {
  const defaults = {
    baseDir: '',
    files: [],
    titles: {},
    permalinks: {},
    startIndex: 0,
  };

  function normalizeBaseDir(dir) {
    if (!dir) return '';
    return dir.endsWith('/') ? dir : dir + '/';
  }

  function init(rootSelectorOrEl, options) {
    const root =
      typeof rootSelectorOrEl === 'string'
        ? document.querySelector(rootSelectorOrEl)
        : rootSelectorOrEl;

    if (!root) {
      throw new Error('ComicViewer: root element not found');
    }

    const config = { ...defaults, ...options };
    config.baseDir = normalizeBaseDir(config.baseDir);

    const imgEl = root.querySelector('img');
    const titleEl = root.querySelector('.cv-title');
    const permalinkEl = root.querySelector('.cv-permalink');
    const directEl = root.querySelector('.cv-direct');
    const buttons = root.querySelectorAll('[data-action]');

    if (!imgEl || !titleEl || !permalinkEl || !directEl || !buttons.length) {
      throw new Error('ComicViewer: markup missing required elements');
    }

    let index = 0;

    function clamp(i) {
      return Math.max(0, Math.min(config.files.length - 1, i));
    }

    function randomIndex() {
      if (config.files.length <= 1) return index;
      let r;
      do {
        r = Math.floor(Math.random() * config.files.length);
      } while (r === index);
      return r;
    }

    function render() {
      const file = config.files[index];
      const src = config.baseDir + file;
      const title =
        config.titles[file] ||
        file.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');

      imgEl.src = src;
      imgEl.alt = title;
      titleEl.textContent = title;

      permalinkEl.innerHTML =
        'Permanent link to this comic: ' +
        (config.permalinks[file]
          ? `<a href="${config.permalinks[file]}" target="_blank" rel="noopener">${config.permalinks[file]}</a>`
          : '(not set)');

      directEl.innerHTML =
        'Image URL (for hotlinking/embedding): ' +
        `<a href="${src}" target="_blank" rel="noopener">${src}</a>`;

      buttons.forEach((btn) => {
        const action = btn.dataset.action;
        const isFirst = index === 0;
        const isLast = index === config.files.length - 1;
        btn.disabled =
          action === 'first' || action === 'prev'
            ? isFirst
            : action === 'last' || action === 'next'
            ? isLast
            : false;
      });
    }

    function setIndex(nextIndex) {
      index = clamp(nextIndex);
      render();
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'first') setIndex(0);
        else if (action === 'prev') setIndex(index - 1);
        else if (action === 'next') setIndex(index + 1);
        else if (action === 'last') setIndex(config.files.length - 1);
        else if (action === 'random') setIndex(randomIndex());
      });
    });

    if (!config.files || !config.files.length) {
      root.innerHTML = '<p style="color:#900;">No images configured.</p>';
      return { setIndex: () => {}, getIndex: () => 0 };
    }

    setIndex(config.startIndex || 0);

    return {
      setIndex,
      getIndex: () => index,
      next: () => setIndex(index + 1),
      prev: () => setIndex(index - 1),
      random: () => setIndex(randomIndex()),
    };
  }

  window.ComicViewer = { init };
})();
