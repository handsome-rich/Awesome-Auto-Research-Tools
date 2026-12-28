/* Search, category, model and sort for the list, and what ties each row to its star. */
{
  const $ = (selector, from = document) => from.querySelector(selector), all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const root = document.documentElement, list = $('#list'), rows = all('li', list), input = $('.find input'), tabs = all('.tabs a');
  const model = $('.model'), sort = $('.sort'), status = $('[role=status]'), none = $('.none'), bar = $('.bar'), card = $('.card'), wide = matchMedia('(min-width: 1100px)');
  const data = JSON.parse($('#sky-data').textContent), slugs = tabs.slice(1).map(tab => tab.dataset.category), whole = !document.body.dataset.category;
  const text = new Map(rows.map(row => [row, row.textContent.toLowerCase()])), order = { stars: (a, b) => b.dataset.stars - a.dataset.stars, date: (a, b) => b.dataset.date.localeCompare(a.dataset.date), name: (a, b) => $('h2', a).textContent.localeCompare($('h2', b).textContent) };
  const tongue = $('.links a[lang]'), translated = tongue.href; // this page in the other language
  let category = document.body.dataset.category, open = null, sky = null;
  const save = (key, value) => { root.dataset[key] = value; try { localStorage[key] = value; } catch {} }, calm = () => root.dataset.motion === 'off';

  for (const row of rows) $('.stars svg', row).style.setProperty('--size', Math.min(1, .2 + .155 * (row.dataset.stars / 700) ** .335));

  // ---- the map

  const edge = row => () => { const box = $('.stars svg', row).getBoundingClientRect(); return [box.right + 4, box.top + box.height / 2]; };
  const inView = row => { const box = row.getBoundingClientRect(); return !row.hidden && box.bottom > bar.getBoundingClientRect().bottom && box.top < innerHeight; };
  try {
    sky = Sky($('.sky'), data, {
      hover(star) {
        const row = star && document.getElementById(star.id); for (const r of all('li.near', list)) r.classList.remove('near'); row?.classList.add('near');
        card.hidden = !star; if (!star) return;
        card.dataset.category = slugs[star.group]; $('b', card).textContent = star.name; $('span', card).innerHTML = $('.links svg').outerHTML + star.count.toLocaleString('en');
        $('p', card).textContent = row ? $('.about', row).textContent : data.names[star.group];
        const [x, y] = sky.where(star), w = card.offsetWidth, h = card.offsetHeight, gap = 26;
        card.style.left = Math.min(innerWidth - w - 14, x + gap + w > innerWidth - 14 ? x - gap - w : x + gap) + 'px'; card.style.top = Math.max(76, Math.min(innerHeight - h - 14, y - h / 2)) + 'px';
      },
      pick(star) { const row = document.getElementById(star.id); if (row) { if (row.hidden) reset(slugs[star.group]); select(row, true); } else location.href = tabs[0].href + '#' + star.id; },
      choose(group) { tabs[group + 1].click(); },
    });
    sky.choose(slugs.indexOf(category));
  } catch (error) { console.error(error); } // the list works without the map

  const light = () => sky?.light(new Set(rows.filter(inView).map(row => row.id)));
  const select = (row, scroll) => {
    if (open && open !== row) { open.classList.remove('on'); $('.meta button', open)?.setAttribute('aria-expanded', 'false'); }
    open = row; if (row) { row.classList.add('on'); $('.meta button', row)?.setAttribute('aria-expanded', 'true'); }
    sky?.pick(row?.id, row && edge(row)); if (row && scroll) row.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
  };
  list.addEventListener('pointerover', e => { const row = e.target.closest('li'); if (row && e.pointerType !== 'touch') sky?.point(row.id, edge(row)); });
  list.addEventListener('pointerleave', () => sky?.point(null));
  list.addEventListener('focusin', e => { const row = e.target.closest('li'); if (row && e.target.matches(':focus-visible')) sky?.point(row.id, edge(row)); });
  list.addEventListener('focusout', () => sky?.point(null));
  list.addEventListener('click', e => { const row = e.target.closest('li'); if (!row || e.target.closest('a') || String(getSelection())) return; select(row === open ? null : row); });

  // ---- filter and sort

  function update(animate = true) {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean), before = new Set(rows.filter(row => !row.hidden));
    const fits = rows.filter(row => (!model.value || row.dataset.models.split(' ').includes(model.value)) && words.every(word => text.get(row).includes(word)));
    const found = fits.filter(row => !whole || !category || row.dataset.category === category), kept = new Set(found);
    for (const row of rows) row.hidden = !kept.has(row);
    if (whole) for (const tab of tabs) { // each tab counts what it would show
      const n = fits.filter(row => !tab.dataset.category || row.dataset.category === tab.dataset.category).length; $('i', tab).textContent = n; tab.classList.toggle('empty', !n);
    }
    if (open?.hidden) select(null);
    status.textContent = found.length === 1 ? status.dataset.one : status.dataset.many.replace('{n}', found.length);
    none.hidden = found.length > 0; $('q', none).textContent = input.value.trim(); $('q', none).hidden = !words.length;
    root.classList.toggle('dark-lamp', !found.length);
    sky?.match(words.length || model.value ? new Set(found.map(row => row.id)) : null);
    if (globalThis.Highlight) {
      CSS.highlights.delete('match'); const marks = new Highlight();
      for (const row of words.length ? found : []) for (const part of all('h2, .head p, .about, .works, .built', row)) {
        const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) for (const word of words) for (let at = -1, low = walk.currentNode.data.toLowerCase(); (at = low.indexOf(word, at + 1)) >= 0;) { const range = new Range(); range.setStart(walk.currentNode, at); range.setEnd(walk.currentNode, at + word.length); marks.add(range); }
      }
      if (marks.size) CSS.highlights.set('match', marks);
    }
    if (animate) found.filter(row => animate === 'all' || !before.has(row)).filter(inView).forEach((row, i) => row.animate([{ opacity: 0, transform: calm() ? 'none' : 'translateY(14px)' }, {}], { duration: 420, delay: calm() ? 0 : i * 28, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
    light();
  }
  // Keep the top of the list in sight when its contents change below the pinned bar.
  const toTop = () => { const y = $('.tools').getBoundingClientRect().top + scrollY - bar.offsetHeight; if (scrollY > y) scrollTo({ top: y }); };

  const glide = document.createElement('span'); glide.className = 'glide'; $('.tabs').prepend(glide);
  const slide = () => { const tab = tabs.find(tab => tab.hasAttribute('aria-current')); Object.assign(glide.style, { width: tab.offsetWidth + 'px', height: tab.offsetHeight + 'px', transform: `translate(${tab.offsetLeft}px,${tab.offsetTop}px)` }); };
  function choose(slug, animate = 'all') {
    category = slug; list.classList.toggle('one', !!slug); const tab = tabs.find(tab => tab.dataset.category === slug);
    for (const other of tabs) other.toggleAttribute('aria-current', other === tab); tab.setAttribute('aria-current', 'page');
    $('h1').textContent = tab.dataset.heading; $('header p').textContent = tab.dataset.intro; document.title = `${tab.dataset.heading} · ${$('.name').textContent}`;
    tongue.href = translated.replace(/(index\.html)?$/, file => (slug && slug + '/') + file); slide(); tab.scrollIntoView({ block: 'nearest', inline: 'center' });
    sky?.choose(slugs.indexOf(slug)); update(animate);
  }
  function reset(slug) { input.value = ''; model.value = ''; choose(whole && category && slug !== category ? '' : category, false); }

  // The home page holds every project, so it filters in place. Other pages follow the links.
  const live = 'live' in document.body.dataset;
  if (whole) document.addEventListener('click', e => {
    const from = e.target.closest('.tabs a, .kind'), tab = from && tabs.find(tab => tab.href === from.href); if (!tab || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault();
    if (tab.dataset.category === category) return; if (live) history.pushState(null, '', tab.href);
    const top = $('header').getBoundingClientRect().bottom < 0; choose(tab.dataset.category); if (top) toTop();
  });
  if (whole && live) addEventListener('popstate', () => { const tab = tabs.find(tab => tab.href === location.href.split('#')[0]); if (tab) choose(tab.dataset.category); });

  input.addEventListener('input', () => { update(); toTop(); });
  model.addEventListener('change', () => { update('all'); toTop(); });
  sort.addEventListener('change', () => { rows.sort(order[sort.value]); list.append(...rows); update('all'); toTop(); });
  $('button', none).addEventListener('click', () => { reset(); input.focus(); });
  addEventListener('keydown', e => {
    const typing = e.target.matches?.('input, select');
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); input.focus(); input.select(); }
    else if (e.key === 'Escape') { if (document.activeElement === input && input.value) { input.value = ''; update(); } else { input.blur(); select(null); } }
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !e.target.matches?.('select')) {
      const seen = rows.filter(row => !row.hidden), at = seen.indexOf(document.activeElement.closest?.('li')); if (at < 0 && document.activeElement !== input) return;
      e.preventDefault(); const next = seen[at + (e.key === 'ArrowDown' ? 1 : -1)]; if (next) { const link = $('h2 a', next); link.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' }); } else if (at === 0) input.focus();
    }
  });

  // ---- page

  $('.theme').addEventListener('click', () => save('theme', getComputedStyle(root).colorScheme.includes('dark') ? 'light' : 'dark'));
  $('.motion').addEventListener('click', () => { save('motion', calm() ? 'on' : 'off'); if (!calm()) sky?.replay(); });
  let ticking = false;
  const onScroll = () => { ticking = false; root.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0); light(); };
  addEventListener('scroll', () => { card.hidden = true; if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', () => { slide(); light(); });
  document.fonts.ready.then(slide); slide(); onScroll();
  const wanted = document.getElementById(location.hash.slice(1)); if (wanted?.matches('#list > li')) select(wanted, true);
}
