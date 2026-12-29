/* Search, category and model for the list, what ties each row to its star, and the check for new projects. */
{
  const $ = (selector, from = document) => from.querySelector(selector);
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const root = document.documentElement;
  const list = $('#list');
  const rows = [...list.children];
  const input = $('.bar input');
  const tabs = all('.tabs a');
  const models = all('.models button');
  const status = $('.count');
  const none = $('.none');
  const bar = $('.bar');
  const card = $('.card');
  const form = $('.suggest');
  const link = $('input', form);
  const data = JSON.parse($('#sky-data').textContent);
  const slugs = tabs.slice(1).map((tab) => tab.dataset.category);
  const whole = !document.body.dataset.category;
  // What a search looks through: what a row shows, what its details hold, and owner/name.
  const seen = 'h2, .head p, .about, .more li, .more p';
  const facts = '.fold dd';
  const words = (row, parts) => all(parts, row).map((part) => part.textContent).join('\n').toLowerCase();
  const text = new Map(rows.map((row) => {
    const repo = $('h2 a', row).pathname.slice(1).toLowerCase();
    return [row, { seen: words(row, seen), facts: words(row, facts), repo }];
  }));
  const has = (row, word) => Object.values(text.get(row)).some((part) => part.includes(word));

  const tongue = $('.links a[lang]');
  const translated = tongue.href; // this page in the other language
  const wide = matchMedia('(min-width: 1100px)');
  let category = document.body.dataset.category;
  let model = '';
  let open = null; // the row whose details show
  let asked = ''; // the link that the search field has put into the form
  let late; // and the timer that does it
  let sky = null;

  const save = (key, value) => {
    root.dataset[key] = value;
    try {
      localStorage[key] = value;
    } catch {}
  };
  const calm = () => root.dataset.motion === 'off';
  const dark = () => getComputedStyle(root).colorScheme.includes('dark');
  // Tell screen readers the state of the two switches, and the browser the colour of its own bars.
  const report = () => {
    $('.motion').setAttribute('aria-pressed', !calm());
    $('.theme').setAttribute('aria-pressed', dark());
    for (const meta of root.dataset.theme ? all('meta[name=theme-color]') : []) {
      meta.content = getComputedStyle(root).getPropertyValue('--night');
    }
  };

  for (const row of rows) {
    $('.stars svg', row).style.setProperty('--size', Math.min(1, .2 + .155 * (row.dataset.stars / 700) ** .335));
  }

  // ---- the map

  const edge = (part) => () => {
    const box = part.getBoundingClientRect();
    return [box.right + 4, box.top + box.height / 2];
  };
  const star = (row) => $('.stars svg', row);
  const inView = (row) => {
    const box = row.getBoundingClientRect();
    return !row.hidden && box.bottom > bar.getBoundingClientRect().bottom && box.top < innerHeight;
  };
  let fresh = true; // the opening plays once per visit
  try {
    fresh = !sessionStorage.seen;
    sessionStorage.seen = 1;
  } catch {}
  try { // the list works without the map
    sky = Sky($('.sky'), data, slugs.indexOf(category), fresh, {
      hover(star) {
        const row = star && document.getElementById(star.id);
        $('#list > .near')?.classList.remove('near');
        row?.classList.add('near');
        card.hidden = !star;
        if (!star) return;
        card.dataset.category = slugs[star.group];
        $('b', card).textContent = star.name;
        $('span', card).innerHTML = $('.links svg').outerHTML + star.count.toLocaleString('en');
        $('p', card).textContent = row ? $('.about', row).textContent : data.names[star.group];
        const [x, y, r] = sky.where(star);
        const gap = r + 12;
        const { clientWidth, clientHeight } = card.parentNode;
        const right = clientWidth - card.offsetWidth - 14;
        const bottom = clientHeight - card.offsetHeight - (wide.matches ? 14 : 48); // above the sheet
        card.style.left = Math.max(14, x + gap > right ? x - gap - card.offsetWidth : x + gap) + 'px';
        card.style.top = Math.max(76, Math.min(bottom, y - card.offsetHeight / 2)) + 'px';
      },
      name(group) {
        tabs.slice(1).forEach((tab, i) => tab.classList.toggle('near', i === group));
      },
      pick(star) {
        show(star.id);
      },
      choose(group) {
        tabs[group + 1].click();
      },
    });
  } catch (error) {
    console.error(error);
  }

  const light = () => sky?.light(new Set(rows.filter(inView).map((row) => row.id)));
  const unfold = (row, why, yes) => { // the details show when a row is on, and when a search found something in them
    row.classList.toggle(why, yes);
    $('.more button', row)?.setAttribute('aria-expanded', row.matches('.on, .found'));
  };
  const select = (row, scroll) => {
    if (open && open !== row) unfold(open, 'on', false);
    open = row;
    if (row) unfold(row, 'on', true);
    sky?.pick(row?.id, row && edge(star(row)));
    if (row && scroll) row.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
  };
  function show(id) { // open a project's row, wherever it is
    const row = document.getElementById(id);
    if (!row) {
      location.href = tabs[0].href + '#' + id;
      return;
    }
    if (row.hidden) {
      clear(false);
      if (!inside(row, category)) visit(tabs[0], false);
    }
    select(row, true);
  }
  list.addEventListener('pointerover', (e) => {
    const row = e.target.closest('#list > li');
    if (row && e.pointerType !== 'touch') sky?.point(row.id, edge(star(row)));
  });
  list.addEventListener('pointerleave', () => sky?.point(null));
  list.addEventListener('focusin', (e) => {
    const row = e.target.closest('#list > li');
    if (row && e.target.matches(':focus-visible')) sky?.point(row.id, edge(star(row)));
  });
  list.addEventListener('focusout', () => sky?.point(null));
  list.addEventListener('click', (e) => {
    const row = e.target.closest('#list > li');
    const tag = e.target.closest('[data-model]');
    if (!row || e.target.closest('a') || (String(getSelection()) && !e.target.closest('button'))) return;
    if (tag) {
      pick(tag.dataset.model);
      toTop();
    } else if (row.matches('.on, .found')) {
      unfold(row, 'found', false);
      if (row === open) select(null);
    } else select(row);
  });

  // ---- filter

  const inside = (row, slug) => !slug || row.dataset.category === slug;
  const runs = (row, key) => !key || row.dataset.models.split(' ').includes(key);

  function update(animate = true) {
    const pasted = /github\.com\//i.test(input.value) && repoIn(input.value);
    const words = pasted ? [pasted.toLowerCase()] : input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const before = new Set(rows.filter((row) => !row.hidden));
    const fits = rows.filter((row) => runs(row, model) && words.every((word) => has(row, word)));
    const found = whole ? fits.filter((row) => inside(row, category)) : fits;
    for (const row of rows) {
      const { seen, facts } = text.get(row);
      row.hidden = !found.includes(row);
      unfold(row, 'found', words.some((word) => !seen.includes(word) && facts.includes(word)));
    }
    if (whole) {
      for (const tab of tabs) tab.classList.toggle('empty', !fits.some((row) => inside(row, tab.dataset.category)));
    }
    if (open?.hidden) select(null);

    status.textContent = found.length === 1 ? status.dataset.one : status.dataset.many.replace('{n}', found.length);
    none.hidden = found.length > 0;
    $('q', none).textContent = pasted || input.value.trim();
    $('q', none).hidden = !words.length;
    root.classList.toggle('dark-lamp', !found.length);
    sky?.match(words.length || model ? new Set(found.map((row) => row.id)) : null);
    mark(words, found);
    clearTimeout(late);
    const question = !found.length && pasted || ''; // a link in the search field gets checked as well
    if (question !== asked) {
      if (asked) ask('');
      if (question && !link.value) late = setTimeout(ask, 400, question);
    }
    if (animate) {
      const arrived = found.filter((row) => (animate === 'all' || !before.has(row)) && inView(row));
      arrived.forEach((row, i) => {
        row.animate([{ opacity: 0, transform: calm() ? 'none' : 'translateY(14px)' }, {}], {
          duration: 420,
          delay: calm() ? 0 : i * 28,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'backwards',
        });
      });
    }
    light();
  }

  function mark(words, rows) { // the found words
    if (!globalThis.Highlight) return;
    const marks = new Highlight();
    const parts = words.length ? rows.flatMap((row) => all(`${seen}, ${facts}`, row)) : [];
    for (const part of parts) {
      const nodes = []; // a word may start in one text node and end in the next
      let text = '';
      for (const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT); walk.nextNode();) {
        nodes.push([walk.currentNode, text.length]);
        text += walk.currentNode.data.toLowerCase();
      }
      const place = (at) => {
        const [node, start] = nodes.findLast(([, start]) => start <= at);
        return [node, at - start];
      };
      for (const word of words) {
        for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
          const range = new Range();
          range.setStart(...place(at));
          range.setEnd(...place(at + word.length));
          marks.add(range);
        }
      }
    }
    CSS.highlights.set('match', marks);
  }

  // Keep the top of the list in sight when its contents change: below the pinned bar, and on a phone
  // above the keyboard.
  const toTop = () => {
    const y = $('.models').getBoundingClientRect().top + scrollY - bar.offsetHeight;
    if (scrollY > y || !wide.matches) scrollTo({ top: y });
  };

  function pick(key, animate = 'all') { // the model, or none when it is picked again
    model = key === model ? '' : key;
    for (const button of models) button.setAttribute('aria-pressed', button.dataset.model === model);
    for (const tag of all('[data-model]', list)) tag.classList.toggle('lit', tag.dataset.model === model);
    update(animate);
  }
  const glide = document.createElement('span');
  glide.className = 'glide';
  $('.tabs').prepend(glide);
  const slide = () => {
    const tab = tabs.find((tab) => tab.hasAttribute('aria-current'));
    Object.assign(glide.style, {
      width: tab.offsetWidth + 'px',
      height: tab.offsetHeight + 'px',
      transform: `translate(${tab.offsetLeft}px,${tab.offsetTop}px)`,
    });
  };
  function choose(slug, animate = 'all') {
    category = slug;
    list.classList.toggle('one', !!slug);
    const tab = tabs.find((tab) => tab.dataset.category === slug);
    for (const other of tabs) other.toggleAttribute('aria-current', other === tab);
    tab.setAttribute('aria-current', 'page');
    $('h1').textContent = tab.dataset.heading;
    document.body.dataset.category = slug;
    document.title = `${tab.dataset.heading} · ${$('.name').textContent}`;
    tongue.href = translated.replace(/(index\.html)?$/, (file) => (slug && slug + '/') + file);
    slide();
    tab.scrollIntoView({ block: 'nearest', inline: 'center' });
    sky?.choose(slugs.indexOf(slug));
    for (const button of models) { // only what leads to something
      button.hidden = !rows.some((row) => inside(row, slug) && runs(row, button.dataset.model));
      if (button.hidden && button.dataset.model === model) pick('', false);
    }
    update(animate);
  }
  function clear(animate) { // the search and the model
    input.value = '';
    pick('', animate);
  }

  // The home page holds every project, so it filters in place. Other pages follow the links.
  const live = 'live' in document.body.dataset;
  function visit(tab, animate) {
    if (live) history.pushState(null, '', tab.href);
    choose(tab.dataset.category, animate);
  }
  if (whole) {
    document.addEventListener('click', (e) => {
      const from = e.target.closest('.tabs a, .kind');
      const tab = from && tabs.find((tab) => tab.href === from.href);
      if (!tab || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (tab.dataset.category === category) return;
      const top = $('header').getBoundingClientRect().bottom < 0;
      if (from !== tab) tab.focus({ preventScroll: true });
      visit(tab);
      if (top) toTop();
    });
  }
  if (live) {
    addEventListener('popstate', () => {
      const tab = tabs.find((tab) => tab.pathname === location.pathname) ?? tabs[0];
      if (tab.dataset.category === category) return;
      if (whole) choose(tab.dataset.category);
      else location.reload(); // this page was loaded again since, and holds one category only
    });
  }

  tabs.slice(1).forEach((tab, i) => {
    tab.addEventListener('pointerenter', () => sky?.name(i));
    tab.addEventListener('pointerleave', () => sky?.name(-1));
  });
  const typed = (e) => {
    if (e.isComposing) return; // half-typed pinyin is not a search
    update();
    toTop();
  };
  input.addEventListener('input', typed);
  input.addEventListener('compositionend', typed);
  for (const button of models) {
    button.addEventListener('click', () => {
      pick(button.dataset.model);
      toTop();
    });
  }
  $('button', none).addEventListener('click', () => {
    clear(true);
    input.focus();
  });
  addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return; // the key belongs to the input method
    const typing = e.target.matches?.('input');
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      input.focus();
      input.select();
    } else if (e.key === 'Escape') {
      if (document.activeElement === input && input.value) {
        input.value = '';
        update();
      } else {
        document.activeElement.blur();
        select(null);
      }
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const seen = rows.filter((row) => !row.hidden);
      const at = seen.indexOf(document.activeElement.closest?.('#list > li'));
      if (at < 0 && document.activeElement !== input) return;
      e.preventDefault();
      const next = seen[at + (e.key === 'ArrowDown' ? 1 : -1)];
      if (next) {
        const name = $('h2 a', next);
        name.focus({ preventScroll: true });
        next.scrollIntoView({ block: 'nearest' });
      } else if (at === 0) input.focus();
    }
  });

  // ---- suggest a project: check the link here, then go on to GitHub

  function repoIn(text) {
    const found = text.trim().match(
      /^(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([a-z\d-]+)\/([\w.-]+?)(?:\.git)?(?:[/?#].*)?$/i,
    );
    return found && `${found[1]}/${found[2]}`;
  }
  const answers = JSON.parse(form.dataset.answers);
  const answer = $('[role=status]', form);
  const least = +form.dataset.min;
  const idOf = (repo) => repo.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let turn = 0;
  function say(kind, values = {}, action) {
    form.dataset.state = kind;
    answer.textContent = kind ? answers[kind].replace(/\{(\w+)\}/g, (_, key) => values[key]) : '';
    if (action) answer.append(' ', action);
    if (kind) answer.scrollIntoView({ block: 'nearest' });
    sky?.guest(kind === 'good' ? values.star : null, edge(answer));
  }
  const send = (repo) => {
    const a = document.createElement('a');
    a.className = 'go';
    a.textContent = answers.send;
    a.href = `${form.action}?${new URLSearchParams({ title: `Suggest ${repo}`, body: `https://github.com/${repo}` })}`;
    return a;
  };
  const listed = (repo) => {
    const id = idOf(repo);
    const known = data.projects.find((project) => project[0] === id || project[4] === id); // by its new name
    if (!known) return false;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'go';
    button.textContent = answers.show;
    button.onclick = () => show(known[0]);
    say('listed', { name: known[1] }, button);
    return true;
  };
  function ask(repo) { // for the search field
    asked = link.value = repo;
    check();
  }
  async function check() {
    const repo = repoIn(link.value);
    const mine = ++turn;
    if (!repo) return say(link.value && 'odd');
    if (listed(repo)) return;
    say('wait');
    try {
      const reply = await fetch(`https://api.github.com/repos/${repo}`, { signal: AbortSignal.timeout(8000) });
      const found = await reply.json();
      if (mine !== turn) return;
      if (reply.status === 404) return say('missing');
      if (!reply.ok) throw new Error(reply.status);
      const { full_name: name, stargazers_count: count } = found;
      if (listed(name)) return; // it may have moved since the link was made
      const values = { name, n: count.toLocaleString('en'), min: least, star: { name: name.split('/')[1], count } };
      if (count < least) say('few', values);
      else say('good', values, send(name));
    } catch {
      if (mine === turn) say('blind', {}, send(repo));
    }
  }
  $('.add').addEventListener('click', (e) => {
    e.preventDefault();
    link.focus({ preventScroll: true });
    form.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    asked = '';
    check();
  });
  link.addEventListener('input', (e) => {
    asked = '';
    turn++;
    say('');
    if (e.inputType === 'insertFromPaste' && repoIn(link.value)) check();
  });

  // ---- page

  $('.theme').addEventListener('click', (e) => {
    const flip = () => {
      save('theme', dark() ? 'light' : 'dark');
      report();
    };
    if (!document.startViewTransition) return flip();
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.toggle('sweep', !calm());
    const change = document.startViewTransition(flip);
    change.finished.finally(() => root.classList.remove('sweep'));
    if (!calm()) {
      change.ready.then(() =>
        root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, {
          duration: 700,
          easing: 'cubic-bezier(.5,0,.2,1)',
          pseudoElement: '::view-transition-new(root)',
        })
      );
    }
  });
  $('.motion').addEventListener('click', () => {
    save('motion', calm() ? 'on' : 'off');
    report();
    if (!calm()) sky?.replay();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', report);
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    try { // the switches may have been used on another page since
      for (const key of ['theme', 'motion']) if (localStorage[key]) root.dataset[key] = localStorage[key];
    } catch {}
    report();
    light();
  });
  document.addEventListener('pointermove', (e) => {
    const lit = e.target.closest?.('#list > li, .find, .suggest');
    if (!lit || e.pointerType === 'touch') return;
    const box = lit.getBoundingClientRect();
    lit.style.setProperty('--x', e.clientX - box.left + 'px');
    lit.style.setProperty('--y', e.clientY - box.top + 'px');
  }, { passive: true });
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    root.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0);
    light();
  };
  addEventListener('scroll', () => {
    card.hidden = true;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  addEventListener('resize', () => {
    slide();
    light();
  });
  document.fonts.ready.then(slide);
  slide();
  onScroll();
  report();
  root.dataset.ready = '';
  const wanted = document.getElementById(location.hash.slice(1));
  if (wanted?.matches('#list > li')) select(wanted, true);
}
