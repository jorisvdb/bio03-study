/* Scenes for proteins.html: #pp = from peptide chain to helix and sheet, #fold = the hydrophobic core and the tertiary interactions.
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
  function short(g, a, b, cls) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), k = 15 / L; return line(g, a[0] + dx * k, a[1] + dy * k, b[0] - dx * k, b[1] - dy * k, cls); }
  function atom(g, x, y, s, cls, r) { circ(g, x, y, r || 13, cls); T(g, x, y + 4, s, 'at'); }
  function base(O) { var st = {}; for (var id in O) st[id] = { x: 0, y: 0, o: 0 }; return st; }
  function on(st, O, list) { list.split(',').forEach(function (id) { id = id.trim(); if (id && O[id]) st[id] = { x: 0, y: 0, o: 1 }; }); }

  /* =================================================================
     Scene 1: from a chain of amino acids to the α helix and the β sheet
     ================================================================= */
  var Opp = {};
  // backbone atoms N, Cα, C, N, Cα, C, ... drawn as a zig-zag
  var AT = [];
  for (var ai = 0; ai < 12; ai++) AT.push([160 + 60 * ai, ai % 2 ? 240 : 200]);
  var KIND = ['N', 'Cα', 'C'];
  var scenePp = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation: amino acids join into a chain of flat peptide plates that turn at the C-alpha atoms and fold into an alpha helix or a beta sheet',
    legend: [['--nN', 'nitrogen (N)'], ['--ca', 'Cα, the central carbon of a residue'], ['--cc', 'carbon of the C=O group'], ['--oo', 'oxygen (O)'], ['--rg', 'side chain (R)'], ['--plate', 'flat peptide plate'], ['--hb', 'hydrogen bond'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Opp = {}, g, i;
      marker(svg, 'arr_pp');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      /* two free amino acids */
      g = grp(svg, o, 'aa1');
      T(g, 222, 225, 'H₂N', 'L', 'middle'); line(g, 244, 220, 287, 220, 'bond');
      line(g, 300, 207, 300, 162, 'bond'); circ(g, 300, 146, 17, 'rg'); T(g, 300, 151, 'R₁', 'at');
      line(g, 300, 233, 300, 262, 'bond'); T(g, 300, 280, 'H', 'L');
      line(g, 313, 220, 347, 220, 'bond'); line(g, 357, 207, 357, 182, 'bond'); line(g, 363, 207, 363, 182, 'bond');
      atom(g, 300, 220, 'Cα', 'ca'); atom(g, 360, 220, 'C', 'cc'); atom(g, 360, 170, 'O', 'oo');
      T(g, 300, 112, 'amino acid 1', 'lbl');
      g = grp(svg, o, 'oh1'); line(g, 373, 220, 395, 220, 'bond'); T(g, 412, 225, 'OH', 'L');
      g = grp(svg, o, 'aa2');
      line(g, 560, 207, 560, 186, 'bond'); T(g, 560, 178, 'H', 'L');
      line(g, 573, 220, 607, 220, 'bond'); line(g, 620, 207, 620, 162, 'bond'); circ(g, 620, 146, 17, 'rg'); T(g, 620, 151, 'R₂', 'at');
      line(g, 620, 233, 620, 262, 'bond'); T(g, 620, 280, 'H', 'L');
      line(g, 633, 220, 667, 220, 'bond'); line(g, 677, 207, 677, 182, 'bond'); line(g, 683, 207, 683, 182, 'bond');
      line(g, 693, 220, 715, 220, 'bond'); T(g, 732, 225, 'OH', 'L');
      atom(g, 560, 220, 'N', 'nN'); atom(g, 620, 220, 'Cα', 'ca'); atom(g, 680, 220, 'C', 'cc'); atom(g, 680, 170, 'O', 'oo');
      T(g, 620, 112, 'amino acid 2', 'lbl');
      g = grp(svg, o, 'hn2'); line(g, 528, 220, 547, 220, 'bond'); T(g, 516, 225, 'H', 'L');
      g = grp(svg, o, 'lfree'); T(g, 500, 340, 'every amino acid: a central carbon Cα with an amino group (H₂N), a carboxyl group (COOH), an H and a side chain R', 'sm');
      T(g, 500, 360, 'the 20 amino acids differ only in their side chain R', 'sm');
      g = grp(svg, o, 'leave'); rect(g, 393, 200, 140, 40, 'hlbox', 10); T(g, 463, 262, 'OH + H leave together …', 'lbl');
      g = grp(svg, o, 'h2o'); circ(g, 463, 218, 26, 'water'); T(g, 463, 223, 'H₂O', 'lbl'); T(g, 463, 258, '… as one water molecule', 'sm');
      g = grp(svg, o, 'pbond'); line(g, 373, 220, 417, 220, 'pb'); T(g, 395, 300, 'peptide bond (C–N)', 'lbl');
      T(g, 395, 318, 'the new link between the C of one amino acid and the N of the next', 'sm');
      /* the chain */
      g = grp(svg, o, 'plates');
      [[[220, 240], [280, 150], [400, 200], [340, 290]], [[400, 200], [520, 150], [580, 240], [460, 290]], [[580, 240], [640, 150], [760, 200], [700, 290]]].forEach(function (p) { poly(g, p, 'plate'); });
      g = grp(svg, o, 'chain');
      for (i = 0; i < 11; i++) line(g, AT[i][0], AT[i][1], AT[i + 1][0], AT[i + 1][1], 'bond');
      [[2, -1], [5, 1], [8, -1], [11, 1]].forEach(function (q) { var a = AT[q[0]]; line(g, a[0] - 3, a[1], a[0] - 3, a[1] + q[1] * 40, 'bond'); line(g, a[0] + 3, a[1], a[0] + 3, a[1] + q[1] * 40, 'bond'); atom(g, a[0], a[1] + q[1] * 50, 'O', 'oo', 11); });
      [[3, 1], [6, -1], [9, 1]].forEach(function (q) { var a = AT[q[0]]; line(g, a[0], a[1], a[0], a[1] + q[1] * 40, 'bond'); circ(g, a[0], a[1] + q[1] * 50, 9, 'hh'); T(g, a[0], a[1] + q[1] * 50 + 4, 'H', 'atd'); });
      [[1, 1], [4, -1], [7, 1], [10, -1]].forEach(function (q, k) { var a = AT[q[0]]; line(g, a[0], a[1], a[0], a[1] + q[1] * 50, 'bond'); circ(g, a[0], a[1] + q[1] * 64, 15, 'rg'); T(g, a[0], a[1] + q[1] * 64 + 4, 'R' + (k + 1), 'at'); });
      line(g, 820, 240, 860, 240, 'bond'); T(g, 878, 245, 'OH', 'L'); T(g, 128, 205, 'H₂', 'L');
      for (i = 0; i < 12; i++) atom(g, AT[i][0], AT[i][1], KIND[i % 3], ['nN', 'ca', 'cc'][i % 3]);
      g = grp(svg, o, 'lchain');
      T(g, 150, 160, 'N-terminus', 'lbl'); T(g, 150, 176, '(free amino group)', 'sm');
      T(g, 860, 300, 'C-terminus', 'lbl'); T(g, 860, 316, '(free carboxyl group)', 'sm');
      T(g, 500, 380, 'backbone: N – Cα – C, N – Cα – C, … ; the side chains R hang off the Cα atoms', 'lbl');
      T(g, 500, 400, 'an amino acid inside a chain is called a residue: what is left after it lost water', 'sm');
      g = grp(svg, o, 'hlPlate'); poly(g, [[214, 240], [280, 140], [406, 200], [340, 300]], 'hlbox');
      T(g, 300, 82, 'one flat plate: C=O, C–N, N–H and the two Cα atoms on either side', 'lbl');
      T(g, 300, 100, 'the peptide bond is planar: it does not turn', 'sm');
      g = grp(svg, o, 'rings');
      el('ellipse', { cx: 370, cy: 220, rx: 9, ry: 28, transform: 'rotate(-33.7 370 220)', 'class': 'ring' }, g);
      el('ellipse', { cx: 430, cy: 220, rx: 9, ry: 28, transform: 'rotate(33.7 430 220)', 'class': 'ring' }, g);
      T(g, 342, 196, 'φ', 'greek'); T(g, 458, 196, 'ψ', 'greek');
      T(g, 400, 60, 'only the two bonds at each Cα can turn, like hinges between the plates', 'lbl');
      T(g, 400, 78, 'φ (phi) = rotation around N–Cα;  ψ (psi) = rotation around Cα–C', 'lbl');
      g = grp(svg, o, 'clash');
      circ(g, 880, 120, 30, 'vdw'); circ(g, 920, 120, 30, 'vdw'); T(g, 880, 125, 'atom', 'sm'); T(g, 920, 125, 'atom', 'sm');
      line(g, 885, 95, 915, 145, 'xmark'); line(g, 915, 95, 885, 145, 'xmark');
      T(g, 900, 172, 'too close:', 'lbl'); T(g, 900, 188, 'steric hindrance', 'lbl');
      T(g, 500, 400, 'many (φ, ψ) pairs would push atoms into each other; only some combinations are possible', 'lbl');
      /* Ramachandran plot */
      g = grp(svg, o, 'rama');
      rect(g, 110, 70, 280, 280, 'plotbg', 0);
      el('ellipse', { cx: 155, cy: 120, rx: 42, ry: 40, 'class': 'allowed' }, g);
      el('ellipse', { cx: 206, cy: 250, rx: 26, ry: 34, 'class': 'allowed' }, g);
      el('ellipse', { cx: 293, cy: 180, rx: 14, ry: 18, 'class': 'allowed2' }, g);
      line(g, 250, 70, 250, 350, 'axis0'); line(g, 110, 210, 390, 210, 'axis0');
      T(g, 250, 372, 'φ (phi)  from −180° to +180°', 'lbl'); T(g, 92, 210, 'ψ', 'greek', 'end'); T(g, 92, 228, '(psi)', 'sm', 'end');
      T(g, 155, 124, 'β strand', 'lbl'); T(g, 206, 254, 'α helix', 'lbl'); T(g, 345, 146, 'left-handed', 'sm'); T(g, 345, 160, 'helix (rare)', 'sm');
      T(g, 250, 52, 'Ramachandran plot (G.N. Ramachandran, 1963)', 'lbl');
      g = grp(svg, o, 'ramaTxt');
      box(g, 450, 90, 510, 230, ['Each residue becomes one dot at its (φ, ψ).', 'White area: two atoms would come closer than the sum', 'of their van der Waals radii ("personal space"): not allowed.', 'This holds for every amino acid except glycine,', 'which has only an H as side chain.', 'Darker areas: allowed, no steric hindrance.', 'Residues in α helices and β strands fall mainly there.', '(Positions of the areas sketched roughly.)'], 'tbox', 'sm', 'start');
      /* α helix */
      g = grp(svg, o, 'helix');
      var hp = [];
      for (i = 0; i <= 16; i++) { var a = i * 100 * Math.PI / 180; hp.push([210 + 62 * Math.sin(a), 395 - i * 18, Math.cos(a)]); }
      var fine = [];
      for (i = 0; i <= 160; i++) { var af = i * 10 * Math.PI / 180; fine.push([210 + 62 * Math.sin(af), 395 - i * 1.8]); }
      pline(g, fine, 'hbb');
      hp.forEach(function (p) {
        var out = p[0] >= 210 ? 1 : -1;
        if (Math.abs(p[0] - 210) > 30) line(g, p[0], p[1], p[0] + out * 30, p[1], 'side');
        circ(g, p[0], p[1], 8, p[2] > 0 ? 'ca' : 'ca back');
      });
      path(g, 'M300 395 L 300 330', 'brk'); T(g, 306, 360, '3.6 residues', 'sm', 'start'); T(g, 306, 374, 'per turn', 'sm', 'start');
      T(g, 210, 60, 'α helix: a right-handed spiral', 'lbl'); T(g, 210, 76, 'side chains point outward', 'sm');
      g = grp(svg, o, 'hrow');
      for (i = 0; i < 8; i++) { atom(g, 470 + i * 62, 260, String(i + 1), 'ca'); if (i < 7) line(g, 483 + i * 62, 260, 519 + i * 62, 260, 'bond'); }
      for (i = 0; i < 4; i++) path(g, 'M' + (470 + i * 62) + ' 245 Q ' + (470 + i * 62 + 124) + ' ' + (150 - i * 14) + ' ' + (470 + (i + 4) * 62) + ' 245', 'hbarc');
      T(g, 687, 300, 'the chain laid out straight: residues 1 to 8', 'sm');
      T(g, 687, 110, 'hydrogen bond: C=O of residue i → N–H of residue i + 4', 'lbl');
      T(g, 687, 330, 'all possible hydrogen bonds inside the helix are used (saturated),', 'sm');
      T(g, 687, 346, 'except a few at each end, where there is no partner', 'sm');
      g = grp(svg, o, 'htab');
      box(g, 440, 90, 520, 170, ['Three helices (page 2.2)', '3₁₀ helix: 3 residues per turn, bond i → i + 3, tighter', 'α helix: 3.6 residues per turn, bond i → i + 4, most common', 'π helix: 4.4 residues per turn, bond i → i + 5, wider, rare', 'Trick: bigger jump → more residues per turn', 'left-handed helices are harder to form (steric restrictions)'], 'tbox', 'sm', 'start');
      /* β strand */
      g = grp(svg, o, 'strand');
      var sp = [];
      for (i = 0; i < 8; i++) sp.push([170 + i * 85, 215 + (i % 2 ? 14 : -14)]);
      pline(g, sp, 'hbb');
      sp.forEach(function (p, k) { var d = k % 2 ? 1 : -1; line(g, p[0], p[1], p[0], p[1] + d * 52, 'side'); circ(g, p[0], p[1] + d * 62, 11, 'rg'); circ(g, p[0], p[1], 9, 'ca'); });
      el('path', { d: 'M790 215 L 860 215', 'class': 'arr', 'marker-end': 'url(#arr_pp)' }, g);
      T(g, 885, 220, 'C end', 'sm', 'start'); T(g, 140, 220, 'N end', 'sm', 'end');
      T(g, 500, 60, 'β strand: short (5 to 8 residues) and almost fully stretched out', 'lbl');
      T(g, 500, 340, 'φ and ψ are rotated about 180° with respect to each other: a zigzag', 'sm');
      T(g, 500, 358, 'the side chains point alternately up, down, up, down', 'sm');
      /* β sheets */
      g = grp(svg, o, 'sA'); rect(g, 200, 150, 520, 26, 'strandA', 3); el('path', { d: 'M720 135 L 770 163 L 720 191 Z', 'class': 'strandA' }, g); T(g, 180, 168, 'N', 'lbl', 'end'); T(g, 790, 168, 'C', 'lbl', 'start');
      g = grp(svg, o, 'sBa'); rect(g, 250, 270, 520, 26, 'strandB', 3); el('path', { d: 'M250 255 L 200 283 L 250 311 Z', 'class': 'strandB' }, g); T(g, 790, 288, 'N', 'lbl', 'start'); T(g, 180, 288, 'C', 'lbl', 'end');
      g = grp(svg, o, 'sBp'); rect(g, 200, 270, 520, 26, 'strandB', 3); el('path', { d: 'M720 255 L 770 283 L 720 311 Z', 'class': 'strandB' }, g); T(g, 180, 288, 'N', 'lbl', 'end'); T(g, 790, 288, 'C', 'lbl', 'start');
      g = grp(svg, o, 'hbs'); for (i = 0; i < 7; i++) line(g, 260 + i * 70, 180, 260 + i * 70, 266, 'hbl');
      g = grp(svg, o, 'lAnti'); T(g, 500, 70, 'antiparallel sheet: neighbouring strands run in opposite directions', 'lbl');
      T(g, 500, 395, 'dashed lines: hydrogen bonds between the backbones of neighbouring strands', 'sm'); T(g, 500, 350, 'arrows point to the C end; N and C ends alternate', 'sm');
      g = grp(svg, o, 'lPar'); T(g, 500, 70, 'parallel sheet: neighbouring strands run in the same direction', 'lbl');
      T(g, 500, 395, 'dashed lines: hydrogen bonds between the backbones of neighbouring strands', 'sm'); T(g, 500, 350, 'N ends on the same side; a mix of both (mixed sheet) is much less common', 'sm');
      g = grp(svg, o, 'sum');
      box(g, 120, 90, 760, 250, ['Summary', 'The peptide bond is flat; the chain can only turn at each Cα: φ around N–Cα, ψ around Cα–C.', 'Steric hindrance allows only some (φ, ψ) pairs (Ramachandran plot); together they decide the 3D shape.', 'α helix: right-handed, 3.6 residues per turn, C=O of i bonds to N–H of i + 4, side chains outward.', 'β strand: 5–8 residues, stretched; strands join into a parallel or antiparallel sheet,', 'side chains alternate up and down; strands almost always have a right-handed twist.', 'In both, the polar N–H and C=O groups of the backbone are paired up in hydrogen bonds.', 'That is why helices and sheets can sit inside the protein: see the next animation.'], 'tbox', 'sm');
      return o;
    },
    init: { vis: 'aa1,aa2,oh1,hn2,lfree', join: 0, wy: 0 },
    layout: function (P) {
      var st = base(Opp);
      on(st, Opp, P.vis);
      if (st.aa2.o) st.aa2.x = P.join ? -130 : 0;
      if (st.h2o.o) st.h2o.y = P.wy;
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: two free amino acids',
        en: 'A protein is a chain of <b>amino acids</b>. Each amino acid has the same core: a central carbon atom called <b>Cα</b> (C-alpha) with four groups on it: an amino group (H₂N), a carboxyl group (COOH), a hydrogen atom (H) and a <b>side chain R</b>. The 20 amino acids differ only in their side chain. Goal of this animation: see how a chain forms and which regular 3D shapes it can take.',
        nl: 'Een eiwit is een keten van aminozuren. Elk aminozuur heeft dezelfde kern: een centraal koolstofatoom Cα met een aminogroep, een carboxylgroep, een H en een zijketen R. De 20 aminozuren verschillen alleen in hun zijketen. Doel: zien hoe een keten ontstaat en welke vaste 3D-vormen hij kan aannemen.',
        f: [{ vis: 'aa1,aa2,oh1,hn2,lfree', join: 0 }] },
      { title: 'A peptide bond forms and water leaves',
        en: 'The carboxyl group of amino acid 1 reacts with the amino group of amino acid 2. The carboxyl group gives up an OH, the amino group gives up one H, and together they leave as one <b>water</b> molecule (H₂O). The new link between the C and the N is the <b>peptide bond</b>.',
        nl: 'De carboxylgroep van aminozuur 1 reageert met de aminogroep van aminozuur 2. De OH en één H gaan samen weg als water. De nieuwe binding tussen de C en de N is de peptidebinding.',
        f: [{ vis: 'aa1,aa2,oh1,hn2,leave', join: 0, wy: 0 }, { vis: 'aa1,aa2,h2o,pbond', join: 1, wy: -165 }] },
      { title: 'The chain: backbone, residues and two ends',
        en: 'Repeat this many times and you get a <b>polypeptide</b>, a long chain. Its <b>backbone</b> repeats N – Cα – C, N – Cα – C, and the side chains hang off the Cα atoms. An amino acid inside the chain is called a <b>residue</b> (it lost atoms to the water). The chain has a direction: it begins at the <b>N-terminus</b> with a free amino group and ends at the <b>C-terminus</b> with a free carboxyl group.',
        nl: 'Herhaal dit en je krijgt een polypeptide. De ruggengraat herhaalt N – Cα – C; de zijketens hangen aan de Cα-atomen. Een aminozuur in de keten heet een residu. De keten heeft een richting: van de N-terminus (vrije aminogroep) naar de C-terminus (vrije carboxylgroep).',
        f: [{ vis: 'chain,lchain' }] },
      { title: 'The peptide bond is flat: a row of plates',
        en: 'The peptide bond is <b>planar</b> (flat) and does not turn, because the C–N bond behaves partly like a double bond. The C=O, the C–N, the N–H and the two Cα atoms on either side all lie in one flat <b>plate</b>. So the chain is a row of flat plates, joined at the Cα atoms like the pages of a book joined at hinges.',
        nl: 'De peptidebinding is vlak en draait niet, omdat de C–N-binding zich deels als een dubbele binding gedraagt. C=O, C–N, N–H en de twee Cα-atomen liggen in één vlak plaatje. De keten is dus een rij vlakke plaatjes die scharnieren aan de Cα-atomen.',
        f: [{ vis: 'chain,plates' }, { vis: 'chain,plates,hlPlate' }] },
      { title: 'Only two angles can turn: phi and psi',
        en: 'Only the two bonds at each Cα can rotate. The rotation around the bond <b>N–Cα</b> is the angle <b>phi</b> (φ); the rotation around the bond <b>Cα–C</b> is the angle <b>psi</b> (ψ). Both are <b>torsion angles</b> (dihedral angles): look straight along the bond and measure how far the front part is turned relative to the back part, from −180° to +180°. Trick: N comes before C, and phi comes before psi.',
        say: 'Only the two bonds at each C-alpha can rotate. The rotation around the bond N to C-alpha is the angle phi; the rotation around the bond C-alpha to C is the angle psi. Both are torsion angles, or dihedral angles: look straight along the bond and measure how far the front part is turned relative to the back part, from minus 180 to plus 180 degrees. Trick: N comes before C, and phi comes before psi.',
        nl: 'Alleen de twee bindingen aan elke Cα kunnen draaien. De draaiing rond N–Cα is de hoek phi, rond Cα–C de hoek psi. Het zijn torsiehoeken, van min 180 tot plus 180 graden. Ezelsbruggetje: N komt voor C, phi komt voor psi.',
        f: [{ vis: 'chain,plates,rings' }] },
      { title: 'Steric hindrance: atoms need their space',
        en: 'The side chains and backbone atoms take up space. Some combinations of φ and ψ would push two atoms into each other: this is <b>steric hindrance</b> (atoms are in each other\'s way). Those combinations are impossible. So only a limited set of shapes can form, and the φ and ψ of every residue together <b>determine the 3D structure</b> of the protein.',
        say: 'The side chains and backbone atoms take up space. Some combinations of phi and psi would push two atoms into each other: this is steric hindrance. Those combinations are impossible. So only a limited set of shapes can form, and the phi and psi of every residue together determine the 3D structure of the protein.',
        nl: 'Zijketens en ruggengraatatomen nemen plaats in. Sommige combinaties van phi en psi duwen atomen in elkaar: sterische hindering. Die combinaties kunnen niet. De phi- en psi-hoeken van alle residuen samen bepalen de 3D-structuur.',
        f: [{ vis: 'chain,plates,rings,clash' }] },
      { title: 'The Ramachandran plot shows the allowed pairs',
        en: 'Put φ on the horizontal axis and ψ on the vertical axis: every residue becomes one dot. This is the <b>Ramachandran plot</b> (1963). In the white area two atoms would come closer than the sum of their <b>van der Waals radii</b> (their "personal space"), so it is forbidden for every amino acid except glycine. The darker areas are allowed; residues in α helices and β strands fall mainly there.',
        say: 'Put phi on the horizontal axis and psi on the vertical axis: every residue becomes one dot. This is the Ramachandran plot, from 1963. In the white area two atoms would come closer than the sum of their van der Waals radii, their personal space, so it is forbidden for every amino acid except glycine. The darker areas are allowed; residues in alpha helices and beta strands fall mainly there.',
        nl: 'Zet phi horizontaal en psi verticaal: elk residu wordt één punt. Dat is de Ramachandran-plot (1963). In het witte gebied komen atomen te dicht bij elkaar (van-der-Waalsstraal), dus verboden, behalve voor glycine. In de donkere gebieden liggen vooral de residuen van helices en strengen.',
        f: [{ vis: 'rama' }, { vis: 'rama,ramaTxt' }] },
      { title: 'The α helix: 3.6 residues per turn',
        en: 'The most common regular shape is the <b>α helix</b>: the chain winds into a <b>right-handed</b> spiral, like a normal screw, with <b>3.6 residues per turn</b>. The side chains sit on the outside and <b>point outward</b>. Almost all helices in proteins are right-handed; a left-handed helix is harder to form because atoms get in each other\'s way.',
        nl: 'De meest voorkomende vaste vorm is de alfa-helix: een rechtsdraaiende spiraal met 3,6 residuen per winding. De zijketens wijzen naar buiten. Linksdraaiende helices zijn moeilijker door sterische beperkingen.',
        f: [{ vis: 'helix' }] },
      { title: 'Hydrogen bonds hold the helix: i to i + 4',
        en: 'A <b>hydrogen bond</b> is a weak attraction between an H on an N or O and another O or N. In the α helix the C=O of residue <b>i</b> bonds to the N–H of residue <b>i + 4</b>: 1 to 5, 2 to 6, and so on. All possible hydrogen bonds inside the helix are used (<b>saturated</b>), except a few at each end, where there is no partner.',
        nl: 'Een waterstofbrug is een zwakke aantrekking tussen een H op N of O en een andere O of N. In de alfa-helix bindt de C=O van residu i met de N–H van residu i + 4. Alle mogelijke bruggen worden gebruikt (verzadigd), behalve een paar aan de uiteinden.',
        f: [{ vis: 'helix,hrow' }] },
      { title: 'Three kinds of helix',
        en: 'Two rarer helices follow the same idea with another jump. The <b>3₁₀ helix</b> has 3 residues per turn and a bond from i to i + 3: tighter. The <b>π helix</b> has 4.4 residues per turn and a bond from i to i + 5: wider, and rare. Memory trick: the bigger the jump, the more residues per turn; the middle one, α, is the common one.',
        say: 'Two rarer helices follow the same idea with another jump. The three-ten helix has 3 residues per turn and a bond from i to i plus 3: tighter. The pi helix has 4.4 residues per turn and a bond from i to i plus 5: wider, and rare. Memory trick: the bigger the jump, the more residues per turn; the middle one, alpha, is the common one.',
        nl: 'De drie-tien-helix: 3 residuen per winding, brug i naar i + 3, nauwer. De pi-helix: 4,4 residuen per winding, brug i naar i + 5, wijder en zeldzaam. Hoe groter de sprong, hoe meer residuen per winding; de middelste, alfa, komt het meest voor.',
        f: [{ vis: 'helix,htab' }] },
      { title: 'The β strand: stretched out, side chains alternate',
        en: 'The second regular shape is the <b>β strand</b>: a short stretch of <b>5 to 8 residues</b>, almost completely extended. Its φ and ψ are rotated about 180° with respect to each other, which gives a zigzag. The side chains point <b>alternately</b> to the two sides: up, down, up, down. A strand is drawn as an arrow pointing to the C end.',
        say: 'The second regular shape is the beta strand: a short stretch of 5 to 8 residues, almost completely extended. Its phi and psi are rotated about 180 degrees with respect to each other, which gives a zigzag. The side chains point alternately to the two sides: up, down, up, down. A strand is drawn as an arrow pointing to the C end.',
        nl: 'De tweede vaste vorm is de bèta-streng: 5 tot 8 residuen, bijna helemaal uitgerekt, een zigzag. De zijketens wijzen afwisselend naar boven en naar onder. Een streng wordt getekend als pijl naar het C-einde.',
        f: [{ vis: 'strand' }] },
      { title: 'Strands join into a sheet: antiparallel',
        en: 'When <b>hydrogen bonds</b> form between the backbones of neighbouring strands, they make a pleated <b>β sheet</b>. In an <b>antiparallel</b> sheet the neighbouring strands run in opposite directions: their N and C ends alternate.',
        nl: 'Waterstofbruggen tussen de ruggengraten van naburige strengen vormen een geplooid bèta-blad. In een antiparallel blad lopen naburige strengen in tegengestelde richting.',
        f: [{ vis: 'sA,sBa' }, { vis: 'sA,sBa,hbs,lAnti' }] },
      { title: 'Parallel and mixed sheets',
        en: 'In a <b>parallel</b> sheet the neighbouring strands run in the <b>same</b> direction, with their N ends on the same side. A <b>mixed</b> sheet has some pairs parallel and some antiparallel; that is much less common. Strands almost always have a slight <b>right-handed twist</b>.',
        nl: 'In een parallel blad lopen naburige strengen in dezelfde richting. Een gemengd blad (deels parallel, deels antiparallel) is veel zeldzamer. Strengen hebben bijna altijd een lichte rechtse twist.',
        f: [{ vis: 'sA,sBp,hbs,lPar' }] },
      { title: 'Summary: angles decide the shape',
        en: 'The flat peptide plates can only turn at the Cα atoms, through φ and ψ; steric hindrance allows only some pairs, and those angles decide the 3D shape. The α helix and the β sheet are the two common regular shapes. In both, the polar N–H and C=O groups of the backbone are paired up in hydrogen bonds. That is exactly why they can sit inside a protein, which is the topic of the next animation.',
        say: 'The flat peptide plates can only turn at the C-alpha atoms, through phi and psi; steric hindrance allows only some pairs, and those angles decide the 3D shape. The alpha helix and the beta sheet are the two common regular shapes. In both, the polar N-H and C=O groups of the backbone are paired up in hydrogen bonds. That is exactly why they can sit inside a protein, which is the topic of the next animation.',
        nl: 'De vlakke plaatjes draaien alleen aan de Cα-atomen (phi en psi); sterische hindering laat maar sommige paren toe, en die hoeken bepalen de 3D-vorm. Helix en blad zijn de twee gewone vormen. In beide zijn de polaire N–H en C=O van de ruggengraat gepaard in waterstofbruggen; daarom kunnen ze in het binnenste van een eiwit zitten.',
        f: [{ vis: 'sum' }] }
    ]
  };

  /* =================================================================
     Scene 2: what holds the fold together
     ================================================================= */
  var Ofo = {};
  // [type, amino acid letter, folded angle (deg), folded radius]
  var BEADS = [['p', 'S', 170, 125], ['c', 'C', 195, 88], ['h', 'L', 230, 48], ['p', 'T', 255, 125], ['h', 'V', 280, 55], ['h', 'I', 315, 45],
    ['p', 'N', 320, 128], ['h', 'F', 350, 55], ['p', 'Q', 15, 125], ['k', 'K', 40, 30], ['h', 'A', 70, 55], ['p', 'S', 85, 128],
    ['d', 'D', 115, 28], ['h', 'M', 150, 52], ['p', 'T', 195, 128], ['c', 'C', 222, 92]];
  var FX = 500, FY = 220;
  function folded(b) { var a = b[2] * Math.PI / 180; return [FX + 1.3 * b[3] * Math.cos(a), FY + 1.3 * b[3] * Math.sin(a)]; }
  function extended(i) { return [80 + 56 * i, 230 + 35 * Math.sin(i * 0.8)]; }
  var BCLS = { p: 'polr', h: 'hyd', k: 'plus', d: 'minus', c: 'cys' };
  var sceneFold = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation: a protein chain folds with its hydrophobic residues inside, held by hydrogen bonds, a salt bridge and a disulfide bond; two folded chains join into a dimer',
    legend: [['--hyd', 'hydrophobic residue (G A V L I M P F W)'], ['--polr', 'polar residue (S T C Y N Q)'], ['--plus', 'charged + (K R H)'], ['--minus', 'charged − (D E)'], ['--cys', 'cysteine (polar; can make a disulfide bond)'], ['--wat', 'water molecule'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Ofo = {}, g, i;
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'water');
      for (i = 0; i < 46; i++) {
        var wx = 40 + (i * 137) % 920, wy = 40 + (i * 89) % 360;
        if (Math.abs(wx - FX) < 200 && Math.abs(wy - FY) < 185) continue;
        circ(g, wx, wy, 6, 'wat');
      }
      g = grp(svg, o, 'chE'); pline(g, BEADS.map(function (b, k) { return extended(k); }), 'chainw');
      g = grp(svg, o, 'chF'); pline(g, BEADS.map(folded), 'chainw');
      g = grp(svg, o, 'core'); circ(g, FX, FY, 100, 'hlbox'); T(g, FX, FY - 112, 'hydrophobic core: no water', 'sm');
      BEADS.forEach(function (b, k) { var gg = grp(svg, o, 'b' + k); circ(gg, 0, 0, 14, BCLS[b[0]]); T(gg, 0, 5, b[1], b[0] === 'c' ? 'atd' : 'at'); });
      g = grp(svg, o, 'lstart'); T(g, 500, 60, 'a chain with helices, strands and loops, in water: what keeps it in one folded shape?', 'lbl');
      T(g, 500, 390, 'letters = one-letter amino acid codes; colours = the classes of the course (syllabus Figure 2.4)', 'sm');
      g = grp(svg, o, 'lhyd'); box(g, 700, 60, 280, 104, ['hydrophobic effect:', 'hydrophobic side chains pack inside,', 'away from water; polar and charged', 'ones form the surface and touch water'], 'tbox', 'sm');
      g = grp(svg, o, 'surfw');
      BEADS.forEach(function (b) { if (b[0] !== 'p') return; var a = b[2] * Math.PI / 180, r = 1.3 * b[3]; line(g, FX + (r + 14) * Math.cos(a), FY + (r + 14) * Math.sin(a), FX + (r + 34) * Math.cos(a), FY + (r + 34) * Math.sin(a), 'hbl'); circ(g, FX + (r + 40) * Math.cos(a), FY + (r + 40) * Math.sin(a), 6, 'wat'); });
      box(g, 40, 60, 260, 56, ['polar surface residues make', 'hydrogen bonds with water'], 'tbox', 'sm');
      g = grp(svg, o, 'bbInset');
      box(g, 730, 190, 250, 170, ['But the backbone itself is polar:', 'every residue has an N–H and a C=O.', 'To sit in the core, these must be', 'saturated (all used in H-bonds),', 'so their polarity is neutralised.', 'Helices and sheets do exactly that,', 'which is why they are so important', 'for forming the hydrophobic core.'], 'tbox', 'sm');
      g = grp(svg, o, 'hbond');
      var p6 = folded(BEADS[6]), p8 = folded(BEADS[8]), wq = [(p6[0] + p8[0]) / 2 - 10, (p6[1] + p8[1]) / 2];
      short(g, p6, wq, 'hbl'); short(g, p8, wq, 'hbl'); circ(g, wq[0], wq[1], 7, 'wat');
      circ(g, wq[0], wq[1], 40, 'hlbox');
      box(g, 700, 60, 280, 120, ['hydrogen bonds: between buried', 'polar residues, with the backbone,', 'and with water molecules trapped', 'in a pocket (circled)', 'Mirsky and Pauling, 1936'], 'tbox', 'sm');
      g = grp(svg, o, 'salt');
      var pk = folded(BEADS[9]), pd = folded(BEADS[12]);
      short(g, pk, pd, 'sbl'); circ(g, (pk[0] + pd[0]) / 2, (pk[1] + pd[1]) / 2, 36, 'hlbox');
      box(g, 30, 290, 280, 110, ['salt bridge (ion pair): a + residue', '(here lysine, K) next to a − residue', '(aspartate, D): net charge zero,', 'so it can even sit in the core', 'Eyring and Stearn, 1939'], 'tbox', 'sm');
      g = grp(svg, o, 'ss');
      var c1 = folded(BEADS[1]), c2 = folded(BEADS[15]);
      short(g, c1, c2, 'ssl'); T(g, (c1[0] + c2[0]) / 2 - 24, (c1[1] + c2[1]) / 2 + 4, 'S–S', 'lbl', 'end');
      circ(g, (c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2, 34, 'hlbox');
      box(g, 30, 60, 280, 104, ['disulfide bond: –SH + HS– → –S–S–', 'between two cysteines; the only covalent', 'cross-link (a real atom bond);', 'most cysteines are NOT in one'], 'tbox', 'sm');
      g = grp(svg, o, 'four');
      box(g, 690, 250, 290, 140, ['Four interactions hold the fold:', '1 · hydrophobic effect (core inside)', '2 · hydrogen bonds', '3 · salt bridges / ion pairs', '4 · disulfide bonds (the only covalent one)', 'plus: helped by metals, e.g. zinc in a zinc finger'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'subA'); el('ellipse', { cx: 380, cy: 220, rx: 120, ry: 110, 'class': 'subu' }, g); circ(g, 380, 220, 50, 'coreF'); T(g, 380, 225, 'chain 1', 'lbl');
      g = grp(svg, o, 'subB'); el('ellipse', { cx: 618, cy: 220, rx: 120, ry: 110, 'class': 'subu' }, g); circ(g, 618, 220, 50, 'coreF'); T(g, 618, 225, 'chain 2', 'lbl');
      g = grp(svg, o, 'lquat'); rect(g, 478, 150, 42, 140, 'hlbox', 10);
      T(g, 500, 50, 'quaternary structure: two or more independently folded chains (subunits, protomers) join', 'lbl');
      T(g, 500, 370, 'two identical chains = a homodimer (homomeric); different chains = heteromeric', 'sm');
      T(g, 500, 388, 'contact surface: non-polar side chains, hydrogen-bonding residues or disulfide bonds; same forces as before', 'sm');
      return o;
    },
    init: { vis: 'water,chE,lstart', fold: 0, join: 0 },
    layout: function (P) {
      var st = base(Ofo);
      on(st, Ofo, P.vis);
      BEADS.forEach(function (b, k) {
        var id = 'b' + k; if (P.beads === 0) return;
        var p = P.fold ? folded(b) : extended(k);
        st[id] = { x: p[0], y: p[1], o: 1 };
      });
      if (st.subB.o) st.subB.x = P.join ? 0 : 280;
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: a chain in water',
        en: 'We start with one chain of residues that already has its helices, strands and loops. Most proteins live in <b>water</b>, so the interaction with the water around them counts too. Each bead is a residue: orange ones are <b>hydrophobic</b> ("water-fearing": side chain mostly C and H), blue ones <b>polar</b>, and there is one plus charge, one minus charge and two cysteines. Question: what keeps the chain in one folded shape?',
        nl: 'We beginnen met één keten met helices, strengen en lussen, in water. Oranje bolletjes zijn hydrofoob (waterafstotend), blauwe polair; er is één plus- en één minlading en twee cysteïnes. Vraag: wat houdt de keten in één gevouwen vorm?',
        f: [{ vis: 'water,chE,lstart', fold: 0 }] },
      { title: 'The hydrophobic effect: oil inside',
        en: 'The chain folds so that the <b>hydrophobic</b> side chains pack into the <b>core</b>, the inside of the protein, away from the water. The <b>polar</b> and <b>charged</b> residues end up at the <b>surface</b>. This is the <b>hydrophobic effect</b>, the first of the four interactions that stabilise the tertiary structure.',
        nl: 'De keten vouwt zo dat de hydrofobe zijketens in de kern komen, weg van het water. Polaire en geladen residuen komen aan het oppervlak. Dit is het hydrofoob effect, de eerste van vier stabiliserende interacties.',
        f: [{ vis: 'water,chF', fold: 1 }, { vis: 'water,chF,core,lhyd', fold: 1 }] },
      { title: 'The polar surface touches the water',
        en: 'At the surface the polar and charged side chains interact with the polar water molecules and with ions, for example through hydrogen bonds. Inside the core there is no water.',
        nl: 'Aan het oppervlak maken polaire en geladen zijketens contact met de polaire watermoleculen en met ionen, bijvoorbeeld via waterstofbruggen. In de kern is geen water.',
        f: [{ vis: 'water,chF,core,surfw', fold: 1 }] },
      { title: 'A problem: the backbone is polar',
        en: 'The backbone itself is polar: every residue has an N–H and a C=O group. For the backbone of hydrophobic residues to fit inside the core, these groups must be <b>saturated</b>, all used in hydrogen bonds, so their polarity is neutralised. Helices and sheets do exactly that with their regular hydrogen-bond pattern, which is why they are so important for forming the hydrophobic core.',
        nl: 'De ruggengraat zelf is polair (N–H en C=O). Om in de kern te passen moeten die groepen verzadigd zijn: allemaal in waterstofbruggen. Helices en bladen doen precies dat; daarom zijn ze zo belangrijk voor de hydrofobe kern.',
        f: [{ vis: 'water,chF,core,bbInset', fold: 1 }] },
      { title: 'Hydrogen bonds inside the fold',
        en: '<b>Hydrogen bonds</b> stabilise not only helices and sheets but also the tertiary structure, as Mirsky and Pauling saw already in 1936. Polar side chains inside the protein are possible only when their polarity is neutralised too: they hydrogen-bond to other polar residues, to backbone parts, or to <b>water molecules trapped</b> in a pocket.',
        nl: 'Waterstofbruggen stabiliseren ook de tertiaire structuur (Mirsky en Pauling, 1936). Polaire zijketens binnenin kunnen alleen als hun polariteit geneutraliseerd is: bruggen met andere polaire residuen, de ruggengraat of opgesloten watermoleculen.',
        f: [{ vis: 'water,chF,hbond', fold: 1 }] },
      { title: 'A salt bridge: plus next to minus',
        en: 'A charged residue can even sit in the hydrophobic core if it is paired with a residue of the <b>opposite charge</b>, for example a lysine (+) next to an aspartate (−), so the net charge is zero. This is a <b>salt bridge</b> or ion pair, proposed by Eyring and Stearn in 1939.',
        nl: 'Een geladen residu kan zelfs in de kern zitten als het naast een residu met tegengestelde lading ligt (bv. lysine + naast aspartaat −): netto nul. Dat is een zoutbrug of ionpaar (Eyring en Stearn, 1939).',
        f: [{ vis: 'water,chF,salt', fold: 1 }] },
      { title: 'A disulfide bond: the only covalent link',
        en: 'Of the 20 amino acids, only <b>cysteine</b> forms a covalent cross-link. Its side chain ends in a thiol group (–SH). Two cysteines join: –SH plus HS– gives –S–S–, a <b>disulfide bond</b> (disulfide bridge). It is a real atom bond, unlike the other three. Most cysteines in proteins are, however, not part of a disulfide bond.',
        say: 'Of the 20 amino acids, only cysteine forms a covalent cross-link. Its side chain ends in a thiol group, S H. Two cysteines join their thiols into S S, a disulfide bond or disulfide bridge. It is a real atom bond, unlike the other three. Most cysteines in proteins are, however, not part of a disulfide bond.',
        nl: 'Alleen cysteïne vormt een covalente dwarsverbinding. Twee thiolgroepen (–SH) worden –S–S–: een disulfidebrug. Dat is een echte atoombinding, anders dan de andere drie. De meeste cysteïnes zitten echter niet in een disulfidebrug.',
        f: [{ vis: 'water,chF,ss', fold: 1 }] },
      { title: 'The four interactions together',
        en: 'Four interactions stabilise the tertiary structure: (1) the <b>hydrophobic effect</b>, (2) <b>hydrogen bonds</b>, (3) <b>salt bridges</b> or ion pairs, (4) <b>disulfide bonds</b>, the only covalent one. The fold can also be helped by modifications and by metal atoms: a zinc finger, for example, cannot form without zinc bound to cysteines, or to cysteines and histidines.',
        nl: 'Vier interacties: hydrofoob effect, waterstofbruggen, zoutbruggen en disulfidebruggen (de enige covalente). Ook modificaties en metalen helpen: een zinkvinger vormt niet zonder zink gebonden aan cysteïnes (of cysteïnes en histidines).',
        f: [{ vis: 'water,chF,core,hbond,salt,ss,four', fold: 1 }] },
      { title: 'Quaternary structure: chains join',
        en: 'Many proteins are not one chain (a monomer) but two or more independently folded chains, called <b>subunits</b> or protomers. Together they have a <b>quaternary structure</b>. Two identical chains form a <b>homodimer</b> (homomeric); different chains make a heteromeric protein. The same forces hold them together: the contact surface has non-polar side chains, hydrogen-bonding residues or disulfide bonds.',
        nl: 'Veel eiwitten bestaan uit twee of meer onafhankelijk gevouwen ketens (subeenheden of protomeren): quaternaire structuur. Twee identieke ketens = homodimeer (homomeer); verschillende = heteromeer. Dezelfde krachten houden ze samen: apolaire zijketens, waterstofbruggen of disulfidebruggen aan het contactvlak.',
        f: [{ vis: 'subA,subB', beads: 0, join: 0 }, { vis: 'subA,subB,lquat', beads: 0, join: 1 }] }
    ]
  };

  A.scenes.pp = scenePp;
  A.scenes.fold = sceneFold;
})();
