/* Projet d'accueil – Zaineb Herbag : JavaScript léger, sans dépendance */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  // Année du pied de page
  var year = doc.getElementById('annee');
  if (year) year.textContent = new Date().getFullYear();

  // --- Menu mobile ---
  var toggle = doc.querySelector('.nav-toggle');
  var menu = doc.getElementById('menu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // --- Journée type : onglets (matin, midi, après-midi, fin de journée) ---
  var stage = doc.getElementById('journee');
  var tabs = $all('[data-day] [role="tab"]');
  var panels = tabs.map(function (t) { return doc.getElementById(t.getAttribute('aria-controls')); });

  function selectTab(index, focus) {
    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (panels[i]) panels[i].hidden = !on;
    });
    if (stage) stage.setAttribute('data-moment', tabs[index].getAttribute('data-moment'));
    if (focus) tabs[index].focus();
  }

  if (tabs.length) {
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(i); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); selectTab(next, true); }
      });
    });
    selectTab(0);
  }

  // --- Vigilance : tout déplier / tout replier ---
  var accs = $all('.acc');
  var accBtn = doc.querySelector('[data-acc-toggle]');
  function syncAccBtn() {
    if (!accBtn) return;
    var allOpen = accs.every(function (d) { return d.open; });
    accBtn.textContent = allOpen ? 'Tout replier' : 'Tout déplier';
    accBtn.setAttribute('aria-pressed', String(allOpen));
  }
  if (accBtn && accs.length) {
    accBtn.hidden = false;
    accs.forEach(function (d) { d.addEventListener('toggle', syncAccBtn); });
    accBtn.addEventListener('click', function () {
      var open = !accs.every(function (d) { return d.open; });
      accs.forEach(function (d) { d.open = open; });
      syncAccBtn();
    });
    syncAccBtn();
  }

  // --- Documents à préparer : liste à cocher mémorisée sur l'appareil ---
  var boxes = $all('.checklist input[type="checkbox"]');
  var counter = doc.querySelector('[data-check-count]');
  var storeKey = 'zh-documents-prets';

  function readStore() {
    try { return JSON.parse(window.localStorage.getItem(storeKey)) || []; } catch (e) { return []; }
  }
  function writeStore() {
    var state = boxes.map(function (b) { return b.checked; });
    try { window.localStorage.setItem(storeKey, JSON.stringify(state)); } catch (e) { /* stockage indisponible : on continue */ }
  }
  function updateCount() {
    if (counter) counter.textContent = boxes.filter(function (b) { return b.checked; }).length;
  }
  if (boxes.length) {
    var saved = readStore();
    boxes.forEach(function (b, i) {
      b.checked = !!saved[i];
      b.addEventListener('change', function () { writeStore(); updateCount(); });
    });
    var progress = doc.querySelector('.check-progress');
    if (progress) progress.hidden = false;
    updateCount();
  }

  // --- Impression / export PDF : tout est déplié et visible ---
  var printState = null;

  function prepareForPrint() {
    if (printState) return;
    printState = {
      acc: accs.map(function (d) { return d.open; }),
      panels: panels.map(function (p) { return p ? p.hidden : false; })
    };
    accs.forEach(function (d) { d.open = true; });
    panels.forEach(function (p) { if (p) p.hidden = false; });
    $all('.reveal').forEach(function (el) { el.classList.add('visible'); });
    $all('.stairs').forEach(function (el) { el.classList.add('in'); });
    $all('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
  }
  function restoreAfterPrint() {
    if (!printState) return;
    accs.forEach(function (d, i) { d.open = printState.acc[i]; });
    panels.forEach(function (p, i) { if (p) p.hidden = printState.panels[i]; });
    printState = null;
    syncAccBtn();
  }

  window.addEventListener('beforeprint', prepareForPrint);
  window.addEventListener('afterprint', restoreAfterPrint);

  $all('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMenu(false);
      prepareForPrint();
      window.print();
    });
  });

  // --- Lien actif dans le menu (selon la section visible) ---
  var links = $all('.main-nav a[href^="#"]');
  var sections = links
    .map(function (a) { return doc.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if (hasIO && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var current = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('active', current);
          if (current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  // --- Toise des âges : la ligne « grandit » avec le défilement ---
  var toise = doc.querySelector('[data-toise]');
  if (toise) {
    var steps = Array.prototype.slice.call(toise.children);
    var ticking = false;

    var measure = function () {
      ticking = false;
      var box = toise.getBoundingClientRect();
      var mark = window.innerHeight * 0.62;
      var fill = Math.max(0, Math.min(box.height, mark - box.top));
      toise.style.setProperty('--fill', fill + 'px');
      steps.forEach(function (li) {
        li.classList.toggle('reached', li.getBoundingClientRect().top + 34 < mark);
      });
    };
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(measure);
    };

    if (reduceMotion) {
      toise.style.setProperty('--fill', toise.offsetHeight + 'px');
      steps.forEach(function (li) { li.classList.add('reached'); });
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      measure();
    }
  }

  // --- Apparition douce au défilement (amélioration progressive) ---
  if (hasIO && !reduceMotion) {
    root.classList.add('reveal-on');

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add(entry.target.classList.contains('stairs') ? 'in' : 'visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });

    $all('.reveal, [data-stairs]').forEach(function (el) { io.observe(el); });
  }
})();
