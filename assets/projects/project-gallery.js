(() => {
  'use strict';
  const dialogs = document.querySelectorAll('.project-gallery-dialog');
  dialogs.forEach(dialog => {
    const opener = document.querySelector('[aria-controls="' + dialog.id + '"]');
    const slides = Array.from(dialog.querySelectorAll('.pg-slide'));
    const thumbs = Array.from(dialog.querySelectorAll('.pg-thumb'));
    const count = dialog.querySelector('.pg-count');
    const expand = dialog.querySelector('.pg-expand');
    const close = dialog.querySelector('.pg-close');
    const slideArea = dialog.querySelector('.pg-slides');
    let index = 0;
    let start = null;
    const load = img => {
      if (img && !img.getAttribute('src')) img.src = img.dataset.src;
    };
    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      thumbs.forEach((thumb, i) => thumb.setAttribute('aria-pressed', String(i === index)));
      load(slides[index].querySelector('img'));
      count.textContent = (index + 1) + ' / ' + slides.length;
    }
    function setExpanded(on) {
      dialog.classList.toggle('pg-expanded', on);
      expand.setAttribute('aria-pressed', String(on));
      expand.textContent = on ? 'Exit expanded view' : 'Expand view';
    }
    opener.addEventListener('click', () => {
      if (dialog.open) return;
      show(0); setExpanded(false);
      thumbs.forEach(t => load(t.querySelector('img')));
      dialog.showModal();
      document.body.classList.add('pg-open');
      dialog.scrollTop = 0;
      close.focus();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('pg-open');
      setExpanded(false);
      opener.focus({preventScroll:true});
    });
    dialog.querySelector('.pg-prev').addEventListener('click', () => show(index - 1));
    dialog.querySelector('.pg-next').addEventListener('click', () => show(index + 1));
    thumbs.forEach((thumb,i) => thumb.addEventListener('click', () => show(i)));
    expand.addEventListener('click', () => setExpanded(!dialog.classList.contains('pg-expanded')));
    dialog.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1));
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        if (dialog.classList.contains('pg-expanded')) { e.preventDefault(); setExpanded(false); }
      }
    });
    slideArea.addEventListener('touchstart', e => {
      if (e.touches.length === 1) start = { x:e.touches[0].clientX, y:e.touches[0].clientY };
    }, {passive:true});
    slideArea.addEventListener('touchend', e => {
      if (!start || !e.changedTouches.length) { start = null; return; }
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.4) show(index + (dx < 0 ? 1 : -1));
      start = null;
    }, {passive:true});
    slideArea.addEventListener('touchcancel', () => { start = null; }, {passive:true});
  });
})();
