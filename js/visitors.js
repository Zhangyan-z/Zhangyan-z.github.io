(() => {
  const visitors = document.getElementById('visitors');
  const count = document.getElementById('visitor-count');
  const start = 3539;
  const key = 'zhangyan:site-uv';
  let latest = 0;

  // Both languages use the site's unique visitors, never a per-page counter.
  function display(uv) {
    if (!Number.isSafeInteger(uv) || uv <= latest) return;
    latest = uv;
    count.textContent = String(start + uv - 1);
    visitors.hidden = false;
  }

  if (['', 'localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    display(1);
    return;
  }
  if (location.hostname !== 'zhangyan-z.github.io') return;

  // Keep open tabs and pages restored from the back/forward cache in sync.
  function restore() {
    try {
      display(Number(localStorage.getItem(key)));
    } catch {
      // The live count still works when browser storage is disabled.
    }
  }
  window.addEventListener('storage', event => {
    if (event.key === key) display(Number(event.newValue));
  });
  window.addEventListener('pageshow', restore);
  restore();

  const raw = document.getElementById('busuanzi_value_site_uv');
  const observer = new MutationObserver(() => {
    const uv = Number(raw.textContent);
    if (!Number.isSafeInteger(uv) || uv < 1) return;
    observer.disconnect();
    restore();
    if (uv <= latest) return;
    display(uv);
    try {
      localStorage.setItem(key, String(uv));
    } catch {
      // Storage is optional; it never determines whether a visit is counted.
    }
  });
  observer.observe(raw, { childList: true, characterData: true, subtree: true });
  const counter = document.createElement('script');
  counter.async = true;
  counter.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
  counter.onerror = () => observer.disconnect();
  document.head.appendChild(counter);
})();
