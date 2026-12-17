/* Scenes for interactions.html: #y2h = the yeast two-hybrid test, #dock = docking a ligand onto a receptor (search + scoring).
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
  function blob(g, cx, cy, r, cls, label, lcls) {
    path(g, 'M' + (cx - r) + ' ' + cy + ' q ' + (r * 0.2) + ' ' + (-r) + ' ' + r + ' ' + (-r * 0.9) + ' q ' + (r * 0.9) + ' ' + (r * 0.1) + ' ' + r + ' ' + (r * 0.9) + ' q ' + (-r * 0.1) + ' ' + (r * 0.9) + ' ' + (-r) + ' ' + (r * 0.95) + ' q ' + (-r * 0.9) + ' ' + (-r * 0.05) + ' ' + (-r) + ' ' + (-r * 0.95) + ' z', cls);
    if (label) T(g, cx, cy + 5, label, lcls || 'w');
  }

  /* =================================================================
     Scene 1: yeast two-hybrid
     ================================================================= */
  var Oyh = {};
  var SITE = 300, DY = 330;
  var PREY = { far: [760, 120], near: [372, 214], away: [780, 110] };
  function dbd(g, label) { rect(g, SITE - 40, DY - 44, 80, 40, 'dbd', 8); T(g, SITE, DY - 19, label || 'DBD', 'w'); }
  function ad(g, cx, cy) { el('ellipse', { cx: cx, cy: cy, rx: 40, ry: 22, 'class': 'ad' }, g); T(g, cx, cy + 5, 'AD', 'w'); }
  var sceneY2h = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of the yeast two-hybrid test: a bait fused to the DNA-binding domain and a prey fused to the activation domain switch on a reporter gene only when they bind each other',
    legend: [['--dna', 'DNA'], ['--dbd', 'DNA-binding domain (DBD)'], ['--adc', 'activation domain (AD)'], ['--bait', 'protein X, the bait'], ['--prey', 'protein Y, the prey'], ['--rep', 'reporter gene'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Oyh = {}, g;
      marker(svg, 'arr_yh');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'cell'); el('ellipse', { cx: 500, cy: 230, rx: 470, ry: 195, 'class': 'cellw' }, g); T(g, 130, 90, 'yeast cell', 'lbl');
      g = grp(svg, o, 'dna');
      rect(g, 60, DY, 880, 9, 'dnab', 3); rect(g, 60, DY + 13, 880, 9, 'dnab', 3);
      rect(g, SITE - 44, DY - 3, 88, 28, 'sitebox', 4); T(g, SITE, DY + 48, 'binding site', 'sm');
      rect(g, 420, DY - 6, 300, 34, 'gene', 6); T(g, 570, DY + 16, 'reporter gene', 'w'); T(g, 570, DY + 60, 'a gene whose product is easy to see or measure', 'sm');
      g = grp(svg, o, 'geneOn');
      rect(g, 414, DY - 12, 312, 46, 'glow', 10);
      [[480, DY - 30, 470, DY - 60], [570, DY - 34, 570, DY - 70], [660, DY - 30, 670, DY - 60]].forEach(function (q) { line(g, q[0], q[1], q[2], q[3], 'ray'); });
      T(g, 570, DY - 82, 'gene ON → signal', 'lblhl');
      g = grp(svg, o, 'tfN'); dbd(g); ad(g, SITE, DY - 70);
      T(g, SITE - 120, DY - 70, 'activation domain', 'sm', 'end'); T(g, SITE - 120, DY - 22, 'DNA-binding domain', 'sm', 'end');
      g = grp(svg, o, 'lTF');
      box(g, 560, 70, 400, 140, ['A transcription factor switches a gene on.', 'It has two parts that normally sit together:', 'DNA-binding domain (DBD): sticks to the DNA', 'just in front of the gene;', 'activation domain (AD): actually turns the gene on.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'dbd0'); dbd(g);
      g = grp(svg, o, 'ad0'); ad(g, 760, 130); T(g, 760, 175, 'activation domain alone', 'sm');
      g = grp(svg, o, 'lApart'); T(g, 500, 60, 'apart, the two halves do nothing: the gene stays OFF', 'lbl');
      T(g, 500, 78, 'only when both parts are close together is the gene switched on', 'sm');
      g = grp(svg, o, 'bait'); dbd(g); blob(g, SITE, DY - 84, 34, 'baitp', 'X');
      T(g, SITE - 60, DY - 100, 'bait = X fused to the DBD', 'lbl', 'end'); T(g, SITE - 60, DY - 82, '(Dutch: aas; fused = genetically glued)', 'sm', 'end');
      g = grp(svg, o, 'prey'); blob(g, 0, 0, 32, 'preyp', 'Y'); ad(g, 44, 46);
      g = grp(svg, o, 'lPrey'); T(g, 760, 210, 'prey = Y fused to the AD (Dutch: prooi)', 'lbl');
      g = grp(svg, o, 'lCell'); box(g, 560, 230, 380, 50, ['both are put into one yeast cell; the bait sits', 'on the DNA in front of the reporter gene'], 'tbox', 'sm');
      g = grp(svg, o, 'lBind'); rect(g, 252, 160, 218, 150, 'hlbox', 14); T(g, 361, 145, 'X and Y bind each other', 'lblhl');
      g = grp(svg, o, 'lRecon'); box(g, 600, 120, 340, 70, ['the prey is held next to the bait: together they', 'reconstitute (rebuild) a working transcription factor'], 'boxhl', 'sm');
      g = grp(svg, o, 'z'); blob(g, 0, 0, 32, 'zp', 'Z'); ad(g, 44, 46);
      g = grp(svg, o, 'lNo'); box(g, 520, 200, 420, 60, ['Z does not bind X: the activation domain floats away,', 'the transcription factor is not rebuilt, NO reporter signal'], 'boxhl', 'sm');
      g = grp(svg, o, 'sum');
      box(g, 60, 70, 880, 330, ['Yeast two-hybrid (Y2H), late 1980s: a classic test for BINARY interactions (between exactly two proteins)', '', 'bait X  →  fused to the DNA-binding domain', 'prey Y  →  fused to the transcriptional activation domain', 'X binds Y  →  a functional transcription factor is reconstituted  →  the reporter gene is activated', 'no binding  →  no reporter signal', '', 'Other ways to find partners:', 'mass spectrometry, e.g. after co-immunoprecipitation (pull a protein out with its partners, identify them all):', 'the complete interactome (all interactions of a cell)', 'computational: gene neighbouring, gene fusion, phylogenetic profiling (genomes);', 'similar phylogenetic trees, correlated mutations (sequences); results partly in the STRING database'], 'tbox', 'sm');
      return o;
    },
    init: { vis: 'dna,tfN,geneOn', prey: 'far', z: 'near' },
    layout: function (P) {
      var st = base(Oyh);
      on(st, Oyh, P.vis);
      var p;
      if (st.prey.o) { p = PREY[P.prey]; st.prey.x = p[0]; st.prey.y = p[1]; }
      if (st.z.o) { p = P.z === 'away' ? PREY.away : PREY.near; st.z.x = p[0]; st.z.y = p[1]; if (P.z === 'near') st.z.x += 20; }
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: a transcription factor has two parts',
        en: 'A <b>transcription factor</b> is a protein that switches a gene on. In this test it consists of two parts that normally sit together: a <b>DNA-binding domain</b> (DBD), which sticks to the DNA just in front of the gene, and an <b>activation domain</b> (AD), which actually turns the gene on. Goal of the test: find out whether two proteins, X and Y, bind each other.',
        nl: 'Een transcriptiefactor zet een gen aan. Hier heeft hij twee delen die normaal samen zitten: een DNA-bindend domein (plakt aan het DNA vóór het gen) en een activatiedomein (zet het gen echt aan). Doel: testen of eiwit X en eiwit Y aan elkaar binden.',
        f: [{ vis: 'dna,tfN,geneOn' }, { vis: 'dna,tfN,geneOn,lTF' }] },
      { title: 'Apart, the two halves do nothing',
        en: 'Only when <b>both parts are close together</b> is the gene switched on. A DNA-binding domain alone sits on the DNA but cannot turn the gene on; an activation domain alone cannot find the gene. The yeast two-hybrid test uses exactly this.',
        nl: 'Alleen als beide delen dicht bij elkaar zijn, gaat het gen aan. Een DNA-bindend domein alleen kan het gen niet aanzetten; een activatiedomein alleen vindt het gen niet.',
        f: [{ vis: 'dna,dbd0,ad0,lApart' }] },
      { title: 'Make the bait: X on the DNA-binding domain',
        en: 'Protein X, the <b>bait</b>, is <b>fused</b> (genetically glued) to the DNA-binding domain. The bait therefore sits on the DNA in front of a <b>reporter gene</b>: a gene whose product is easy to see or measure.',
        nl: 'Eiwit X, het aas (bait), wordt genetisch vastgemaakt aan het DNA-bindend domein. Het aas zit dus op het DNA vóór een reportergen, een gen waarvan het product makkelijk te zien is.',
        f: [{ vis: 'dna,bait' }] },
      { title: 'Make the prey: Y on the activation domain',
        en: 'Protein Y, the <b>prey</b>, is fused to the <b>transcriptional activation domain</b>. On its own the prey floats around: it cannot switch the reporter gene on.',
        nl: 'Eiwit Y, de prooi (prey), wordt vastgemaakt aan het activatiedomein. Alleen zweeft de prooi rond en kan het reportergen niet aanzetten.',
        f: [{ vis: 'dna,bait,prey,lPrey', prey: 'far' }] },
      { title: 'Put both into one yeast cell',
        en: 'Both are put into one <b>yeast cell</b>. The bait sits on the DNA in front of the reporter gene; the prey is somewhere in the cell.',
        nl: 'Beide gaan samen in één gistcel. Het aas zit op het DNA vóór het reportergen; de prooi zit ergens in de cel.',
        f: [{ vis: 'cell,dna,bait,prey,lCell', prey: 'far' }] },
      { title: 'If X and Y interact, the halves meet',
        en: 'If X and Y <b>interact</b>, the prey is held next to the bait. The activation domain is now close to the DNA-binding domain: together they <b>reconstitute</b> (rebuild) a functional transcription factor.',
        nl: 'Als X en Y binden, wordt de prooi naast het aas vastgehouden. Het activatiedomein komt dicht bij het DNA-bindend domein: samen vormen ze weer een werkende transcriptiefactor.',
        f: [{ vis: 'cell,dna,bait,prey', prey: 'near' }, { vis: 'cell,dna,bait,prey,lBind,lRecon', prey: 'near' }] },
      { title: 'The reporter gene switches on',
        en: 'The rebuilt transcription factor <b>activates the reporter gene</b>. That signal is the proof that the two proteins interact.',
        nl: 'De herbouwde transcriptiefactor zet het reportergen aan. Dat signaal bewijst dat de twee eiwitten binden.',
        f: [{ vis: 'cell,dna,bait,prey,lBind,geneOn', prey: 'near' }] },
      { title: 'No interaction: no signal',
        en: 'Now test a protein Z that does <b>not</b> bind X. Its activation domain is not held near the DNA and floats away, the transcription factor is not rebuilt, and there is <b>no reporter signal</b>.',
        nl: 'Test nu eiwit Z dat X niet bindt. Het activatiedomein wordt niet vastgehouden en zweeft weg: geen transcriptiefactor, geen signaal.',
        f: [{ vis: 'cell,dna,bait,z', z: 'near' }, { vis: 'cell,dna,bait,z,lNo', z: 'away' }] },
      { title: 'Summary: binary interactions',
        en: 'The yeast two-hybrid system, from the late 1980s, is a classic method to detect <b>binary</b> interactions, between exactly two proteins. To map the complete <b>interactome</b>, all interactions of a cell, mass spectrometry is also used, for example after co-immunoprecipitation. And on the computer, partners are predicted from genomes and sequences; some results are in the STRING database.',
        nl: 'Yeast two-hybrid (eind jaren 1980) toont binaire interacties, tussen precies twee eiwitten. Voor het volledige interactoom gebruikt men ook massaspectrometrie, bv. na co-immunoprecipitatie. Computationeel voorspelt men partners uit genomen en sequenties (deels in STRING).',
        f: [{ vis: 'sum' }] }
    ]
  };

  /* =================================================================
     Scene 2: docking
     ================================================================= */
  var Odk = {};
  var LIG = [[5, -40], [-45, -20], [-45, 20], [5, 40], [45, 30], [45, -30]];
  var POS = { start: [840, 55], p1: [700, 330], p2: [600, 90], best: [517, 220] };
  var sceneDock = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of docking: a search strategy tries many positions of a ligand on a receptor and a scoring function ranks them',
    legend: [['--rec', 'receptor (target), the bigger molecule'], ['--lig', 'ligand'], ['--minus', 'negative charge'], ['--plus', 'positive charge'], ['--hl', 'highlight']],
    build: function (svg) {
      var o = Odk = {}, g;
      marker(svg, 'arr_dk');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'rec');
      poly(g, [[180, 90], [520, 90], [520, 180], [470, 200], [470, 240], [520, 260], [520, 350], [180, 350]], 'recp');
      T(g, 330, 225, 'receptor (target)', 'lblw'); T(g, 330, 245, 'usually the bigger molecule', 'smw');
      g = grp(svg, o, 'ch'); [[488, 186], [462, 220], [488, 254]].forEach(function (q) { circ(g, q[0], q[1], 9, 'minus'); T(g, q[0], q[1] + 4, '−', 'w'); });
      g = grp(svg, o, 'lig'); poly(g, LIG, 'ligp'); [[-28, -10], [-28, 14]].forEach(function (q) { circ(g, q[0], q[1], 8, 'plus'); T(g, q[0], q[1] + 4, '+', 'w'); }); T(g, 18, 5, 'ligand', 'smw');
      g = grp(svg, o, 'ligR'); poly(g, LIG.map(function (p) { return [-p[0], p[1]]; }), 'ligp'); [[28, -10], [28, 14]].forEach(function (q) { circ(g, q[0], q[1], 8, 'plus'); T(g, q[0], q[1] + 4, '+', 'w'); });
      g = grp(svg, o, 'defs');
      box(g, 600, 170, 370, 200, ['ligand (Latin ligare, "to bind"): a molecule of', 'any size that binds another molecule through', 'non-covalent interactions (hydrogen bonds,', 'van der Waals contacts, ionic attraction),', 'not through covalent atom bonds', 'receptor or target: the second molecule', 'complex: the result (may hold several copies)', 'Goal: predict how the two fit together'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'lock');
      rect(g, 440, 160, 100, 120, 'hlbox', 14);
      box(g, 600, 100, 370, 150, ['Lock and key (Emil Fischer, 1894):', 'the substrate must fit exactly into the', 'binding site, like a key in a lock.', 'What drives a specific interaction:', 'complementarity in SHAPE and in', 'ELECTROSTATICS (+ meets −).'], 'boxhl', 'sm', 'start');
      g = grp(svg, o, 'two');
      box(g, 600, 90, 370, 110, ['1 · search strategy', 'try many positions and orientations', 'of the ligand on the receptor'], 'tbox', 'sm');
      box(g, 600, 220, 370, 110, ['2 · scoring function', 'give every try a score for how good', 'the fit is, then rank the tries'], 'tbox', 'sm');
      T(g, 785, 70, 'docking = two components', 'lbl');
      g = grp(svg, o, 's1'); T(g, 760, 390, 'try 1: far from the site → poor score', 'lbl');
      g = grp(svg, o, 's2'); T(g, 760, 390, 'try 2: wrong side and orientation → poor', 'lbl');
      g = grp(svg, o, 's3'); T(g, 760, 390, 'try 3: touches, shape does not fit → medium', 'lbl');
      g = grp(svg, o, 's4'); T(g, 760, 390, 'try 4: shape fits, + meets − → best score', 'lblhl');
      g = grp(svg, o, 'rank');
      box(g, 600, 90, 370, 230, ['ranking of the tries (best first)', '', '1 · try 4: in the pocket, charges match', '2 · try 3: touches the surface', '3 · try 2: wrong orientation', '4 · try 1: far away', '', 'in reality: many more tries, each with', 'a calculated score'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'cplx'); rect(g, 430, 160, 140, 120, 'hlbox', 14);
      box(g, 600, 120, 370, 130, ['the predicted complex:', 'steric (shape) and electrostatic', 'complementarity; held by non-covalent', 'interactions'], 'boxhl', 'sm');
      g = grp(svg, o, 'flex');
      [[0, 0], [0, 10], [12, -8]].forEach(function (d, k) { var gg = el('g', { transform: 'translate(' + (640 + k * 110) + ' 120)' }, g); poly(gg, LIG.map(function (p, i) { return [p[0] * 0.7 + (i === 4 ? d[0] : 0), p[1] * 0.7 + (i === 4 ? d[1] : 0) + (i === 1 ? d[1] : 0)]; }), 'ligp'); });
      T(g, 750, 80, 'flexible docking: several shapes (conformations) allowed', 'sm');
      rect(g, 590, 190, 380, 36, 'th', 4); T(g, 700, 213, 'rigid-body', 'lbl'); T(g, 870, 213, 'flexible', 'lbl');
      [['no change of shape', 'several conformations'], ['fastest', 'greater computing cost'], ['less specific and accurate', ''], ['first screening, e.g. of a', '']].forEach(function (q, k) { T(g, 700, 250 + k * 30, q[0], 'sm'); T(g, 870, 250 + k * 30, q[1], 'sm'); });
      T(g, 700, 356, 'small-molecule database', 'sm');
      g = grp(svg, o, 'alg');
      box(g, 600, 90, 370, 170, ['four types of search algorithms', '', '1 · shape matching', '2 · systematic search algorithms', '3 · conformational ensemble methods', '4 · fragment-based methods'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'prog');
      box(g, 40, 70, 450, 300, ['protein–ligand docking programs (installed)', 'most cited: AutoDock, GOLD, DOCK, FlexX', '', 'AutoDock = AutoGrid + AutoDock:', 'AutoGrid pre-calculates grids (a 3D raster', 'of values describing the target); AutoDock', 'docks the ligand onto them. AutoDock 4 is', 'open-source. AutoDock Vina computes the grid', 'itself. GOLD and FlexX are commercial.'], 'tbox', 'sm', 'start');
      box(g, 510, 70, 450, 300, ['protein–protein docking servers (on the web)', 'upload the structures as separate .pdb files;', 'the server returns candidate complexes', '', 'ClusPro: widely used, high in CAPRI', '(the blind test of docking); used in the workshop', 'PyDockWeb', 'ZDOCK', '', 'AlphaFold 3 can also predict interactions'], 'tbox', 'sm', 'start');
      return o;
    },
    init: { vis: 'rec,lig', pos: 'start' },
    layout: function (P) {
      var st = base(Odk);
      on(st, Odk, P.vis);
      var p = POS[P.pos] || POS.start;
      if (st.lig.o) { st.lig.x = p[0]; st.lig.y = p[1]; }
      if (st.ligR.o) { st.ligR.x = p[0]; st.ligR.y = p[1]; }
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: a receptor and a ligand',
        en: 'We have two molecules. The <b>receptor</b> or <b>target</b> is usually the bigger one. The <b>ligand</b> (from Latin ligare, to bind) is a molecule of any size that binds the receptor through <b>non-covalent</b> interactions: hydrogen bonds, van der Waals contacts, ionic attraction, not through real atom bonds. Goal: predict how they fit together into a <b>complex</b>. This is central to designing drugs.',
        nl: 'Twee moleculen: de receptor of het target (meestal de grootste) en het ligand (Latijn ligare = binden), dat niet-covalent bindt: waterstofbruggen, van-der-Waalscontacten, ionische aantrekking. Doel: voorspellen hoe ze samen een complex vormen. Belangrijk voor geneesmiddelontwerp.',
        f: [{ vis: 'rec,lig,defs', pos: 'start' }] },
      { title: 'Lock and key: shape and charge must fit',
        en: 'Emil <b>Fischer</b>\'s <b>lock-and-key</b> idea (1894): the substrate must fit exactly into the binding site, like a key in a lock. What drives a specific interaction is <b>complementarity</b>, fitting each other, in both <b>shape</b> and <b>electrostatics</b>: the plus charges of one surface meet the minus charges of the other.',
        nl: 'Sleutel-slot (Emil Fischer, 1894): het substraat moet precies in de bindingsplaats passen. Wat een specifieke interactie drijft, is complementariteit in vorm en in elektrostatica: plus ontmoet min.',
        f: [{ vis: 'rec,ch,lig,lock', pos: 'start' }] },
      { title: 'Docking = search + scoring',
        en: 'Docking is a computer tool to explore this complementarity. It has two components: a <b>search strategy</b>, which tries many positions and orientations of the ligand on the receptor, and a <b>scoring function</b>, which gives every try a score for how good the fit is, so the tries can be ranked.',
        nl: 'Docking heeft twee onderdelen: een zoekstrategie die veel posities en oriëntaties van het ligand probeert, en een scorefunctie die elke poging een score geeft, zodat je kunt rangschikken.',
        f: [{ vis: 'rec,ch,lig,two', pos: 'start' }] },
      { title: 'The search: try many positions',
        en: 'The search strategy places the ligand in many positions and orientations. Some tries are far away, some face the wrong way, some touch the receptor but do not fit. Each try is scored. Only four tries are shown here; a real run makes many more.',
        nl: 'De zoekstrategie zet het ligand op veel posities en in veel oriëntaties. Sommige zijn ver weg, sommige verkeerd gedraaid, sommige raken maar passen niet. Elke poging krijgt een score. In het echt zijn het er veel meer.',
        f: [{ vis: 'rec,ch,lig,s1', pos: 'p1' }, { vis: 'rec,ch,ligR,s2', pos: 'p2' }, { vis: 'rec,ch,lig,s3', pos: 'p2' }, { vis: 'rec,ch,lig,s4', pos: 'best' }], d: 900 },
      { title: 'Scoring ranks the tries',
        en: 'The <b>scoring function</b> ranks all tries from best to worst. The best ones fill the pocket and put the plus charges of the ligand against the minus charges of the receptor.',
        nl: 'De scorefunctie rangschikt alle pogingen. De beste vullen de holte en zetten de plusladingen van het ligand tegen de minladingen van de receptor.',
        f: [{ vis: 'rec,ch,lig,rank', pos: 'best' }] },
      { title: 'The predicted complex',
        en: 'The top-ranked pose is the predicted <b>complex</b>: the ligand sits in the binding site with steric (shape) and electrostatic complementarity, held by non-covalent interactions. In structure-based drug design, this picture is used to optimise the ligand so it fits even better.',
        nl: 'De best gerangschikte positie is het voorspelde complex: het ligand past in vorm en lading, vastgehouden door niet-covalente interacties. Bij structuurgebaseerd geneesmiddelontwerp gebruikt men dit om het ligand nog beter te laten passen.',
        f: [{ vis: 'rec,ch,lig,cplx', pos: 'best' }] },
      { title: 'Rigid or flexible docking',
        en: 'In <b>rigid-body docking</b> neither ligand nor receptor can change shape: it is the fastest, but less specific and accurate, so it is used for a first screening, for example of a database of small molecules. <b>Flexible docking</b> allows several conformations of the ligand, the receptor or both, at a greater computing cost.',
        nl: 'Rigide docking: geen vormverandering, het snelst, minder nauwkeurig, voor een eerste screening (bv. een databank van kleine moleculen). Flexibele docking: meerdere conformaties van ligand, receptor of beide, maar duurder.',
        f: [{ vis: 'rec,ch,lig,flex', pos: 'best' }] },
      { title: 'Four types of search algorithms',
        en: 'The syllabus names four types of search algorithms: <b>shape matching</b>, <b>systematic search</b> algorithms, <b>conformational ensemble</b> methods and <b>fragment-based</b> methods.',
        nl: 'Vier soorten zoekalgoritmen: vormherkenning (shape matching), systematisch zoeken, conformationele ensembles en fragmentgebaseerde methodes.',
        f: [{ vis: 'rec,ch,lig,alg', pos: 'best' }] },
      { title: 'Programs and servers',
        en: 'The most cited protein–ligand docking programs are <b>AutoDock</b>, <b>GOLD</b>, <b>DOCK</b> and <b>FlexX</b>. AutoGrid pre-calculates grids describing the target and AutoDock docks the ligand onto them; AutoDock 4 is open-source, and AutoDock Vina calculates the grid itself; GOLD and FlexX are commercial. Docking servers work through a website: <b>ClusPro</b>, used in the workshop and ranked high in CAPRI, <b>PyDockWeb</b> and <b>ZDOCK</b>. AlphaFold 3 can also predict interactions.',
        nl: 'Meest geciteerde programma\'s: AutoDock, GOLD, DOCK, FlexX. AutoGrid rekent roosters, AutoDock dockt erop; AutoDock 4 is open source, Vina berekent het rooster zelf; GOLD en FlexX zijn commercieel. Servers: ClusPro (workshop, hoog in CAPRI), PyDockWeb, ZDOCK. Ook AlphaFold 3 voorspelt interacties.',
        f: [{ vis: 'prog', pos: 'best' }] }
    ]
  };

  A.scenes.y2h = sceneY2h;
  A.scenes.dock = sceneDock;
})();
