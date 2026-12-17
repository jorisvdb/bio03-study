/* Scenes for determination.html: #xray = from protein to refined crystal structure, #nmr = NMR conformers and cryo-EM.
   Needs player.js. Drawings are groups with an id; layout() switches them on and off (vis) and moves a few of them. */
(function () {
  'use strict';
  var A = window.Anim, el = A.el, txt = A.txt;

  /* ---------- helpers ---------- */
  function grp(svg, o, id, cls) { return o[id] = el('g', cls ? { 'class': cls } : {}, svg); }
  function rect(g, x, y, w, h, cls, rx) { return el('rect', { x: x, y: y, width: w, height: h, rx: rx == null ? 4 : rx, 'class': cls || '' }, g); }
  function circ(g, cx, cy, r, cls) { return el('circle', { cx: cx, cy: cy, r: r, 'class': cls || '' }, g); }
  function line(g, x1, y1, x2, y2, cls) { return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': cls || '' }, g); }
  function path(g, d, cls) { return el('path', { d: d, 'class': cls || '' }, g); }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  function poly(g, a, cls) { return el('polygon', { points: pts(a), 'class': cls || '' }, g); }
  function pline(g, a, cls) { return el('polyline', { points: pts(a), 'class': cls || '' }, g); }
  function T(g, x, y, s, cls, anchor) { return txt(g, x, y, cls || 'lbl', s, anchor || 'middle'); }
  function marker(svg, id) {
    var d = el('defs', {}, svg);
    var m = el('marker', { id: id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
    el('path', { d: 'M0 0L10 5L0 10z', 'class': 'arrh' }, m);
  }
  function arrow(g, x1, y1, x2, y2, mk, cls) { return el('path', { d: 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'class': cls || 'arr', 'marker-end': 'url(#' + mk + ')' }, g); }
  function box(g, x, y, w, h, lines, cls, tcls, anchor) {
    rect(g, x, y, w, h, cls || 'tbox', 8);
    var n = lines.length, y0 = y + h / 2 - (n - 1) * 8 + 4, tx = anchor === 'start' ? x + 12 : x + w / 2;
    lines.forEach(function (s, i) { T(g, tx, y0 + i * 16, s, tcls || 'sm', anchor || 'middle'); });
  }
  function base(O) { var st = {}; for (var id in O) st[id] = { x: 0, y: 0, o: 0 }; return st; }
  function on(st, O, list) { list.split(',').forEach(function (id) { id = id.trim(); if (id && O[id]) st[id] = { x: 0, y: 0, o: 1 }; }); }
  function diamond(g, cx, cy, r, cls) { return poly(g, [[cx, cy - r], [cx + r * 0.8, cy], [cx, cy + r], [cx - r * 0.8, cy]], cls); }
  // a small repeatable pseudo-random generator, so every visit draws the same picture
  function rng(seed) { var x = seed; return function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
  function wave(x0, y0, len, amp, wl, ph) {
    var a = [];
    for (var i = 0; i <= len; i += 4) a.push([x0 + i, y0 - amp * Math.sin(2 * Math.PI * (i / wl) + ph)]);
    return a;
  }
  function protein(g, cx, cy, s, cls) {
    path(g, 'M' + (cx - 40 * s) + ' ' + cy + ' q ' + (10 * s) + ' ' + (-34 * s) + ' ' + (38 * s) + ' ' + (-30 * s) + ' t ' + (40 * s) + ' ' + (8 * s) + ' q ' + (20 * s) + ' ' + (26 * s) + ' ' + (-6 * s) + ' ' + (46 * s) + ' t ' + (-44 * s) + ' ' + (-4 * s) + ' z', cls || 'prot');
  }

  /* =================================================================
     Scene 1: X-ray crystallography
     ================================================================= */
  var Oxr = {};
  var XT = { drop: [300, 196], loop: [500, 205], beam: [450, 220] };
  var sceneXray = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of X-ray crystallography: growing a crystal, collecting diffraction spots, solving the phase problem, building and refining the model',
    legend: [['--prot', 'protein'], ['--liq', 'liquid (drop, reservoir)'], ['--xtal', 'crystal'], ['--xray', 'X-ray beam'], ['--dens', 'electron density'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Oxr = {}, g, i, j, r;
      marker(svg, 'arr_xr');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      /* begin state */
      g = grp(svg, o, 'tube');
      path(g, 'M150 110 L150 330 Q 150 360 180 360 Q 210 360 210 330 L210 110', 'tubew'); rect(g, 152, 200, 56, 140, 'liq', 0);
      for (i = 0; i < 9; i++) protein(g, 165 + (i % 3) * 16, 220 + Math.floor(i / 3) * 34, 0.22);
      T(g, 180, 390, 'pure protein solution', 'lbl');
      g = grp(svg, o, 'three');
      box(g, 300, 90, 200, 70, ['1 · X-ray crystallography', 'X-rays on a crystal'], 'boxhl', 'sm');
      box(g, 520, 90, 200, 70, ['2 · NMR spectroscopy', 'magnets in nuclei, in solution'], 'tbox', 'sm');
      box(g, 740, 90, 200, 70, ['3 · electron microscopy', 'a beam of electrons'], 'tbox', 'sm');
      T(g, 620, 70, 'three experimental methods (page 4.1)', 'lbl');
      T(g, 620, 200, 'AI tools (AlphaFold, ESMFold) predict from the sequence alone: that is prediction, not an experiment (chapter 9)', 'sm');
      T(g, 620, 240, 'goal: the position of every atom of the protein in 3D', 'lbl');
      g = grp(svg, o, 'reqs');
      box(g, 300, 260, 640, 130, ['A good crystal is the first and often the hardest step. It must be:', 'large enough: more than 0.1 mm (100 µm) in all directions;', 'pure and homogeneous (every molecule the same); regular in structure.', 'What decides whether crystals grow: purity and concentration of the protein,', 'pH, temperature, and the precipitant (a chemical, often a salt, that pushes protein out of solution).'], 'tbox', 'sm', 'start');
      /* vapor diffusion, hanging drop */
      g = grp(svg, o, 'plate');
      path(g, 'M200 180 L200 360 L400 360 L400 180', 'wellw'); rect(g, 203, 290, 194, 67, 'liq', 0);
      line(g, 170, 172, 430, 172, 'glass'); rect(g, 190, 166, 14, 10, 'grease', 2); rect(g, 396, 166, 14, 10, 'grease', 2);
      T(g, 300, 330, 'reservoir: mother liquor', 'sm');
      g = grp(svg, o, 'lplate');
      T(g, 690, 120, 'hanging drop (vapor diffusion)', 'lbl');
      box(g, 480, 140, 420, 150, ['1 · a well of a 24-well plate is filled with mother liquor', '   (reservoir solution with the precipitant), 1 ml or 500 µl', '2 · on a cover slip: 1 µl mother liquor + 1 µl protein solution', '   → in this drop the precipitant is half as concentrated', '3 · turn the slip upside down over the well, seal with grease', '(sitting drop: the drop sits on a small platform in the well)'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'dropB'); el('path', { d: 'M255 173 Q 300 222 345 173 Z', 'class': 'drop' }, g); T(g, 300, 155, 'drop', 'sm');
      g = grp(svg, o, 'dropS'); el('path', { d: 'M272 173 Q 300 206 328 173 Z', 'class': 'drop' }, g); T(g, 300, 155, 'drop', 'sm');
      g = grp(svg, o, 'vap');
      [270, 300, 330].forEach(function (x) { arrow(g, x, 215, x, 275, 'arr_xr', 'vapw'); });
      box(g, 480, 310, 420, 70, ['the reservoir is more concentrated than the drop,', 'so water slowly leaves the drop as vapor and goes to the reservoir'], 'tbox', 'sm');
      g = grp(svg, o, 'xtals'); diamond(g, 288, 184, 5, 'xtal'); diamond(g, 314, 186, 4, 'xtal');
      box(g, 480, 310, 420, 70, ['the drop shrinks: protein and precipitant get more concentrated', 'until the drop is supersaturated and crystals can form'], 'tbox', 'sm');
      /* the crystal lattice */
      g = grp(svg, o, 'lattice');
      for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) { rect(g, 180 + i * 90, 70 + j * 80, 90, 80, 'cellw', 0); protein(g, 225 + i * 90, 115 + j * 80, 0.42); }
      rect(g, 270, 150, 90, 80, 'cellhl', 0); T(g, 315, 246, 'a', 'lbl'); T(g, 258, 194, 'b', 'lbl'); T(g, 372, 162, 'c', 'sm');
      box(g, 660, 100, 300, 220, ['A crystal: molecules in an orderly', 'pattern that repeats in x, y and z,', 'the crystal lattice.', 'Unit cell (red): the box that, repeated', 'over and over, builds the lattice;', 'its edges are a, b and c.', 'Moving one box-length looks the same:', 'translational symmetry.', 'The 14 Bravais lattices are all possible', '3D point patterns (7 crystal systems).'], 'tbox', 'sm', 'start');
      /* mounting and flash-cooling */
      g = grp(svg, o, 'stick'); line(g, XT.loop[0], 60, XT.loop[0], 188, 'stickw'); circ(g, XT.loop[0], 205, 17, 'loopw');
      g = grp(svg, o, 'ln2');
      path(g, 'M430 270 L430 390 L570 390 L570 270', 'wellw'); rect(g, 433, 300, 134, 87, 'ln2l', 0); T(g, 500, 350, 'liquid nitrogen', 'sm');
      box(g, 620, 120, 330, 130, ['1 · fish the crystal out of the drop', '   with a small nylon loop', '2 · flash-cool it in liquid nitrogen:', '   this limits the damage the X-rays', '   do to the crystal'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'xt'); diamond(g, 0, 0, 9, 'xtal');
      /* the beam */
      g = grp(svg, o, 'ring'); circ(g, 140, 220, 92, 'ringw'); T(g, 140, 225, 'synchrotron', 'lbl'); T(g, 140, 340, 'a ring where electrons fly', 'sm'); T(g, 140, 356, 'in a curve and give off X-rays', 'sm');
      g = grp(svg, o, 'beam'); line(g, 232, 220, 438, 220, 'xbeam'); T(g, 335, 205, 'monochromatic X-rays', 'sm'); T(g, 335, 245, '(one single wavelength λ)', 'sm');
      g = grp(svg, o, 'fr3'); rect(g, 676, 106, 300, 300, 'detw', 6);
      g = grp(svg, o, 'fr2'); rect(g, 664, 94, 300, 300, 'detw', 6);
      g = grp(svg, o, 'fr1'); rect(g, 652, 82, 300, 300, 'detw', 6);
      g = grp(svg, o, 'det'); rect(g, 640, 70, 300, 300, 'detw', 6); T(g, 790, 392, 'detector', 'lbl');
      g = grp(svg, o, 'rays'); [[700, 120], [760, 300], [860, 160], [700, 330], [880, 260]].forEach(function (p) { line(g, 460, 220, p[0], p[1], 'rayw'); });
      g = grp(svg, o, 'spots');
      r = rng(7);
      for (i = 0; i < 70; i++) { var sx = 660 + r() * 260, sy = 90 + r() * 260; circ(g, sx, sy, 2 + r() * 4.5, 'spot'); }
      g = grp(svg, o, 'lspots'); T(g, 790, 50, 'a pattern of spots (reflections)', 'lbl');
      /* Bragg */
      g = grp(svg, o, 'bragg');
      for (i = 0; i < 3; i++) { line(g, 150, 260 + i * 50, 650, 260 + i * 50, 'plane'); for (j = 0; j < 9; j++) circ(g, 180 + j * 56, 260 + i * 50, 6, 'atomd'); }
      arrow(g, 210, 110, 380, 260, 'arr_xr', 'xin'); arrow(g, 380, 260, 550, 110, 'arr_xr', 'xin');
      arrow(g, 260, 110, 430, 310, 'arr_xr', 'xin2'); arrow(g, 430, 310, 600, 110, 'arr_xr', 'xin2');
      T(g, 690, 290, 'd = distance between', 'sm', 'start'); T(g, 690, 306, 'two layers of atoms', 'sm', 'start');
      line(g, 670, 260, 670, 310, 'dim');
      box(g, 640, 70, 320, 150, ['Bragg\'s law:  nλ = 2d sin θ', 'the deeper wave travels a bit further;', 'a bright spot only when that extra way', 'is a whole number n of wavelengths', 'λ known, θ measured → d calculated', '(von Laue 1912; the Braggs 1913)'], 'boxhl', 'sm');
      /* rotating */
      g = grp(svg, o, 'lrot'); T(g, 450, 320, 'turn the crystal step by step over 180°,', 'lbl'); T(g, 450, 338, 'one image of spots at each step', 'lbl');
      path(g, 'M425 250 A 32 32 0 1 0 475 250', 'rotw'); el('path', { d: 'M468 258 L480 248 L482 262 Z', 'class': 'arrh' }, g);
      /* indexing, Fourier, density */
      g = grp(svg, o, 'idx');
      rect(g, 60, 90, 260, 260, 'detw', 6);
      r = rng(3);
      for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) { var cx = 90 + i * 40, cy = 120 + j * 40; circ(g, cx, cy, 2 + r() * 5, 'spot'); if ((i + j) % 4 === 0) T(g, cx, cy + 16, i + ' ' + j + ' 1', 'tiny'); }
      T(g, 190, 380, 'indexing: label every spot with its set of planes', 'sm');
      g = grp(svg, o, 'ft'); arrow(g, 340, 220, 540, 220, 'arr_xr', 'arrb'); T(g, 440, 200, 'Fourier transformation', 'lbl'); T(g, 440, 245, '2D images of spots → 3D map', 'sm');
      g = grp(svg, o, 'dens');
      [[720, 200, 70, 46], [780, 250, 60, 40], [680, 270, 50, 34], [800, 170, 44, 30], [740, 310, 54, 26]].forEach(function (e) {
        el('ellipse', { cx: e[0], cy: e[1], rx: e[2], ry: e[3], 'class': 'densw' }, g); el('ellipse', { cx: e[0], cy: e[1], rx: e[2] * 0.6, ry: e[3] * 0.6, 'class': 'densw' }, g);
      });
      T(g, 740, 380, 'electron density map (so: where the atoms are)', 'sm');
      /* phase problem */
      g = grp(svg, o, 'waves');
      pline(g, wave(120, 170, 360, 50, 120, 0), 'wv1'); pline(g, wave(120, 300, 360, 50, 120, 1.6), 'wv2');
      line(g, 100, 120, 100, 220, 'dim'); T(g, 92, 175, 'amplitude', 'sm', 'end');
      line(g, 150, 370, 182, 370, 'dim'); T(g, 166, 392, 'shift = phase', 'sm');
      T(g, 300, 90, 'two waves behind two spots: same height, different shift', 'lbl');
      box(g, 540, 110, 420, 200, ['Every spot = a wave with two properties:', 'amplitude: how high the wave is → measured,', 'it is how bright the spot is;', 'phase: how far the wave is shifted in its cycle.', 'The detector only records brightness,', 'so the phase is LOST: the phase problem.', 'Without phases, no electron density map.'], 'boxhl', 'sm', 'start');
      g = grp(svg, o, 'mir'); box(g, 40, 90, 290, 250, ['MIR', 'multiple isomorphous replacement', '', 'add heavy atoms (gold Au, mercury Hg,', 'lead Pb, platinum Pt) by soaking', 'or co-crystallisation; compare the', 'spots with and without them.', 'Isomorphous: the crystal shape and', 'unit cell stay the same.'], 'tbox', 'sm');
      g = grp(svg, o, 'sad'); box(g, 355, 90, 290, 250, ['SAD / MAD', 'single / multi-wavelength', 'anomalous diffraction', 'use the unusual diffraction of', 'heavy atoms built INTO the protein,', 'at one or several wavelengths;', 'usually selenium: make the protein', 'with selenomethionine instead', 'of methionine.'], 'tbox', 'sm');
      g = grp(svg, o, 'mr'); box(g, 670, 90, 290, 250, ['molecular replacement', '', 'borrow phases from an already', 'solved, related (homologous)', 'structure; place that model in the', 'new unit cell with 3 rotation angles', 'and 3 translations.', 'No heavy atoms needed.'], 'tbox', 'sm');
      g = grp(svg, o, 'l3'); T(g, 500, 60, 'three ways to recover the phases', 'lbl');
      /* model and refinement */
      g = grp(svg, o, 'model');
      pline(g, [[650, 180], [690, 210], [720, 190], [760, 240], [790, 200], [770, 160], [740, 300], [700, 280], [690, 320]], 'stickm');
      [[650, 180], [690, 210], [720, 190], [760, 240], [790, 200], [770, 160], [740, 300], [700, 280], [690, 320]].forEach(function (p) { circ(g, p[0], p[1], 5, 'atomd'); });
      g = grp(svg, o, 'rtxt');
      box(g, 40, 90, 480, 240, ['Initial model: atoms placed into the density.', 'Refinement: adjust the model until it', '(1) best matches the measured data AND', '(2) obeys known stereochemistry', '   (normal bond lengths and angles).', '', 'R-factor = agreement between model and data.', 'Lower is better; well refined: R < 0.25.'], 'tbox', 'sm', 'start');
      /* Rfree */
      g = grp(svg, o, 'rfree');
      for (i = 0; i < 20; i++) rect(g, 100 + i * 40, 150, 34, 40, i === 6 || i === 15 ? 'testc' : 'workc', 3);
      T(g, 500, 130, 'all measured reflections (spots)', 'lbl');
      T(g, 500, 225, 'working set: 90–95 %, used to refine the model', 'sm'); T(g, 500, 245, 'test set: 5–10 %, set aside before refinement and never used for it', 'sm');
      box(g, 120, 280, 760, 110, ['R-factor: computed on the working set (the data the model was fitted to).', 'Rfree (Brünger\'s free R-factor): the same formula on the hidden test set only:', 'an independent check of how well the model fits. Like an exam with unseen questions,', 'or the training set versus the test set in machine learning.'], 'boxhl', 'sm');
      /* resolution */
      g = grp(svg, o, 'reso');
      rect(g, 100, 170, 800, 34, 'resobar', 6);
      [['> 4 Å', 'only secondary', 'structure', 167], ['3–4 Å', 'fold possibly right,', 'many errors', 300], ['2.5–3 Å', 'fold likely right,', 'loops may be wrong', 433], ['2–2.5 Å', 'water and small', 'ligands visible', 567], ['1.5–2 Å', 'few wrong', 'rotamers', 700], ['< 1.5 Å', 'individual atoms', 'resolved', 833]].forEach(function (q) {
        T(g, q[3], 192, q[0], 'lbl'); T(g, q[3], 230, q[1], 'sm'); T(g, q[3], 246, q[2], 'sm');
      });
      arrow(g, 120, 280, 880, 280, 'arr_xr', 'arrb'); T(g, 500, 305, 'better: a smaller number shows smaller details', 'lbl');
      T(g, 500, 130, 'resolution, in ångström (1 Å = 10⁻¹⁰ m, about the size of an atom)', 'lbl');
      T(g, 500, 350, 'resolution = the size of the smallest feature you can still see in the map', 'sm');
      return o;
    },
    init: { vis: 'tube,three', xt: 'drop' },
    layout: function (P) {
      var st = base(Oxr);
      on(st, Oxr, P.vis);
      if (st.xt.o) { var p = XT[P.xt]; st.xt.x = p[0]; st.xt.y = p[1]; }
      if (st.stick.o && P.xt === 'beam') { st.stick.x = XT.beam[0] - XT.loop[0]; st.stick.y = XT.beam[1] - XT.loop[1]; }
      st._cam = { x: P.cam || 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: a pure protein in solution',
        en: 'We have a tube of pure, concentrated <b>protein</b> solution. Goal: the position of every atom in 3D. There are three experimental methods: <b>X-ray crystallography</b>, <b>NMR spectroscopy</b> and <b>electron microscopy</b>. This animation follows the most used one, X-ray crystallography: shoot X-rays at a crystal of the protein. AI tools such as AlphaFold predict a structure instead; that is chapter 9.',
        nl: 'Een buisje met zuivere, geconcentreerde eiwitoplossing. Doel: de 3D-positie van elk atoom. Drie experimentele methodes: röntgenkristallografie, NMR en elektronenmicroscopie. Hier volgen we röntgenkristallografie. AI-tools zoals AlphaFold voorspellen in plaats van te meten (hoofdstuk 9).',
        f: [{ vis: 'tube,three' }] },
      { title: 'First you need a good crystal',
        en: 'X-rays only give a measurable pattern from a regular <b>crystal</b>, so growing one is the first and often the hardest step. The crystal must be <b>larger than 0.1 mm</b> in all directions, pure and homogeneous, and regular. Whether crystals grow depends on the purity and concentration of the protein, the pH, the temperature and the <b>precipitant</b>, a chemical (often a salt) that pushes the protein out of solution.',
        nl: 'Röntgenstralen geven alleen een meetbaar patroon met een regelmatig kristal. Dat kweken is de eerste en vaak moeilijkste stap. Het kristal moet groter zijn dan 0,1 mm, zuiver en regelmatig. Factoren: zuiverheid en concentratie van het eiwit, pH, temperatuur en het neerslagmiddel.',
        f: [{ vis: 'tube,reqs' }] },
      { title: 'Vapor diffusion: the hanging drop',
        en: 'The most used method is <b>vapor diffusion</b>. A well of a 24-well plate is filled with <b>mother liquor</b>, the reservoir solution with the precipitant. On a small glass <b>cover slip</b> you mix 1 µl of mother liquor with 1 µl of protein solution, so the drop has half the precipitant concentration of the reservoir. The slip is turned upside down over the well and sealed with grease: a <b>hanging drop</b>. In the sitting-drop variant the drop sits on a small platform in the well.',
        say: 'The most used method is vapor diffusion. A well of a 24-well plate is filled with mother liquor, the reservoir solution with the precipitant. On a small glass cover slip you mix 1 microlitre of mother liquor with 1 microlitre of protein solution, so the drop has half the precipitant concentration of the reservoir. The slip is turned upside down over the well and sealed with grease: a hanging drop. In the sitting-drop variant the drop sits on a small platform in the well.',
        nl: 'Meest gebruikt: dampdiffusie. Een putje wordt gevuld met moederloog (met neerslagmiddel). Op een dekglaasje: 1 microliter moederloog plus 1 microliter eiwit, dus half zo geconcentreerd. Het glaasje gaat omgekeerd op het putje, afgesloten met vet: een hangende druppel. Bij een zittende druppel staat de druppel op een verhoginkje.',
        f: [{ vis: 'plate,dropB' }, { vis: 'plate,dropB,lplate' }] },
      { title: 'Water slowly leaves the drop',
        en: 'Because the reservoir is more concentrated than the drop, water slowly leaves the drop as <b>vapor</b> and goes into the reservoir. The drop shrinks. The method needs only small amounts of protein, so each well can test a slightly different condition: ideal for screening.',
        nl: 'Omdat het reservoir geconcentreerder is, verdampt water langzaam uit de druppel naar het reservoir. De druppel krimpt. Er is weinig eiwit nodig, dus elk putje kan een andere conditie testen: ideaal om te screenen.',
        f: [{ vis: 'plate,dropB,vap' }, { vis: 'plate,dropS,vap' }] },
      { title: 'Supersaturation: crystals appear',
        en: 'As the drop shrinks, protein and precipitant get more concentrated, until the drop reaches the <b>supersaturated</b> state: more protein than the liquid can hold. Now crystals can form.',
        nl: 'De druppel krimpt, eiwit en neerslagmiddel worden geconcentreerder, tot de druppel oververzadigd is. Dan kunnen kristallen ontstaan.',
        f: [{ vis: 'plate,dropS,xtals,xt', xt: 'drop' }] },
      { title: 'Inside the crystal: the unit cell',
        en: 'In the crystal, millions of protein molecules sit in an orderly pattern that repeats in x, y and z: the <b>crystal lattice</b>. The <b>unit cell</b> is the box that, repeated over and over, builds the whole lattice; its edges are called a, b and c. Moving one box-length makes everything look the same: <b>translational symmetry</b>. The 14 possible 3D point patterns are the <b>Bravais lattices</b>.',
        nl: 'In het kristal zitten miljoenen eiwitmoleculen in een patroon dat zich herhaalt in x, y en z: het kristalrooster. De eenheidscel is het blokje dat herhaald het hele rooster vormt (ribben a, b, c): translatiesymmetrie. De 14 mogelijke patronen zijn de Bravais-roosters.',
        f: [{ vis: 'lattice' }] },
      { title: 'Mount the crystal and flash-cool it',
        en: 'The crystal is fished out of the drop with a small nylon <b>loop</b> and frozen very quickly in <b>liquid nitrogen</b>: flash-cooling. This limits the damage the X-rays will do to the crystal.',
        nl: 'Het kristal wordt met een nylon lusje uit de druppel gehaald en razendsnel ingevroren in vloeibare stikstof (flash-cooling). Dat beperkt de stralingsschade.',
        f: [{ vis: 'plate,dropS,xt', xt: 'drop' }, { vis: 'stick,ln2,xt', xt: 'loop' }] },
      { title: 'An intense X-ray beam: spots on a detector',
        en: 'The crystal is put in an intense beam of <b>monochromatic</b> X-rays (all with one wavelength λ). The best source is a <b>synchrotron</b>, a ring in which electrons are forced into a curve by magnets and give off X-rays; it is usually a national facility with many beamlines (Grenoble, Hamburg, Trieste). The crystal scatters the X-rays into a pattern of <b>spots</b>, also called reflections, on a detector.',
        say: 'The crystal is put in an intense beam of monochromatic X-rays, all with one wavelength, lambda. The best source is a synchrotron, a ring in which electrons are forced into a curve by magnets and give off X-rays; it is usually a national facility with many beamlines, in Grenoble, Hamburg and Trieste. The crystal scatters the X-rays into a pattern of spots, also called reflections, on a detector.',
        nl: 'Het kristal komt in een intense bundel monochromatische röntgenstralen (één golflengte). De beste bron is een synchrotron: elektronen in een bocht geven röntgenstraling af; meestal een nationale faciliteit (Grenoble, Hamburg, Triëst). Er ontstaan vlekken (reflecties) op een detector.',
        f: [{ vis: 'ring,beam,stick,xt,det', xt: 'beam' }, { vis: 'ring,beam,stick,xt,det,rays,spots,lspots', xt: 'beam' }] },
      { title: 'Why spots? Bragg\'s law',
        en: 'The atoms lie in parallel layers. A wave reflected by a deeper layer travels a little further. Only when that extra distance is a whole number of wavelengths do the waves leave in step and add up to a bright spot. That is <b>Bragg\'s law</b>: n λ = 2 d sin θ. You know λ, you measure the angle θ, so you can calculate d, the distance between the layers.',
        say: 'The atoms lie in parallel layers. A wave reflected by a deeper layer travels a little further. Only when that extra distance is a whole number of wavelengths do the waves leave in step and add up to a bright spot. That is Bragg\'s law: n lambda equals 2 d sine theta. You know lambda, you measure the angle theta, so you can calculate d, the distance between the layers.',
        nl: 'De atomen liggen in lagen. Een golf van een diepere laag legt een stukje meer af. Alleen als dat extra stuk een geheel aantal golflengtes is, versterken de golven elkaar tot een heldere vlek: de wet van Bragg, n lambda is 2 d sinus theta. Lambda ken je, theta meet je, dus bereken je d.',
        f: [{ vis: 'bragg' }] },
      { title: 'Turn the crystal over 180°',
        en: 'One image of spots is not enough to reconstruct the whole crystal structure. So the crystal is <b>turned step by step over 180°</b>, and an image is taken at each step. The result is a large set of images full of spots.',
        nl: 'Eén beeld is niet genoeg. Het kristal wordt stap voor stap 180 graden gedraaid, met een beeld bij elke stap.',
        f: [{ vis: 'ring,beam,stick,xt,det,spots,lrot', xt: 'beam' }, { vis: 'ring,beam,stick,xt,det,spots,lrot,fr1', xt: 'beam' }, { vis: 'ring,beam,stick,xt,det,spots,lrot,fr1,fr2', xt: 'beam' }, { vis: 'ring,beam,stick,xt,det,spots,lrot,fr1,fr2,fr3', xt: 'beam' }] },
      { title: 'Indexing and Fourier transformation',
        en: 'Now the computer work. <b>Indexing</b>: every spot gets a label, so it is known which set of planes in the crystal made it. Then a <b>Fourier transformation</b>, a mathematical technique, turns the 2D images of spots into a 3D map of <b>electron density</b>: where the electrons are, and so where the atoms are. For an informatician: it converts "which waves, how strong" into "what does the object look like".',
        nl: 'Indexeren: elke vlek krijgt een label (welke vlakken). Een Fouriertransformatie zet de 2D-beelden om in een 3D-kaart van de elektronendichtheid: waar de elektronen, en dus de atomen, zitten.',
        f: [{ vis: 'idx' }, { vis: 'idx,ft,dens' }] },
      { title: 'The phase problem',
        en: 'But there is a catch. Behind every spot is a wave with an <b>amplitude</b>, how high it is, and a <b>phase</b>, how far it is shifted in its cycle. The amplitude is measured: it is the brightness of the spot. The detector records only brightness, so the phase is <b>lost</b>, yet it is needed to compute the map. This is the <b>phase problem</b>.',
        nl: 'Achter elke vlek zit een golf met een amplitude (hoogte, gemeten als helderheid) en een fase (verschuiving). De detector meet alleen helderheid, dus de fase gaat verloren, terwijl je ze nodig hebt: het faseprobleem.',
        f: [{ vis: 'waves' }] },
      { title: 'Three ways to recover the phases',
        en: '<b>MIR</b>, multiple isomorphous replacement: add heavy atoms such as gold, mercury, lead or platinum by soaking or co-crystallisation, and compare the spots with and without them. <b>SAD or MAD</b>: use the anomalous diffraction of heavy atoms built into the protein, usually selenium via selenomethionine, at one or several wavelengths. <b>Molecular replacement</b>: borrow phases from a known related structure, placed with 3 rotations and 3 translations.',
        nl: 'MIR: zware atomen (goud, kwik, lood, platina) toevoegen door soaken of co-kristallisatie en vergelijken. SAD/MAD: anomale diffractie van zware atomen in het eiwit, meestal seleen via selenomethionine. Moleculaire vervanging: fasen lenen van een gekende verwante structuur, geplaatst met 3 rotaties en 3 translaties.',
        f: [{ vis: 'l3,mir' }, { vis: 'l3,mir,sad' }, { vis: 'l3,mir,sad,mr' }] },
      { title: 'Build the model and refine it: the R-factor',
        en: 'With the first phases there is an electron density map. An <b>initial model</b> is built: atoms are placed into the density. Then comes <b>refinement</b>: the model is adjusted until it best matches the measured data and also obeys known <b>stereochemistry</b>, the normal bond lengths and angles. The <b>R-factor</b> measures the agreement between model and data: lower is better, and a well-refined structure has R below 0.25.',
        nl: 'Met de eerste fasen is er een dichtheidskaart. Een beginmodel wordt erin gebouwd en dan verfijnd: het best passend bij de data én met normale bindingslengtes en hoeken. De R-factor meet de overeenkomst; lager is beter, goed verfijnd: kleiner dan 0,25.',
        f: [{ vis: 'dens' }, { vis: 'dens,model,rtxt' }] },
      { title: 'Rfree: the honest test',
        en: 'Before refinement a small part of the reflections, <b>5–10 %</b>, is set aside: the <b>test set</b>. The model is refined only on the other 90–95 %, the <b>working set</b>. <b>Rfree</b>, Brünger\'s free R-factor, is computed on the test set only. Because the model never saw these data, it is an independent check, like an exam with questions you did not practise.',
        say: 'Before refinement a small part of the reflections, 5 to 10 percent, is set aside: the test set. The model is refined only on the other 90 to 95 percent, the working set. R free, Brünger\'s free R-factor, is computed on the test set only. Because the model never saw these data, it is an independent check, like an exam with questions you did not practise.',
        nl: 'Vóór het verfijnen wordt 5–10 % van de reflecties apart gezet: de testset. Het model wordt verfijnd op de andere 90–95 %, de werkset. R-free (Brünger) wordt alleen op de testset berekend: een onafhankelijke controle, zoals een examen met ongeziene vragen.',
        f: [{ vis: 'rfree' }] },
      { title: 'Resolution: how fine the details are',
        en: 'The final coordinates are known up to a certain <b>resolution</b>, given in <b>ångström</b> (1 Å is 10⁻¹⁰ m, about the size of an atom): the size of the smallest feature you can still see. A smaller number is better. Above 4 Å only the secondary structure can be seen; around 2 Å water molecules and small ligands become visible; below 1.5 Å individual atoms can be resolved.',
        say: 'The final coordinates are known up to a certain resolution, given in angstrom, about the size of an atom: the size of the smallest feature you can still see. A smaller number is better. Above 4 angstrom only the secondary structure can be seen; around 2 angstrom water molecules and small ligands become visible; below 1.5 angstrom individual atoms can be resolved.',
        nl: 'De coördinaten zijn gekend tot op een bepaalde resolutie in ångström (ongeveer een atoom): het kleinste zichtbare detail. Kleiner is beter. Boven 4 Å alleen secundaire structuur; rond 2 Å water en kleine liganden; onder 1,5 Å individuele atomen.',
        f: [{ vis: 'reso' }] }
    ]
  };

  /* =================================================================
     Scene 2: NMR and cryo-electron microscopy
     ================================================================= */
  var Onm = {};
  var LV = { lo: 300, hi: 160 };
  function trace(g, rr, spread, cls) {
    var b = [[120, 250], [170, 200], [230, 230], [280, 170], [340, 210], [390, 160], [450, 220], [500, 180], [560, 240], [610, 200], [670, 250]];
    pline(g, b.map(function (p, k) { var end = (k === 0 || k === b.length - 1) ? 3.2 : (k === 1 || k === b.length - 2) ? 1.6 : 0.5; return [p[0] + (rr() - 0.5) * spread * end, p[1] + (rr() - 0.5) * spread * end]; }), cls);
  }
  var sceneNmr = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of NMR spectroscopy from nuclear spin to an ensemble of conformers, and of cryo-electron microscopy from vitrification to 3D reconstruction',
    legend: [['--nuc', 'atomic nucleus (proton)'], ['--field', 'strong magnetic field B₀'], ['--radio', 'radio wave'], ['--liq', 'solution'], ['--prot', 'protein'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Onm = {}, g, i, r;
      marker(svg, 'arr_nm');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'ntube');
      path(g, 'M180 80 L180 350 Q 180 370 200 370 Q 220 370 220 350 L220 80', 'tubew'); rect(g, 182, 200, 36, 158, 'liq', 0);
      for (i = 0; i < 6; i++) protein(g, 200, 220 + i * 24, 0.16);
      T(g, 200, 395, 'protein in solution', 'lbl');
      box(g, 320, 100, 620, 190, ['NMR = nuclear magnetic resonance: it looks at the NUCLEI of atoms', '(the tiny centre made of protons and neutrons), not at the electrons.', 'No crystal needed: the protein stays dissolved in liquid.', 'Thin-walled glass tube; the higher the concentration (without clumping),', 'the faster the data. Best-known application: the MRI scanner in hospitals.', 'Goal: a 3D structure of the protein.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'nuc');
      circ(g, 300, 220, 40, 'nuc'); T(g, 300, 226, 'H⁺', 'at');
      line(g, 300, 150, 300, 290, 'axisw'); el('path', { d: 'M300 140 L292 156 L308 156 Z', 'class': 'arrh' }, g);
      el('ellipse', { cx: 300, cy: 220, rx: 62, ry: 16, 'class': 'spinw' }, g); el('path', { d: 'M358 214 L366 226 L352 228 Z', 'class': 'arrh' }, g);
      box(g, 450, 130, 470, 170, ['Some nuclei have a spin: picture the nucleus', 'spinning around its own axis, like a top.', 'A nucleus is charged, so a spinning nucleus', 'makes a small magnetic field:', 'it behaves like a tiny compass needle.', 'For proteins: hydrogen-1, carbon-13,', 'nitrogen-15 and phosphorus-31.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'random');
      r = rng(11);
      for (i = 0; i < 18; i++) { var ax = 140 + (i % 6) * 60, ay = 140 + Math.floor(i / 6) * 80, an = r() * 6.28; arrow(g, ax - 18 * Math.cos(an), ay - 18 * Math.sin(an), ax + 18 * Math.cos(an), ay + 18 * Math.sin(an), 'arr_nm', 'needle'); }
      T(g, 290, 360, 'no magnet: the tiny needles point in random directions', 'lbl');
      g = grp(svg, o, 'field');
      rect(g, 100, 60, 400, 320, 'fieldbg', 10); arrow(g, 70, 360, 70, 80, 'arr_nm', 'bfield'); T(g, 60, 220, 'B₀', 'lbl', 'end');
      for (i = 0; i < 18; i++) {
        var fx = 140 + (i % 6) * 60, fy = 120 + Math.floor(i / 6) * 90, up = (i * 7) % 3 !== 0;
        arrow(g, fx, up ? fy + 20 : fy - 20, fx, up ? fy - 20 : fy + 20, 'arr_nm', up ? 'needle up' : 'needle down');
      }
      T(g, 300, 405, 'in a strong field B₀ a proton points only spin-up (along) or spin-down (against)', 'sm');
      g = grp(svg, o, 'levels');
      line(g, 580, LV.hi, 800, LV.hi, 'level'); line(g, 580, LV.lo, 800, LV.lo, 'level');
      T(g, 810, LV.hi + 5, 'spin-down: excited state', 'sm', 'start'); T(g, 810, LV.lo + 5, 'spin-up: ground state', 'sm', 'start');
      arrow(g, 565, LV.lo - 4, 565, LV.hi + 6, 'arr_nm', 'dim'); T(g, 574, 235, 'energy gap', 'sm', 'start');
      T(g, 700, 122, 'two orientations = two energy levels', 'lbl');
      g = grp(svg, o, 'dot'); circ(g, 0, 0, 11, 'nuc');
      g = grp(svg, o, 'radio'); pline(g, wave(560, 370, 240, 12, 40, 0), 'radiow'); T(g, 680, 405, 'radio wave of exactly the right frequency', 'sm');
      g = grp(svg, o, 'lres'); box(g, 560, 40, 420, 46, ['absorbed → the nucleus flips: resonance absorption'], 'boxhl', 'sm');
      g = grp(svg, o, 'spec');
      var sp = [];
      for (i = 0; i <= 600; i += 3) { var yv = 0; [[80, 60, 9], [150, 110, 6], [190, 70, 7], [300, 140, 5], [340, 90, 8], [420, 50, 6], [470, 120, 5], [530, 75, 9]].forEach(function (q) { yv += q[1] * Math.exp(-Math.pow((i - q[0]) / q[2], 2)); }); sp.push([180 + i, 330 - yv]); }
      line(g, 180, 330, 790, 330, 'axisw'); line(g, 180, 330, 180, 150, 'axisw'); pline(g, sp, 'specw');
      T(g, 485, 360, 'frequency', 'lbl'); T(g, 165, 240, 'absorption', 'lbl', 'end');
      T(g, 485, 120, 'NMR absorption spectrum: a pattern of peaks', 'lbl');
      T(g, 485, 395, 'a protein with a bound ligand gives a different spectrum: NMR shows binding', 'sm');
      g = grp(svg, o, 'magnet');
      rect(g, 140, 80, 220, 280, 'magw', 30); rect(g, 230, 60, 40, 30, 'magw', 6); T(g, 250, 230, 'superconducting', 'sm'); T(g, 250, 246, 'magnet', 'sm');
      box(g, 420, 90, 520, 250, ['Example: a 900 MHz NMR instrument with a 21.2 tesla magnet.', 'MHz = a million waves per second (the radio frequency).', 'Field strengths in tesla (T):', '   Earth\'s magnetic field: 0.00003 to 0.00007 T', '   hospital MRI: 1.5 T or 3 T, the latest 7 T', '   900 MHz NMR spectrometer: 21.2 T', 'Superconducting coils: current flows without resistance.', 'Shielded from the Earth\'s field to prevent interference.', 'Proteins are labelled with carbon-13 and nitrogen-15', 'while E. coli cells make them.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'limits');
      protein(g, 400, 230, 2.6, 'protw');
      [[330, 170, 470, 210], [360, 290, 480, 260], [320, 230, 430, 300], [420, 160, 500, 250]].forEach(function (q) { line(g, q[0], q[1], q[2], q[3], 'limw'); });
      box(g, 620, 120, 340, 140, ['The data are not one picture but many', 'distance and angle limits between atoms', '(dashed). Usually about 100 conformations', '(possible 3D shapes) that fit these limits', 'are calculated.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'many'); r = rng(5); for (i = 0; i < 40; i++) trace(g, r, 60, 'tracef');
      T(g, 395, 380, 'about 100 calculated conformations', 'lbl');
      g = grp(svg, o, 'ens'); r = rng(9); for (i = 0; i < 15; i++) trace(g, r, 26, 'tracee');
      T(g, 395, 380, 'the NMR model: the 10 to 20 conformers with the fewest errors, laid on top of each other', 'lbl');
      g = grp(svg, o, 'lens');
      rect(g, 70, 140, 100, 160, 'hlbox', 12); rect(g, 620, 160, 100, 140, 'hlbox', 12);
      box(g, 730, 60, 250, 130, ['the ends of the chain', 'and surface side chains', 'spread out most (disorder)', 'RMSD = average distance', 'between the atoms of the', 'superimposed conformers'], 'boxhl', 'sm');
      g = grp(svg, o, 'cmp');
      box(g, 80, 80, 400, 250, ['X-ray crystallography', '', 'needs a crystal', 'complete and fast if the protein', 'forms good crystals', 'one model', '(page 4.2)'], 'tbox', 'sm');
      box(g, 520, 80, 400, 250, ['solution NMR', '', 'no crystal: protein in solution', 'best for small proteins that are partly', 'disordered, have several stable shapes, bind', 'ligands weakly or do not crystallize', 'an ensemble of 10 to 20 conformers'], 'tbox', 'sm');
      T(g, 500, 370, 'the only two methods for high-throughput structure determination; they complement each other', 'lbl');
      T(g, 500, 390, 'a low-resolution NMR structure can even help solve the phase problem of X-ray data', 'sm');
      g = grp(svg, o, 'vit');
      rect(g, 100, 200, 400, 26, 'icew', 4);
      for (i = 0; i < 7; i++) protein(g, 140 + i * 55, 213, 0.2);
      arrow(g, 300, 120, 300, 190, 'arr_nm', 'arrb'); T(g, 300, 105, 'freeze very fast as a thin film', 'lbl');
      T(g, 300, 260, 'the water becomes glass-like instead of ice crystals: vitrification', 'lbl');
      T(g, 300, 280, '(Latin vitrum = glass)', 'sm');
      box(g, 580, 120, 380, 180, ['Cryo-EM = electron microscopy on frozen', 'samples. An electron beam replaces light:', 'fast electrons have a much shorter', 'wavelength, so they show finer details.', 'The molecules stay in their natural', 'watery state. Nobel Prize in Chemistry', '2017: Dubochet, Frank and Henderson.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'proj');
      protein(g, 160, 220, 1.4, 'protw');
      [0, 1, 2].forEach(function (k) {
        rect(g, 300 + k * 90, 175, 70, 70, 'detw', 4);
        el('ellipse', { cx: 335 + k * 90, cy: 210, rx: [24, 14, 20][k], ry: [16, 26, 20][k], 'class': 'projw' }, g);
      });
      T(g, 425, 150, '2D images from many angles', 'lbl');
      arrow(g, 590, 220, 680, 220, 'arr_nm', 'arrb'); T(g, 635, 205, 'computer', 'sm');
      protein(g, 790, 230, 1.5, 'prot3d'); T(g, 790, 330, '3D reconstruction', 'lbl');
      box(g, 120, 350, 760, 60, ['the best images are selected first; tomography (tomos = slice) is the most common way to get 3D by EM', 'advantages: no size limit, little sample, native state; disadvantages: very expensive, special building, training'], 'tbox', 'sm');
      return o;
    },
    init: { vis: 'ntube', flip: 0 },
    layout: function (P) {
      var st = base(Onm);
      on(st, Onm, P.vis);
      if (st.dot.o) { st.dot.x = 690; st.dot.y = P.flip ? LV.hi : LV.lo; }
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: a protein in solution, no crystal',
        en: 'NMR stands for <b>nuclear magnetic resonance</b>. It looks at the <b>nuclei</b> of atoms, the tiny centres made of protons and neutrons, not at the electrons. The protein stays dissolved in liquid in a thin glass tube: <b>no crystal is needed</b>. Its best-known application is the MRI scanner in hospitals. Goal: a 3D structure of the protein.',
        nl: 'NMR (kernspinresonantie) kijkt naar de kernen van atomen, niet naar de elektronen. Het eiwit blijft opgelost in een dun glazen buisje: geen kristal nodig. Bekendste toepassing: de MRI-scanner. Doel: een 3D-structuur.',
        f: [{ vis: 'ntube' }] },
      { title: 'A spinning nucleus is a tiny magnet',
        en: 'Some nuclei have a <b>spin</b>: picture the nucleus spinning around its own axis, like a top. A nucleus is electrically charged, so a spinning nucleus makes a small <b>magnetic field</b>: it behaves like a tiny compass needle. For proteins the important nuclei are hydrogen-1, carbon-13, nitrogen-15 and phosphorus-31.',
        nl: 'Sommige kernen hebben een spin: ze draaien rond hun as als een tol. Een geladen, draaiende kern is een klein magneetje, een kompasnaaldje. Belangrijk voor eiwitten: waterstof-1, koolstof-13, stikstof-15 en fosfor-31.',
        f: [{ vis: 'nuc' }] },
      { title: 'Without a magnet: random directions',
        en: 'Without an outside magnet, the tiny needles of all the nuclei point in <b>random directions</b>. Nothing can be measured yet.',
        nl: 'Zonder magneet wijzen alle naaldjes in willekeurige richtingen. Er valt nog niets te meten.',
        f: [{ vis: 'random' }] },
      { title: 'In a strong field: spin-up or spin-down',
        en: 'In a strong magnetic field, called <b>B₀</b>, a proton can point in only two ways: <b>spin-up</b>, along the field, or <b>spin-down</b>, against it. Each orientation has its own energy: spin-up is the lower <b>ground state</b>, spin-down the higher <b>excited state</b>.',
        nl: 'In een sterk magneetveld B-nul kan een proton maar twee kanten op: spin-up (mee met het veld, grondtoestand, lagere energie) of spin-down (tegen het veld, aangeslagen toestand, hogere energie).',
        f: [{ vis: 'field' }, { vis: 'field,levels,dot', flip: 0 }] },
      { title: 'A radio wave flips the nucleus: resonance',
        en: 'The sample is probed with <b>radio waves</b>. If the frequency matches exactly the energy gap between the two states, the nucleus <b>absorbs</b> the wave and <b>flips</b> to the higher state. This matching is <b>resonance absorption</b>, like pushing a swing at exactly the right rhythm.',
        nl: 'Het staal wordt bestraald met radiogolven. Past de frequentie precies bij het energieverschil, dan absorbeert de kern de golf en klapt om: resonantie-absorptie, zoals een schommel op het juiste ritme duwen.',
        f: [{ vis: 'field,levels,dot,radio', flip: 0 }, { vis: 'field,levels,dot,radio,lres', flip: 1 }] },
      { title: 'The spectrum: absorption against frequency',
        en: 'The absorption is detected. Plotting the absorption against the frequency gives a pattern of peaks: the <b>NMR absorption spectrum</b>. Each nucleus feels slightly different surroundings, so it absorbs at a slightly different frequency. The spectrum of a protein with a bound ligand looks different: this is how NMR shows binding.',
        nl: 'De absorptie wordt gemeten. Absorptie tegen frequentie geeft pieken: het NMR-spectrum. Elke kern heeft een andere omgeving en dus een iets andere frequentie. Met een gebonden ligand verandert het spectrum: zo toont NMR binding.',
        f: [{ vis: 'spec' }] },
      { title: 'The instrument: a huge superconducting magnet',
        en: 'An example from the syllabus: a <b>900 MHz</b> NMR instrument with a <b>21.2 tesla</b> magnet. For comparison, the Earth\'s field is 0.00003 to 0.00007 tesla and a hospital MRI scanner 1.5, 3 or 7 tesla. The magnet is <b>superconducting</b> and must be shielded from the Earth\'s field. For NMR the protein is labelled with carbon-13 and nitrogen-15 while E. coli cells make it.',
        say: 'An example from the syllabus: a 900 megahertz NMR instrument with a 21.2 tesla magnet. For comparison, the Earth\'s field is 0.00003 to 0.00007 tesla and a hospital MRI scanner 1.5, 3 or 7 tesla. The magnet is superconducting and must be shielded from the Earth\'s field. For NMR the protein is labelled with carbon-13 and nitrogen-15 while E. coli cells make it.',
        nl: 'Voorbeeld: een 900 MHz-toestel met een magneet van 21,2 tesla. Ter vergelijking: de aarde 0,00003 tot 0,00007 tesla, een MRI 1,5, 3 of 7 tesla. De magneet is supergeleidend en afgeschermd. Het eiwit wordt in E. coli gelabeld met koolstof-13 en stikstof-15.',
        f: [{ vis: 'magnet' }] },
      { title: 'From limits to about 100 conformations',
        en: 'The NMR data are not one picture but many <b>distance and angle limits</b> between atoms. A computer calculates usually about <b>100 conformations</b>, possible 3D shapes, that fit those limits.',
        nl: 'NMR-data zijn geen beeld maar veel afstands- en hoekbeperkingen tussen atomen. De computer berekent meestal zo\'n 100 conformaties die daaraan voldoen.',
        f: [{ vis: 'limits' }, { vis: 'many' }] },
      { title: 'Keep the best 10 to 20: the NMR ensemble',
        en: 'A subgroup of <b>10 or 20 conformers</b> with the fewest errors is selected to represent the NMR model. Laid on top of each other they differ a little: more variation in the <b>side chains at the surface</b>, and pronounced disorder at the <b>ends of the chain</b>. The <b>RMSD</b>, root mean square deviation, the average distance between the atoms of the superimposed conformers, measures the accuracy: small RMSD, good agreement.',
        nl: 'De 10 tot 20 conformeren met de minste fouten vormen het NMR-model. Over elkaar gelegd verschillen ze wat: meer variatie aan het oppervlak en duidelijke wanorde aan de uiteinden. De RMSD (gemiddelde afstand tussen de atomen) meet de nauwkeurigheid.',
        f: [{ vis: 'ens' }, { vis: 'ens,lens' }] },
      { title: 'NMR and X-ray complement each other',
        en: 'X-ray crystallography and solution NMR are the only two methods suitable for high-throughput structure determination, and their strengths are <b>complementary</b>. X-ray is complete and fast when the protein forms good crystals. NMR is best for <b>small</b> proteins that are partly disordered, take several stable shapes, bind ligands weakly or do not crystallize. A low-resolution NMR structure can even help solve the phase problem.',
        nl: 'X-ray en NMR in oplossing zijn de enige twee high-throughput methodes en vullen elkaar aan. X-ray: volledig en snel als het eiwit goed kristalliseert. NMR: beter voor kleine, deels ongeordende eiwitten met meerdere vormen of zwakke binding, of die niet kristalliseren.',
        f: [{ vis: 'cmp' }] },
      { title: 'Cryo-EM: freeze the sample into glass',
        en: 'The third method, <b>electron microscopy</b>, images molecules with a beam of electrons, which have a much shorter wavelength than light and so show finer details. In <b>cryo-EM</b> the sample is frozen very rapidly as a thin film: the water becomes glass-like instead of forming ice crystals. This is <b>vitrification</b>. The molecules stay as they are in water.',
        nl: 'De derde methode, elektronenmicroscopie, gebruikt een elektronenbundel met veel kortere golflengte dan licht. Bij cryo-EM wordt het staal razendsnel bevroren als dunne laag: het water wordt glasachtig, geen ijskristallen. Dat is vitrificatie.',
        f: [{ vis: 'vit' }] },
      { title: 'Many 2D images become one 3D structure',
        en: 'First the images with the best electron exposure are selected. Each image is a flat, 2D projection of a molecule lying in some orientation. With enough images taken from <b>different angles</b>, a computer combines the projections into one <b>3D reconstruction</b>. The most common way to get 3D by EM is <b>tomography</b>. EM has no size limit and needs little sample, but it is very expensive.',
        nl: 'Eerst worden de beste beelden gekozen. Elk beeld is een 2D-projectie. Met genoeg beelden vanuit verschillende hoeken combineert de computer ze tot een 3D-reconstructie. Meest gebruikte 3D-methode: tomografie. Geen groottelimiet en weinig staal nodig, maar erg duur.',
        f: [{ vis: 'proj' }] }
    ]
  };

  A.scenes.xray = sceneXray;
  A.scenes.nmr = sceneNmr;
})();
