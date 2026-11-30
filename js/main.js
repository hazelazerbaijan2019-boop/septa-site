/* SEPTA · hərəkət və interaktiv hissələr */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const desktop = () => innerWidth > 900;
  $('#yr').textContent = new Date().getFullYear();

  // ---------- menyu ----------
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > innerHeight * 0.9);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ---------- telefon menyusu ----------
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = on => { menu.hidden = !on; burger.setAttribute('aria-expanded', on ? 'true' : 'false'); document.documentElement.style.overflow = on ? 'hidden' : ''; if (window.__lenis) window.__lenis[on ? 'stop' : 'start'](); if (on) nav.classList.add('is-solid'); else onScroll(); };
  burger.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 900 && !menu.hidden) setMenu(false); });

  // ---------- sistem sayğacı ----------
  const sysNo = $('#sysNo'), sysBar = $('#sysBar'), SYS = $$('.sys').length;
  const setSys = pr => { const i = Math.min(SYS, Math.max(1, Math.round(pr * (SYS - 1)) + 1)); sysNo.textContent = String(i).padStart(2, '0'); sysBar.style.transform = 'scaleX(' + (i / SYS) + ')'; };
  const trackEl = $('#track');
  trackEl.addEventListener('scroll', () => { const m = trackEl.scrollWidth - trackEl.clientWidth; if (m > 0) setSys(trackEl.scrollLeft / m); }, { passive: true });

  // ---------- rəng seçimi ----------
  const colors = $('#rengler'), cname = $('#colorName');
  $$('.sw').forEach(b => b.addEventListener('click', () => {
    $$('.sw').forEach(x => x.classList.toggle('is-on', x === b));
    colors.style.setProperty('--door', getComputedStyle(b).getPropertyValue('--s').trim());
    $$('.rd__leaf, .rd--post').forEach(d => d.classList.toggle('is-wood', !!b.dataset.wood));
    cname.textContent = b.dataset.name;
  }));

  // ---------- layihə süzgəci və böyütmə ----------
  const phs = $$('.ph');
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.toggle('is-on', x === c));
    const f = c.dataset.f;
    phs.forEach(p => p.classList.toggle('is-off', f !== 'all' && p.dataset.c !== f));
    if (hasGsap) ScrollTrigger.refresh();
  }));
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'); let cur = 0, lastFocus = null;
  const shown = () => phs.filter(p => !p.classList.contains('is-off'));
  const show = i => { const L = shown(); if (!L.length) return; cur = (i + L.length) % L.length; const im = $('img', L[cur]); lbImg.src = im.src; lbImg.alt = im.alt; lbCap.textContent = im.alt + ' · ' + (cur + 1) + ' / ' + L.length; };
  const open = p => { lastFocus = p; lb.hidden = false; document.documentElement.style.overflow = 'hidden'; if (window.__lenis) window.__lenis.stop(); show(shown().indexOf(p)); $('#lbX').focus(); };
  const close = () => { lb.hidden = true; document.documentElement.style.overflow = ''; if (window.__lenis) window.__lenis.start(); if (lastFocus) lastFocus.focus(); };
  phs.forEach(p => p.addEventListener('click', () => open(p)));
  $('#lbX').addEventListener('click', close); $('#lbP').addEventListener('click', () => show(cur - 1)); $('#lbN').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

  // ---------- sorğu forması: hazır mesajı WhatsApp-da açır ----------
  const form = $('#form'), err = $('#formErr');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), ad = String(d.get('ad') || '').trim(), tel = String(d.get('tel') || '').trim();
    if (ad.length < 2) { err.textContent = 'Adınızı yazın.'; form.ad.focus(); return; }
    if (tel.replace(/\D/g, '').length < 9) { err.textContent = 'Telefon nömrənizi tam yazın.'; form.tel.focus(); return; }
    err.textContent = '';
    const msg = ['Salam, SEPTA.', 'Ad: ' + ad, 'Telefon: ' + tel, 'Sistem: ' + d.get('sistem'), String(d.get('qeyd') || '').trim() ? 'Qeyd: ' + String(d.get('qeyd')).trim() : ''].filter(Boolean).join('\n');
    window.open('https://wa.me/994517236896?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  // ---------- "Haqqımızda" cümləsini sözlərə böl ----------
  const say = $('#say');
  say.innerHTML = say.textContent.trim().split(/\s+/).map(w => '<span class="w">' + w + '</span>').join(' ');
  const words = $$('.w', say);

  if (reduce || !hasGsap) { words.forEach(w => w.classList.add('on')); return; }

  // ---------- GSAP ----------
  document.documentElement.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = window.__lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: 0 }); } }));
  }

  // 1 · qapılar açılır
  const lockTxt = $('.door__lock b');
  nav.classList.add('is-hidden');
  gsap.set('.hero__copy > *, .hero__photo', { opacity: 0, y: 40 });
  const hero = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=130%', pin: true, scrub: 0.6, onUpdate: s => { nav.classList.toggle('is-hidden', s.progress < 0.35); lockTxt.textContent = s.progress > 0.07 ? 'AÇIQ' : 'BOŞ'; } } });
  hero.to('.cabin__hint', { opacity: 0, duration: 0.12 }, 0)
    .to('.door--l', { rotateY: -96, ease: 'power2.inOut', duration: 1 }, 0.05)
    .to('.door--r', { rotateY: 96, ease: 'power2.inOut', duration: 1 }, 0.05)
    .to('.cabin__rail', { yPercent: -120, duration: 0.3 }, 0.75)
    .to('.hero__copy > *, .hero__photo', { opacity: 1, y: 0, stagger: 0.07, duration: 0.5, ease: 'power2.out' }, 0.45)
    .to({}, { duration: 0.25 });

  // 2 · panelin qatları ayrılır
  const slab = $('.slab');
  gsap.fromTo(slab, { '--gap': '0px', '--lab': 0 }, { '--gap': desktop() ? '34px' : '26px', '--lab': 1, ease: 'none', scrollTrigger: { trigger: slab, start: 'top 75%', end: 'top 25%', scrub: 0.5 } });
  gsap.from('.props li', { opacity: 0, y: 30, stagger: 0.1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: '.props', start: 'top 82%' } });

  // 3 · sistemlər yan-yana sürüşür (yalnız böyük ekran)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('#track'), dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.systems__pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, onUpdate: st => setSys(st.progress) } });
  });

  // 4 · kabin sırası qalxır
  gsap.from('.rd', { yPercent: 14, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '#row', start: 'top 80%' } });

  // 5 · fotolar
  gsap.utils.toArray('.ph').forEach(p => gsap.from(p, { opacity: 0, y: 40, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: p, start: 'top 92%' } }));

  // 6 · cümlə söz-söz açılır
  ScrollTrigger.create({ trigger: say, start: 'top 80%', end: 'bottom 45%', scrub: true, onUpdate: s => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); } });

  // başlıqlar
  gsap.utils.toArray('.display, .eyebrow').forEach(h => { if (h.closest('.hero')) return; gsap.from(h, { opacity: 0, y: 34, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }); });

  // oxuma xətti
  gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });

  // hərəkətli zolaq
  gsap.fromTo('#band', { xPercent: 0 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });

  // son: qapılar yenidən bağlanır
  const outro = { trigger: '.outro', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 };
  gsap.fromTo('.outro__door--l', { xPercent: -100 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: outro });
  gsap.fromTo('.outro__door--r', { xPercent: 100 }, { xPercent: 0, ease: 'power2.out', scrollTrigger: outro });

  // kursor izləyicisi
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const cur = $('#cur'), mx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }), my = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('mousemove', e => { cur.classList.add('is-on'); mx(e.clientX); my(e.clientY); const t = e.target.closest ? e.target : null; cur.classList.toggle('is-view', !!(t && t.closest('.ph'))); cur.classList.toggle('is-link', !!(t && !t.closest('.ph') && t.closest('a, button, .sys, .rd, select, input, textarea'))); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
