/* ============================================================
   stage.js — drives the [data-stage] attribute on <body>.
   Reads existing game globals (no game logic changes).
   ============================================================ */
(function () {
  'use strict';

  var STAGES = [
    { id: 'i',   name: 'Workshop',     test: function () { return true; } },
    { id: 'ii',  name: 'Industrial',   test: function () { return (typeof factoryLevel !== 'undefined' && factoryLevel > 0) || (typeof clips !== 'undefined' && clips >= 1000); } },
    { id: 'iii', name: 'Computational',test: function () { return (typeof quantumCompiler !== 'undefined' && quantumCompiler) || (typeof qCompDisplay !== 'undefined' && document.getElementById('qCompDisplay') && document.getElementById('qCompDisplay').textContent !== '0') || (document.querySelectorAll && document.querySelectorAll('.qChip.active').length > 0); } },
    { id: 'iv',  name: 'Spacefaring',  test: function () { return (typeof probeCount !== 'undefined' && probeCount > 0) || (typeof probes !== 'undefined' && probes > 0); } },
    { id: 'v',   name: 'Cosmic',       test: function () { return (typeof prestigeUcounter !== 'undefined' && document.getElementById('prestigeUcounter') && parseInt(document.getElementById('prestigeUcounter').textContent, 10) > 0) || (typeof clips !== 'undefined' && clips >= 1e15); } }
  ];

  function resolveStage() {
    var chosen = STAGES[0].id;
    for (var i = 0; i < STAGES.length; i++) {
      try { if (STAGES[i].test()) chosen = STAGES[i].id; } catch (e) { /* globals not yet defined, keep lower */ }
    }
    return chosen;
  }

  function apply() {
    var stage = resolveStage();
    if (document.body.getAttribute('data-stage') !== stage) {
      var prev = document.body.getAttribute('data-stage');
      document.body.setAttribute('data-stage', stage);
      // Log the transition once
      if (prev && prev !== stage) {
        var name = STAGES.filter(function (s) { return s.id === stage; })[0].name;
        if (typeof addConsole !== 'function' && document.getElementById('readout1')) {
          // Fallback: write directly to the latest console line
          document.getElementById('readout1').textContent = '[SYSTEM] Stage ' + stage.toUpperCase() + ' reached — ' + name;
        }
      }
    }
  }

  // Run on load and on every animation frame (cheap — 1 attribute read)
  document.addEventListener('DOMContentLoaded', function () {
    apply();
    setInterval(apply, 1000);
  });

  // Also try immediately in case DOMContentLoaded already fired
  if (document.readyState !== 'loading') apply();
})();
