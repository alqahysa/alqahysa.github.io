/* Shared architecture-diagram renderer (guides + case studies).
   window.Diagram.flow(spec, options) → <figure>. Grid layout: nodes sit in cols/rows; edges are routed orthogonally.
   spec: { title, note, cols, colW, gx, gy, groups:[{label,nodes,main,dashed}], nodes:[{id,col,row,span,label,sub,tone,main,alert,shape,step}],
           edges:[{from,to,label,kind:ok|fail|line,route:hv|around}] }
   options (all optional): { stepExists(n), stepLabel(n), goLabel(n), go(n), hint } */
(function () {
  'use strict';
  var SVG = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'className') n.className = v; else if (k === 'text') n.textContent = v; else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function s(tag, attrs, kids) {
    var n = document.createElementNS(SVG, tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null) return;
      if (k === 'text') n.textContent = v; else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(c); });
    return n;
  }

  /** Grid-based flow diagram: nodes sit in cols/rows, edges are routed orthogonally. */
  function flowDiagram(d, o) {
    o = o || {};
    var hasGroups = d.groups && d.groups.length;
    var colW = d.colW || 240, gx = d.gx || 52, gy = d.gy || (hasGroups ? 76 : 58), rowH = 64, pad = 18;
    var around = d.edges.some(function (e) { return e.route === 'around'; });
    var top = hasGroups ? 40 : 16;
    var rows = 0, cols = d.cols || 1;
    var byId = {};
    d.nodes.forEach(function (n) {
      var span = n.span || 1;
      var x = pad + n.col * (colW + gx), w = span * colW + (span - 1) * gx;
      var y = top + n.row * (rowH + gy);
      var dia = n.shape === 'diamond' ? 8 : 0;  // diamond tips stick out of the row box
      byId[n.id] = { n: n, x: x, y: y - dia, w: w, h: rowH + 2 * dia, cx: x + w / 2, cy: y + rowH / 2, ry: y };
      rows = Math.max(rows, n.row + 1); cols = Math.max(cols, n.col + span);
    });
    var W = pad * 2 + cols * colW + (cols - 1) * gx + (around ? 36 : 0);
    var H = top + rows * (rowH + gy) - gy + 22;
    var uid = 'dg' + Math.random().toString(36).slice(2, 8);
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': d.title, direction: 'ltr' });
    svg.style.minWidth = Math.min(W, 620) + 'px';
    svg.style.maxWidth = W + 'px';

    var defs = s('defs');
    ['', 'ok', 'fail'].forEach(function (k) {
      defs.appendChild(s('marker', { id: uid + (k || 'def'), viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' },
        [s('path', { d: 'M0 0L10 5L0 10z', 'class': 'dg-arrow ' + k })]));
    });
    svg.appendChild(defs);

    // groups (drawn first, behind everything)
    (d.groups || []).forEach(function (g) {
      var ms = g.nodes.map(function (id) { return byId[id]; }).filter(Boolean);
      if (!ms.length) return;
      var x1 = Math.min.apply(null, ms.map(function (m) { return m.x; })) - 12;
      var y1 = Math.min.apply(null, ms.map(function (m) { return m.y; })) - 32;
      var x2 = Math.max.apply(null, ms.map(function (m) { return m.x + m.w; })) + 12;
      var y2 = Math.max.apply(null, ms.map(function (m) { return m.y + m.h; })) + 12;
      svg.appendChild(s('g', { 'class': 'dg-group' + (g.main ? ' main' : '') + (g.dashed ? ' dashed' : '') }, [
        s('rect', { x: x1, y: y1, width: x2 - x1, height: y2 - y1, rx: 8 }),
        s('text', { x: x1 + 12, y: y1 + 20, text: g.label })
      ]));
    });

    // edges
    var labels = [];
    d.edges.forEach(function (e) {
      var a = byId[e.from], b = byId[e.to]; if (!a || !b) return;
      var kind = e.kind || '', pts;
      var overlapX = a.x < b.x + b.w && b.x < a.x + a.w;
      if (kind === 'line') {
        var down = b.y > a.y;
        pts = [[a.cx, down ? a.y + a.h : a.y], [b.cx, down ? b.y : b.y + b.h]];
      } else if (e.route === 'around') {
        // leave on the right, travel down the outside margin, come back in on the right
        var X = pad + cols * colW + (cols - 1) * gx + 22;
        pts = [[a.x + a.w, a.cy], [X, a.cy], [X, b.cy], [b.x + b.w, b.cy]];
      } else if (e.route === 'hv') {
        var right = b.cx > a.cx;
        pts = [[right ? a.x + a.w : a.x, a.cy], [b.cx, a.cy], [b.cx, b.y > a.y ? b.y : b.y + b.h]];
      } else if (a.n.row === b.n.row) {
        var toRight = b.x > a.x;
        pts = [[toRight ? a.x + a.w : a.x, a.cy], [toRight ? b.x : b.x + b.w, b.cy]];
      } else if (overlapX) {
        var xx = a.w <= b.w ? a.cx : b.cx;
        pts = b.y > a.y ? [[xx, a.y + a.h], [xx, b.y]] : [[xx, a.y], [xx, b.y + b.h]];
      } else {
        var below = b.y > a.y;
        var y0 = below ? a.y + a.h : a.y, y3 = below ? b.y : b.y + b.h, off = hasGroups ? 26 : gy / 2, my = below ? y0 + off : y0 - off;
        pts = [[a.cx, y0], [a.cx, my], [b.cx, my], [b.cx, y3]];
      }
      var dstr = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1]; }).join(' ');
      var path = s('path', { d: dstr, 'class': 'dg-edge ' + kind });
      if (kind !== 'line') path.setAttribute('marker-end', 'url(#' + uid + (kind === 'ok' || kind === 'fail' ? kind : 'def') + ')');
      svg.appendChild(path);
      if (e.label) {
        // label on the longest segment
        var best = 0, bi = 0;
        for (var i = 0; i < pts.length - 1; i++) {
          var len = Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]);
          if (len > best) { best = len; bi = i; }
        }
        var p1 = pts[bi], p2 = pts[bi + 1], vertical = p1[0] === p2[0];
        var outside = e.route === 'around';
        labels.push(s('text', {
          'class': 'dg-elabel ' + kind,
          x: vertical ? p1[0] + (outside ? -8 : 8) : (p1[0] + p2[0]) / 2, y: vertical ? Math.min(p1[1], p2[1]) + Math.min(24, Math.abs(p2[1] - p1[1]) / 2) + 4 : p1[1] - 8,
          'text-anchor': vertical ? (outside ? 'end' : 'start') : 'middle', text: e.label
        }));
      }
    });

    // nodes
    d.nodes.forEach(function (n) {
      var m = byId[n.id];
      var cls = 'dg-node' + (n.main ? ' main' : '') + (n.alert ? ' alert' : '') + (n.step != null ? ' link' : '');
      var g = s('g', { 'class': cls });
      if (n.shape === 'diamond') {
        var dw = Math.min(m.w, 220) / 2;
        g.appendChild(s('polygon', { points: [m.cx - dw, m.cy, m.cx, m.y, m.cx + dw, m.cy, m.cx, m.y + m.h].join(' ') }));
        g.appendChild(s('text', { 'class': 'label', x: m.cx, y: m.cy + 5, 'text-anchor': 'middle', text: n.label }));
      } else {
        g.appendChild(s('rect', { 'class': 'box', x: m.x, y: m.y, width: m.w, height: m.h, rx: 6 }));
        if (n.tone) g.appendChild(s('rect', { 'class': 'strip ' + n.tone, x: m.x, y: m.y + 10, width: 5, height: m.h - 20, rx: 2.5 }));
        g.appendChild(s('text', { 'class': 'label', x: m.x + 16, y: n.sub ? m.y + 27 : m.cy + 5, text: n.label }));
        if (n.sub) g.appendChild(s('text', { 'class': 'sub', x: m.x + 16, y: m.y + 46, text: n.sub }));
      }
      if (n.step != null && o.stepExists && o.stepExists(n.step)) {
        var tag = o.stepLabel(n.step);
        var pw = tag.length * 6.6 + 14;
        g.appendChild(s('g', { 'class': 'pill' }, [
          s('rect', { x: m.x + m.w - pw - 8, y: m.y - 9, width: pw, height: 18, rx: 3 }),
          s('text', { x: m.x + m.w - pw / 2 - 8, y: m.y + 4, 'text-anchor': 'middle', text: tag })
        ]));
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'link');
        g.setAttribute('aria-label', n.label + ': ' + o.goLabel(n.step));
        var go = function () { o.go(n.step); };
        g.addEventListener('click', go);
        g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
      }
      svg.appendChild(g);
    });
    labels.forEach(function (l) { svg.appendChild(l); });

    if (svg.querySelector('[tabindex]')) svg.setAttribute('role', 'group');
    var fig = el('figure', { className: 'dg', dir: 'ltr' }, [
      el('figcaption', { text: d.title }),
      d.note ? el('p', { className: 'dg-note', text: d.note }) : null,
      el('div', { className: 'dg-scroll', tabindex: '0' }, [svg])
    ]);
    var hasLinks = d.nodes.some(function (n) { return n.step != null && o.stepExists && o.stepExists(n.step); });
    if (hasLinks && o.stepExists && o.hint) fig.appendChild(el('p', { className: 'dg-hint', dir: 'auto', text: o.hint }));
    return fig;
  }

  window.Diagram = { flow: flowDiagram };
})();
