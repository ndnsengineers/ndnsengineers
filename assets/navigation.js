// Native details works without JavaScript; close on outside activation or Escape.
(() => {
  const disclosure = document.querySelector('#navbar .nav-region-disclosure');
  if (!disclosure) return;
  const summary = disclosure.querySelector('summary');
  document.addEventListener('click', event => {
    if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && disclosure.open) {
      disclosure.open = false;
      summary.focus();
    }
  });
  disclosure.addEventListener('focusout', event => {
    if (event.relatedTarget && !disclosure.contains(event.relatedTarget)) disclosure.open = false;
  });
})();
