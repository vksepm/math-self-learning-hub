(function () {
  'use strict';

  // Detect whether this page lives inside the concepts/ folder so links resolve
  // correctly both when served over http:// and when opened via file://.
  var path = (window.location.pathname || '').replace(/\\/g, '/');
  var inConcepts = /\/concepts\//i.test(path);

  var homeHref = inConcepts ? '../index.html' : 'index.html';
  var conceptHref = function (file) {
    return inConcepts ? file : ('concepts/' + file);
  };

  var concepts = [
    { title: 'Home', href: homeHref },
    { title: 'Modular Arithmetic', href: conceptHref('modular-arithmetic.html') },
    { title: 'GCD & LCM Geometry', href: conceptHref('gcd-lcm-geometry.html') },
    { title: 'GCD & LCM State Machine', href: conceptHref('gcd-lcm-state-machine.html') },
    { title: 'Howell Sets & Coprime Pairs', href: conceptHref('math_concept_explorer_howell_sets_coprime_factor_pairs.html') },
    { title: 'Integer Terms in Sequences', href: conceptHref('math_concept_explorer_integer_terms_in_arithmetic_sequences.html') },
    { title: 'Recursive String Substitution', href: conceptHref('recursive_string_substitution_concept_explorer.html') },
    { title: 'Arithmetic Sequences & Series', href: conceptHref('step_by_step_math_arithmetic_sequences_series_limits.html') },
    { title: 'Arithmetic Sequences (Grade 8)', href: conceptHref('step_by_step_math_arithmetic_sequences_series_limits-grade8.html') },
    { title: 'Limit Explorer', href: conceptHref('the_limit_explorer_getting_arbitrarily_close_grade_8_to_pre_calculus.html') },
    { title: 'Polynomial Identities', href: conceptHref('math_concept_explorer_polynomial_identities.html') }
  ];

  function currentFile() {
    var p = path.split('/').pop() || 'index.html';
    try { p = decodeURIComponent(p); } catch (e) {}
    return p.toLowerCase();
  }

  function buildDock() {
    if (document.getElementById('math-hub-dock')) return;
    var dock = document.createElement('nav');
    dock.id = 'math-hub-dock';
    dock.setAttribute('role', 'navigation');
    dock.setAttribute('aria-label', 'Concept navigation');

    var style = document.createElement('style');
    style.textContent = [
      '#math-hub-dock{position:fixed;top:84px;right:16px;z-index:9999;width:min(280px,calc(100vw - 32px));font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;}',
      '#math-hub-dock .hub-toggle{display:flex;align-items:center;gap:8px;margin-left:auto;height:40px;padding:0 12px;border:1px solid #cbd5e1;border-radius:999px;background:#ffffff;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 24px rgba(15,23,42,0.16);color:#0f172a;font-size:12px;font-weight:700;cursor:pointer;}',
      '#math-hub-dock .hub-toggle:hover{background:#f1f5f9;}',
      '#math-hub-dock .hub-toggle:focus-visible{outline:3px solid rgba(99,102,241,0.45);outline-offset:2px;}',
      '#math-hub-dock .hub-menu{display:none;margin-top:8px;padding:8px;border:1px solid #e2e8f0;border-radius:14px;background:#ffffff;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 16px 40px rgba(15,23,42,0.18);max-height:min(520px,calc(100vh - 140px));overflow-y:auto;}',
      '#math-hub-dock.open .hub-menu{display:flex;flex-direction:column;gap:2px;}',
      '#math-hub-dock a{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:8px;font-size:13px;font-weight:600;text-decoration:none;color:#334155;line-height:1.25;transition:background .15s,color .15s;}',
      '#math-hub-dock a:hover{background:#e2e8f0;color:#0f172a;}',
      '#math-hub-dock a.active{background:#2563eb;color:#fff;}',
      '#math-hub-dock .hub-dot{width:7px;height:7px;flex:none;border-radius:50%;background:#22c55e;}',
      '#math-hub-dock .chevron{margin-left:auto;font-size:10px;transition:transform .15s;}',
      '#math-hub-dock.open .chevron{transform:rotate(180deg);}',
      '@media (max-width:640px){#math-hub-dock{top:72px;right:12px;}}'
    ].join('');
    document.head.appendChild(style);

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'hub-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'math-hub-menu');
    toggle.innerHTML = '<span class="hub-dot"></span><span>Concepts</span><span class="chevron" aria-hidden="true">▼</span>';

    var menu = document.createElement('div');
    menu.id = 'math-hub-menu';
    menu.className = 'hub-menu';

    var here = currentFile();
    concepts.forEach(function (c) {
      var a = document.createElement('a');
      a.href = c.href;
      a.textContent = c.title;
      var cFile = (c.href.split('/').pop() || '').toLowerCase();
      if (cFile === here) a.classList.add('active');
      if (c.title === 'Home' && (here === 'index.html' || here === '')) a.classList.add('active');
      if (c.title === 'Home') {
        var dot = document.createElement('span');
        dot.className = 'hub-dot';
        a.insertBefore(dot, a.firstChild);
      }
      menu.appendChild(a);
    });

    toggle.addEventListener('click', function () {
      var open = dock.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        dock.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!dock.contains(event.target)) {
        dock.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    dock.appendChild(toggle);
    dock.appendChild(menu);
    document.body.appendChild(dock);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildDock);
  } else {
    buildDock();
  }
})();