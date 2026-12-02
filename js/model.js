/* Model details page: one template, driven by ?car=<id> and js/config.js (car.detail). */
(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  const id = new URLSearchParams(location.search).get('car');
  const car = S.cars.find(c => c.id === id) || S.cars[0];
  const d = car.detail || {};
  document.title = `${car.name}: BYD concept`;
  document.documentElement.style.setProperty('--accent', car.accent);
  document.documentElement.style.setProperty('--glow', car.glow);

  /* ---------- chrome ---------- */
  if (S.brand.logo) $('#mark').innerHTML = `<img src="${S.brand.logo}" alt="${S.brand.name}">`;
  $('#navLinks').innerHTML = S.nav.map(n => `<a href="index.html#${n.toLowerCase()}">${n}</a>`).join('');
  $('#subName').textContent = car.name;
  $('#barName').textContent = car.name;

  /* ---------- hero ---------- */
  $('#mTag').textContent = d.eyebrow || 'Model';
  $('#mName').textContent = car.name;
  $('#mSub').textContent = d.tagline || car.sub;
  const heroImg = d.heroImg || car.assets.poster;
  $('#heroImg').style.backgroundImage = `url(${heroImg})`;
  if (d.video) {
    const v = $('#heroVideo');
    v.src = d.video; v.poster = heroImg;
    v.addEventListener('canplay', () => { v.classList.add('on'); v.play().catch(() => {}); }, { once: true });
  }
  const stats = d.heroStats || car.stats;
  $('#mStats').innerHTML = stats.map(s => `<div class="mstat">${s.text ? `<b>${s.text}</b>` : `<b data-count="${s.n}" data-d="${s.d}" data-s="${s.suffix}">0</b>`}<span>${s.label}</span></div>`).join('');
  $$('#mStats [data-count]').forEach(count);

  /* ---------- chapters ---------- */
  let chapters = d.chapters;
  if (!chapters) {
    chapters = [{
      id: 'exterior', nav: 'Exterior', title: 'Design, up close.',
      text: 'Hover the pins to explore the details. Concept page: a full gallery for this model is coming.',
      img: car.assets.poster,
      pins: car.zones.map(z => ({ x: z.x + z.w / 2, y: z.y + z.h / 2, tag: z.tag, title: z.title, text: z.text }))
    }];
    if (car.features && car.features.length) chapters.push({ id: 'technology', nav: 'Technology', type: 'features', title: 'Engineered, not assembled.', text: '', features: car.features });
  }

  $('#chapters').innerHTML = chapters.map((c, i) => {
    const n = String(i + 1).padStart(2, '0');
    const head = `<div class="wrap ch-head"><div><span class="num rv">${n} · ${c.nav}</span><h2 class="big rv">${c.title}</h2></div>${c.text ? `<p class="lead rv">${c.text}</p>` : '<div></div>'}</div>`;
    let body = '';
    if (c.type === 'features') {
      body = `<div class="wrap arrows"><button data-dir="-1" aria-label="Previous">←</button><button data-dir="1" aria-label="Next">→</button></div><div class="h-scroll">${(c.features || car.features || []).map(f => `<article class="fcard rv">${f.img ? `<img src="${f.img}" alt="" loading="lazy" draggable="false" onerror="this.remove()">` : ''}<p class="eyebrow">${f.tag}</p><h3>${f.title}</h3></article>`).join('')}</div>`;
    } else {
      const pins = (c.pins || []).map((p, k) => `<button class="pin${k === 0 ? ' on' : ''}" data-k="${k}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.title}"><i></i></button>`).join('');
      const card = (c.pins || []).length ? `<div class="pin-card"><small></small><b></b><p></p><div class="dots">${c.pins.map((_, k) => `<i data-k="${k}" class="${k === 0 ? 'on' : ''}"></i>`).join('')}</div></div>` : '';
      const pts = (c.points || []).length ? `<div class="wrap points">${c.points.map(p => `<div class="point rv"><b>${p.t}</b><p>${p.d}</p></div>`).join('')}</div>` : '';
      body = `<div class="wrap-wide${c.ratio ? ' sq' : ''}"><div class="stage-m rv"${c.ratio ? ` style="--ar:${c.ratio}"` : ''}><div class="frame"><img src="${c.img}" alt="${c.title}" loading="lazy">${pins}</div>${card}</div></div>${pts}`;
    }
    return `<section class="chapter" id="ch${i}" data-nav="${c.nav}">${head}${body}</section>`;
  }).join('');

  // pin interactions
  $$('.chapter').forEach(sec => {
    const pins = chapters[+sec.id.slice(2)].pins || [];
    const card = $('.pin-card', sec); if (!card) return;
    const show = k => {
      const p = pins[k]; card.classList.add('swap');
      setTimeout(() => {
        $('small', card).textContent = p.tag || '';
        $('b', card).textContent = p.title;
        $('p', card).textContent = p.text;
        $$('.pin', sec).forEach(e => e.classList.toggle('on', +e.dataset.k === k));
        $$('.dots i', card).forEach(e => e.classList.toggle('on', +e.dataset.k === k));
        card.classList.remove('swap');
      }, 140);
    };
    sec.addEventListener('click', e => { const t = e.target.closest('.pin, .dots i'); if (t) show(+t.dataset.k); });
    let k = 0; show(0);
    // gentle auto-advance until the user touches it
    let auto = setInterval(() => { k = (k + 1) % pins.length; show(k); }, 5200);
    sec.addEventListener('pointerdown', () => clearInterval(auto), { once: true });
  });

  // feature carousels: arrows + mouse drag
  $$('.chapter').forEach(sec => {
    const fe = $('.h-scroll', sec); if (!fe) return;
    const step = () => (fe.querySelector('.fcard')?.offsetWidth || 400) + 20;
    $$('.arrows button', sec).forEach(b => b.addEventListener('click', () => fe.scrollBy({ left: step() * +b.dataset.dir, behavior: 'smooth' })));
    let drag = null;
    fe.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = { x: e.clientX, s: fe.scrollLeft }; });
    addEventListener('pointermove', e => { if (drag) { fe.style.scrollSnapType = 'none'; fe.scrollLeft = drag.s - (e.clientX - drag.x); } });
    addEventListener('pointerup', () => { if (drag) { drag = null; fe.style.scrollSnapType = ''; } });
    fe.addEventListener('dragstart', e => e.preventDefault());
  });

  // chapter nav
  $('#chapterNav').innerHTML = chapters.map((c, i) => `<a href="#ch${i}" data-i="${i}">${c.nav}</a>`).join('') + '<a href="#drive">Test drive</a>';

  /* ---------- others / banner / form ---------- */
  $('#otherCards').innerHTML = S.cars.filter(c => c.id !== car.id).map(x => `<a class="mcard rv" href="model.html?car=${x.id}"><div class="ph" style="background-image:url(${x.assets.poster})"></div><div class="t"><b>${x.name}</b><span>${x.sub}</span></div></a>`).join('');
  $('#bannerImg').style.backgroundImage = `url(${d.banner || car.assets.poster})`;
  $('#bannerTitle').textContent = car.name;
  $('#modelSelect').innerHTML = S.cars.map(x => `<option${x.id === car.id ? ' selected' : ''}>${x.name}</option>`).join('');

  const form = $('#form'), msg = $('#msg');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const bad = ['name', 'email'].filter(k => !f[k] || (k === 'email' && !/^\S+@\S+\.\S+$/.test(f[k])));
    $$('input', form).forEach(i => i.classList.toggle('bad', bad.includes(i.name)));
    if (bad.length) { msg.style.color = '#ff7a7a'; return msg.textContent = 'Please enter a valid name and email.'; }
    msg.style.color = '';
    if (S.brand.endpoint) {
      try { await fetch(S.brand.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) }); msg.textContent = 'Thanks! We will confirm your slot shortly.'; form.reset(); }
      catch { msg.textContent = 'Could not send. Please try again.'; }
    } else {
      location.href = `mailto:${S.brand.dealerEmail}?subject=${encodeURIComponent('Test drive: ' + f.model)}&body=${encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\nCity: ${f.city}`)}`;
      msg.textContent = 'Opening your email app…';
    }
  });

  /* ---------- scroll behaviours ---------- */
  const sub = $('#subnav'), hero = $('#overview');
  const links = $$('#chapterNav a[data-i]');
  let ticking = false;
  function onScroll() {
    ticking = false;
    sub.classList.toggle('on', scrollY > hero.offsetHeight * .6);
    const vh = innerHeight;
    $$('.stage-m').forEach(st => {
      const r = st.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height));
      st.style.setProperty('--s', (1.12 - .1 * p).toFixed(3));
    });
    let cur = -1;
    $$('.chapter').forEach((c, i) => { if (c.getBoundingClientRect().top < vh * .45) cur = i; });
    if ($('#drive').getBoundingClientRect().top < vh * .45) cur = links.length;
    $$('#chapterNav a').forEach((a, i) => a.classList.toggle('on', i === cur));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .15 });
  $$('.rv').forEach(el => io.observe(el));

  function count(el) {
    const end = +el.dataset.count, dp = +el.dataset.d, s = el.dataset.s, t0 = performance.now() + 400;
    (function f(t) {
      const k = clamp((t - t0) / 1600), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dp).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + s;
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
})();
