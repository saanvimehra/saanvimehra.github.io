(() => {
  const page = document.querySelector('.suman');
  const list = page.querySelector('#index');
  const poems = [...list.querySelectorAll('.poem')];
  const readings = [...page.querySelectorAll('.reading')];
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');

  const toggles = page.querySelectorAll('.translate');
  const lines = page.querySelectorAll('.verse .gloss');
  for (const line of lines) {
    const trigger = line.querySelector('.gloss-trigger');
    const card = line.querySelector('.gloss-card');
    trigger.setAttribute('aria-describedby', card.id);
    const parallel = document.createElement('span');
    parallel.className = 'parallel';
    const english = document.createElement('span');
    english.lang = 'en';
    english.textContent = card.textContent;
    parallel.append(trigger.textContent, english);
    line.after(parallel);
  }
  for (const toggle of toggles) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const expanded = page.classList.toggle('bilingual');
      for (const control of toggles) {
        control.setAttribute('aria-pressed', String(expanded));
        control.textContent = expanded ? 'Hide translations' : 'Show all translations';
      }
    });
  }

  function render(initial = false) {
    const hash = location.hash;
    const selected = readings.find(r => '#' + r.id === hash);
    const previous = readings.find(r => !r.hidden);
    function update() {
      list.hidden = !!selected;
      page.querySelector('header a[href="#index"]').hidden = !selected;
      for (const r of readings) r.hidden = r !== selected;
      if (initial) window.scrollTo(0,0);
      else {
        const target = selected?.querySelector('h2') || poems.find(p => p.hash === '#' + previous?.id);
        target?.focus({preventScroll:true});
        window.scrollTo(0,0);
      }
    }
    if (initial || reduced.matches || !document.startViewTransition) return update();
    document.startViewTransition(update);
  }
  poems.forEach((poem,i) => {
    poem.style.viewTransitionName = readings[i].querySelector('h2').style.viewTransitionName = readings[i].id;
  });
  render(true);
  window.addEventListener('hashchange', () => render());
})();
