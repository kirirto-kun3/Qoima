/* ==========================================================================
   Hero SVG Constellation / Circuit Board Animation — Qoima Automation
   No external dependencies. Wrapped in an IIFE.
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var VIEWBOX = 600;
  var NODE_COUNT = 40;
  var ACTIVE_COUNT = 4;
  var CONNECTION_DIST = 150;
  var MIN_VELOCITY = 0.1;
  var MAX_VELOCITY = 0.3;
  var PULSE_INTERVAL = 3000;
  var PULSE_DURATION = 600;

  var svg = document.getElementById('hero-svg');
  if (!svg) return;

  svg.setAttribute('viewBox', '0 0 ' + VIEWBOX + ' ' + VIEWBOX);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  // ------------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------------

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function dist(a, b) {
    var dx = a.x - b.x;
    var dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function createSVG(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) {
      if (attrs.hasOwnProperty(k)) {
        el.setAttribute(k, attrs[k]);
      }
    }
    return el;
  }

  // ------------------------------------------------------------------
  // Build nodes
  // ------------------------------------------------------------------

  var nodes = [];
  var lineGroup = createSVG('g', {});
  var nodeGroup = createSVG('g', {});
  svg.appendChild(lineGroup);
  svg.appendChild(nodeGroup);

  for (var i = 0; i < NODE_COUNT; i++) {
    var isActive = i < ACTIVE_COUNT;
    var baseR = isActive ? rand(5, 6) : rand(2, 3);
    var fill = isActive ? '#E8722A' : '#CDFF00';
    var opacity = isActive ? '0.8' : '0.6';

    var angle = Math.random() * Math.PI * 2;
    var speed = rand(MIN_VELOCITY, MAX_VELOCITY);
    var x = rand(baseR, VIEWBOX - baseR);
    var y = rand(baseR, VIEWBOX - baseR);

    var node = {
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseR: baseR,
      el: createSVG('circle', {
        cx: x,
        cy: y,
        r: baseR,
        fill: fill,
        opacity: opacity
      })
    };

    nodeGroup.appendChild(node.el);
    nodes.push(node);
  }

  // ------------------------------------------------------------------
  // Line pool — reuse SVG line elements to avoid GC churn
  // ------------------------------------------------------------------

  var lines = [];
  var pairs = [];
  var pairCount = 0;

  function ensureLines(count) {
    while (lines.length < count) {
      var line = createSVG('line', {
        stroke: '#2A2A35',
        'stroke-width': '1'
      });
      lineGroup.appendChild(line);
      lines.push(line);
    }
  }

  // ------------------------------------------------------------------
  // Pulse effect
  // ------------------------------------------------------------------

  var lastPulse = 0;
  var pulsingNode = null;
  var pulseStart = 0;

  function tickPulse(now) {
    if (now - lastPulse > PULSE_INTERVAL) {
      lastPulse = now;
      pulsingNode = nodes[Math.floor(Math.random() * nodes.length)];
      pulseStart = now;
    }

    if (pulsingNode) {
      var elapsed = now - pulseStart;
      if (elapsed < PULSE_DURATION) {
        var progress = elapsed / PULSE_DURATION;
        var scale = 1 + 1.5 * Math.sin(progress * Math.PI);
        pulsingNode.el.setAttribute('r', pulsingNode.baseR * scale);
      } else {
        pulsingNode.el.setAttribute('r', pulsingNode.baseR);
        pulsingNode = null;
      }
    }
  }

  // ------------------------------------------------------------------
  // Main animation frame
  // ------------------------------------------------------------------

  var isVisible = true;
  var rafId = null;

  function frame(timestamp) {
    if (!isVisible) return;

    // Move nodes
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x <= n.baseR || n.x >= VIEWBOX - n.baseR) {
        n.vx = -n.vx;
        n.x = Math.max(n.baseR, Math.min(VIEWBOX - n.baseR, n.x));
      }
      if (n.y <= n.baseR || n.y >= VIEWBOX - n.baseR) {
        n.vy = -n.vy;
        n.y = Math.max(n.baseR, Math.min(VIEWBOX - n.baseR, n.y));
      }

      n.el.setAttribute('cx', n.x);
      n.el.setAttribute('cy', n.y);
    }

    // Recalculate connections (reuse pairs array)
    pairCount = 0;

    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var d = dist(nodes[a], nodes[b]);
        if (d < CONNECTION_DIST) {
          if (pairCount < pairs.length) {
            pairs[pairCount].a = a;
            pairs[pairCount].b = b;
            pairs[pairCount].d = d;
          } else {
            pairs.push({ a: a, b: b, d: d });
          }
          pairCount++;
        }
      }
    }

    ensureLines(pairCount);

    for (var li = 0; li < lines.length; li++) {
      if (li < pairCount) {
        var p = pairs[li];
        var na = nodes[p.a];
        var nb = nodes[p.b];
        var opacity = (1 - p.d / CONNECTION_DIST) * 0.6;
        lines[li].setAttribute('x1', na.x);
        lines[li].setAttribute('y1', na.y);
        lines[li].setAttribute('x2', nb.x);
        lines[li].setAttribute('y2', nb.y);
        lines[li].setAttribute('opacity', opacity);
        lines[li].style.display = '';
      } else {
        lines[li].style.display = 'none';
      }
    }

    // Pulse
    tickPulse(timestamp || performance.now());

    rafId = requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------
  // Visibility — pause when hero is off-screen
  // ------------------------------------------------------------------

  function startAnimation() {
    if (!isVisible) {
      isVisible = true;
      rafId = requestAnimationFrame(frame);
    }
  }

  function stopAnimation() {
    isVisible = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if (typeof IntersectionObserver !== 'undefined') {
    var heroSection = svg.closest('.hero') || svg.parentElement;
    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        startAnimation();
      } else {
        stopAnimation();
      }
    }, { threshold: 0 });

    observer.observe(heroSection);
  }

  // Always start once — the observer will pause/resume as needed
  startAnimation();
})();
