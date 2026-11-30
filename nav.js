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
    var dock = document.createElement('div');
    dock.id = 'math-hub-dock';
    dock.setAttribute('role', 'navigation');
    dock.setAttribute('aria-label', 'Concept navigation');

    var style = document.createElement('style');
    style.textContent = [
      '#math-hub-dock{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;display:flex;gap:6px;align-items:center;padding:8px 10px;border-radius:999px;background:rgba(15,23,42,0.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(148,163,184,0.25);box-shadow:0 10px 30px rgba(0,0,0,0.35);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:calc(100vw - 24px);overflow-x:auto;}',
      '#math-hub-dock a{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;font-size:12px;font-weight:600;text-decoration:none;color:#cbd5e1;white-space:nowrap;transition:background .15s,color .15s;}',
      '#math-hub-dock a:hover{background:rgba(148,163,184,0.18);color:#fff;}',
      '#math-hub-dock a.active{background:#2563eb;color:#fff;}',
      '#math-hub-dock .hub-dot{width:6px;height:6px;border-radius:50%;background:#22c55e;display:inline-block;}'
    ].join('');
    document.head.appendChild(style);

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
      dock.appendChild(a);
    });

    document.body.appendChild(dock);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildDock);
  } else {
    buildDock();
  }
})();