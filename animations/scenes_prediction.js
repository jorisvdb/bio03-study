/* Scenes for prediction.html: #hm = homology modelling in seven steps, #af = how AlphaFold2 works and how to read pLDDT and PAE.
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
  function seqRow(g, x, y, s, cls, w) { for (var i = 0; i < s.length; i++) T(g, x + i * (w || 16), y, s[i], cls || 'seq'); }
  // positions of a folded chain of n residues (a fixed wiggly path), used for template, model and AlphaFold output
  var FOLD = [[0, 0], [34, -22], [70, -30], [104, -12], [120, 22], [100, 52], [66, 60], [34, 76], [20, 110], [46, 136], [84, 130], [116, 112], [150, 120], [176, 96], [180, 60], [168, 26]];
  function fpos(k, ox, oy, s) { return [ox + FOLD[k][0] * (s || 1), oy + FOLD[k][1] * (s || 1)]; }

  /* =================================================================
     Scene 1: homology modelling
     ================================================================= */
  var Ohm = {};
  var STEPS7 = ['1 template +', '2 alignment', '3 backbone', '4 loops', '5 side chains', '6 optimize', '7 validate'];
  var STEPS7b = ['first alignment', 'correction', 'generation', 'modelling', 'modelling', 'the model', 'the model'];
  var TGT = 'MKTLLVAGGSWE';
  var sceneHm = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of homology modelling in seven steps, from the target sequence to a validated 3D model',
    legend: [['--tgt', 'target: your protein (sequence only)'], ['--tpl', 'template: a related protein of known structure'], ['--loop', 'loop'], ['--sc', 'side chain'], ['--hl', 'current step']],
    build: function (svg) {
      var o = Ohm = {}, g, i;
      marker(svg, 'arr_hm');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'pipe');
      STEPS7.forEach(function (s, k) { rect(g, 16 + k * 140, 12, 130, 44, 'pbox', 8); T(g, 81 + k * 140, 30, s, 'sm'); T(g, 81 + k * 140, 46, STEPS7b[k], 'sm'); });
      g = grp(svg, o, 'phl'); rect(g, 12, 8, 138, 52, 'hlbox', 10);
      /* begin */
      g = grp(svg, o, 'tseq'); T(g, 260, 110, 'target sequence', 'lbl'); seqRow(g, 100, 140, TGT + '…', 'seq tg', 26);
      T(g, 260, 200, '3D structure: ?', 'big');
      g = grp(svg, o, 'obs');
      box(g, 520, 90, 450, 150, ['Two observations make it work:', '1 · the sequence determines the structure', '   (in theory the sequence is enough);', '2 · during evolution the 3D structure changes more', '   slowly than the sequence: similar sequences', '   have a similar structure, even distant ones a similar fold.'], 'tbox', 'sm', 'start');
      box(g, 80, 270, 890, 110, ['Homology modelling is the simplest and most commonly used of the three classic approaches', '(homology modelling, fold recognition, ab initio). Useful when experiments fail: too large for NMR, no crystals.', 'target = your protein (sequence known, structure wanted); template = a related protein whose structure is known.', 'Goal: a full 3D model with every atom placed, that passes quality checks.'], 'tbox', 'sm');
      /* step 1: BLAST and the zone plot */
      g = grp(svg, o, 'blast');
      box(g, 40, 80, 400, 130, ['BLAST the target against all sequences', 'of known structure in the PDB', '', 'hit B: 300 aa; a region of 150 aa matches', 'target A (150 aa) with 50 % identical residues'], 'tbox', 'sm');
      T(g, 240, 240, 'a residue exchange matrix (20 × 20) scores how likely', 'sm'); T(g, 240, 256, 'two amino acids are aligned; diagonal = highest', 'sm');
      g = grp(svg, o, 'zone');
      rect(g, 530, 80, 380, 260, 'plotbg', 0);
      path(g, 'M530 90 C 560 250, 640 300, 910 306', 'curve');
      el('path', { d: 'M530 90 C 560 250, 640 300, 910 306 L 910 80 L 530 80 Z', 'class': 'safe' }, g);
      T(g, 760, 150, 'safe homology zone', 'lbl'); T(g, 600, 325, 'twilight zone', 'lbl');
      T(g, 720, 370, 'number of aligned residues →', 'sm'); T(g, 515, 210, '% identical', 'sm', 'end'); T(g, 515, 226, 'residues', 'sm', 'end');
      circ(g, 650, 205, 8, 'dotp'); T(g, 662, 200, '150 aligned, 50 %', 'sm', 'start');
      T(g, 720, 410, 'after syllabus Figure 9.3 (curve flattens around 20–25 %)', 'sm');
      /* step 2: alignment correction */
      g = grp(svg, o, 'aln');
      T(g, 90, 120, 'A', 'lbl', 'end'); seqRow(g, 130, 120, 'LTLTLT', 'seq', 34);
      T(g, 90, 170, 'C', 'lbl', 'end'); seqRow(g, 164, 170, 'TYTYTYTYT', 'seq', 34);
      T(g, 90, 220, 'B', 'lbl', 'end'); seqRow(g, 198, 220, 'YAYAYAY', 'seq', 34);
      [164, 232, 300].forEach(function (x) { line(g, x, 127, x, 152, 'alnl'); });
      [198, 266, 334, 402].forEach(function (x) { line(g, x, 177, x, 202, 'alnl'); });
      box(g, 460, 80, 510, 160, ['A and B are hard to align directly (two equally poor ways).', 'C aligns easily with A (on the T\'s) and with B (on the Y\'s),', 'so through C you know how A and B line up:', 'the power of a multiple sequence alignment (MSA),', 'made with Clustal Omega or MUSCLE.', 'From an MSA comes a profile (PSSM): a score column per position.'], 'tbox', 'sm', 'start');
      box(g, 60, 270, 910, 100, ['Context matters: alanine → glutamic acid scores 0 in the exchange matrix (not good, not bad),', 'but in the hydrophobic core this swap is very unlikely, at the surface it is normal.', 'The template structure is the ideal profile: you know where each residue sits.', 'The highest-scoring alignment is not always right (syllabus: a 7.5 Å gap versus a 1.3 Å hole).'], 'boxhl', 'sm');
      /* step 3: backbone */
      g = grp(svg, o, 'tpl');
      pline(g, FOLD.map(function (p, k) { return fpos(k, 120, 160, 1.2); }), 'tplw');
      FOLD.forEach(function (p, k) { var q = fpos(k, 120, 160, 1.2); circ(g, q[0], q[1], 7, 'tplb'); });
      T(g, 230, 110, 'template structure (from the PDB)', 'lbl');
      g = grp(svg, o, 'copy'); arrow(g, 380, 250, 520, 250, 'arr_hm', 'arrb'); T(g, 450, 235, 'copy x, y, z', 'sm');
      g = grp(svg, o, 'mdl');
      pline(g, FOLD.map(function (p, k) { return fpos(k, 600, 160, 1.2); }), 'tgw');
      FOLD.forEach(function (p, k) { var q = fpos(k, 600, 160, 1.2); circ(g, q[0], q[1], 7, k % 4 === 2 ? 'bbonly' : 'tgb'); });
      T(g, 710, 110, 'model of the target', 'lbl');
      box(g, 560, 350, 400, 60, ['same amino acid: copy the whole residue;', 'different amino acid (grey): copy only the backbone N, Cα, C, O'], 'tbox', 'sm');
      /* step 4: loops */
      g = grp(svg, o, 'gap');
      var a1 = fpos(9, 600, 160, 1.2), a2 = fpos(12, 600, 160, 1.2);
      rect(g, a1[0] - 16, a1[1] - 20, a2[0] - a1[0] + 32, 46, 'hlbox', 10);
      T(g, 710, 420, 'insertion: extra residues in the target → the backbone must be cut and rebuilt here', 'sm');
      g = grp(svg, o, 'decoys');
      [-40, -64, -88, -26].forEach(function (d, k) { path(g, 'M' + a1[0] + ' ' + a1[1] + ' Q ' + ((a1[0] + a2[0]) / 2) + ' ' + (a1[1] + d + 120) + ' ' + a2[0] + ' ' + a2[1], k === 1 ? 'loopbest' : 'loopw'); });
      box(g, 40, 90, 400, 230, ['Insertions and deletions are moved', 'into loops (inside a helix or strand', 'they are almost impossible).', 'Loop shapes are hard to predict:', 'knowledge based: copy a known loop of', 'the right length from the PDB whose ends fit;', 'energy based: score each candidate with', 'an energy function and minimise.', 'Make many candidates (decoys), drop', 'impossible ones, rank, pick the best.', 'Short loops (5–8 residues): reasonable chance.'], 'tbox', 'sm', 'start');
      /* step 5: side chains */
      g = grp(svg, o, 'rot');
      var r0 = fpos(5, 600, 160, 1.2);
      [[-34, -30, 'rotw'], [36, -26, 'rotw'], [4, -44, 'rotbest']].forEach(function (q) { line(g, r0[0], r0[1], r0[0] + q[0], r0[1] + q[1], q[2]); circ(g, r0[0] + q[0], r0[1] + q[1], 6, q[2] === 'rotbest' ? 'scb' : 'scw'); });
      box(g, 40, 90, 420, 280, ['A side chain takes only a few preferred shapes:', 'rotamers (a set of side-chain angles χ).', 'Methods use rotamer libraries from', 'high-resolution X-ray structures.', 'The search is huge: 100 residues with about', '5 rotamers each = 5¹⁰⁰ combinations.', 'The backbone shrinks it: it favours certain', 'rotamers (backbone-dependent library); a residue', 'with only one fitting rotamer is an anchor.', 'Accuracy: very high in the hydrophobic core,', 'much lower at the flexible surface.', 'Below 35 % identity rotamers differ in ~45 % of cases.'], 'tbox', 'sm', 'start');
      /* step 6: optimisation cycle */
      g = grp(svg, o, 'cyc');
      box(g, 120, 120, 220, 60, ['predict the rotamers'], 'tbox', 'sm');
      box(g, 120, 280, 220, 60, ['the backbone shifts'], 'tbox', 'sm');
      path(g, 'M340 150 C 420 160, 420 300, 345 310', 'arrb'); el('path', { d: 'M350 302 L338 312 L352 318 Z', 'class': 'arrh' }, g);
      path(g, 'M120 310 C 40 300, 40 160, 115 150', 'arrb'); el('path', { d: 'M110 142 L122 150 L110 158 Z', 'class': 'arrh' }, g);
      T(g, 230, 240, 'repeat until nothing changes:', 'sm'); T(g, 230, 256, 'convergence', 'lbl');
      box(g, 500, 140, 440, 160, ['A chicken-and-egg problem:', 'correct rotamers need a correct backbone,', 'but the backbone depends on the rotamers.', 'So the work is iterative: a series of rotamer', 'predictions and energy minimisations,', 'like loop modelling but on the whole protein.'], 'tbox', 'sm', 'start');
      /* step 7: validation */
      g = grp(svg, o, 'val');
      rect(g, 60, 100, 500, 40, 'th', 4); T(g, 160, 126, 'identity', 'lbl'); T(g, 400, 126, 'expected accuracy', 'lbl');
      [['> 90 %', 'comparable to a crystal structure', 'okc'], ['50 – 90 %', 'RMS error up to 1.5 Å', 'midc'], ['< 25 %', 'often very large errors (alignment!)', 'badc']].forEach(function (q, k) {
        rect(g, 60, 146 + k * 52, 500, 46, q[2], 4); T(g, 160, 174 + k * 52, q[0], 'lbl'); T(g, 400, 174 + k * 52, q[1], 'sm');
      });
      box(g, 600, 100, 370, 200, ['Every model contains errors; how many', 'depends mainly on the identity between', 'template and target. Errors in the', 'template itself are copied into the model.', 'Check bond lengths, dihedral angles and', 'collisions as for experimental structures:', 'PDBsum with PROCHECK, Ramachandran plot.', 'An error far from the active site matters less.'], 'tbox', 'sm', 'start');
      /* tools */
      g = grp(svg, o, 'tools');
      box(g, 40, 90, 440, 140, ['SWISS-MODEL', 'a fully automated homology modelling server', 'on the Expasy web server', '', 'MODELLER', 'a program, not fully automated: more control,', 'for more advanced work'], 'tbox', 'sm');
      box(g, 520, 90, 440, 140, ['Where are models stored?', 'NOT in the PDB: it has only experimental structures.', 'Homology models: the SWISS-MODEL repository', 'and MODBASE.'], 'boxhl', 'sm');
      box(g, 120, 270, 760, 80, ['No template with a known structure (or BLAST finds none)?', 'Then fold recognition, ab initio folding (page 9.3) or an experiment.'], 'tbox', 'sm');
      return o;
    },
    init: { vis: 'pipe,tseq,obs', k: -1 },
    layout: function (P) {
      var st = base(Ohm);
      on(st, Ohm, P.vis);
      if (P.k >= 0) { st.phl = { x: P.k * 140, y: 0, o: 1 }; }
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: only the target sequence',
        en: 'We have only the amino acid sequence of our protein, the <b>target</b>. Goal: a full 3D model with every atom placed. Homology modelling copies the structure of a related protein whose structure is known, the <b>template</b>. It works because the sequence determines the structure, and because during evolution the 3D structure changes more slowly than the sequence: similar sequences have a similar structure.',
        nl: 'We hebben alleen de sequentie van ons eiwit, het target. Doel: een volledig 3D-model. Homologiemodellering kopieert de structuur van een verwant eiwit met gekende structuur, de template. Het werkt omdat de sequentie de structuur bepaalt en de structuur in de evolutie trager verandert dan de sequentie.',
        f: [{ vis: 'pipe,tseq,obs', k: -1 }] },
      { title: 'Step 1: template recognition and first alignment',
        en: 'Search with <b>BLAST</b>: compare the target with all sequences of known structure in the PDB. A <b>residue exchange matrix</b>, a 20 by 20 table, scores how likely two amino acids are aligned. Is the hit good enough? The syllabus plot of percentage identity against the number of aligned residues has a <b>safe homology zone</b> above the curve and a <b>twilight zone</b> below it. Example: 150 aligned residues with 50 % identity lies safely in the safe zone.',
        nl: 'Zoek met BLAST in de PDB. Een residue exchange matrix (20 bij 20) geeft scores aan paren aminozuren. Boven de curve van % identiteit tegen het aantal gealigneerde residuen ligt de veilige zone, eronder de twilight zone. Voorbeeld: 150 residuen met 50 % identiteit is veilig.',
        f: [{ vis: 'pipe,blast', k: 0 }, { vis: 'pipe,blast,zone', k: 0 }] },
      { title: 'Step 2: alignment correction',
        en: 'At low identity two sequences can be hard to align. Other related sequences help: in the syllabus example, sequence C aligns easily with A and with B, so through C you know how A and B line up. That is the power of a <b>multiple sequence alignment</b> (MSA). Context matters too: alanine to glutamic acid scores zero in the matrix, but in the hydrophobic core such a swap is very unlikely. The known template structure tells you where each residue sits.',
        nl: 'Bij lage identiteit is aligneren moeilijk. Andere verwante sequenties helpen: C aligneert makkelijk met A en met B, dus weet je hoe A en B samenvallen. Dat is de kracht van een MSA. Ook context telt: alanine naar glutaminezuur scoort nul, maar in de kern is dat onwaarschijnlijk.',
        f: [{ vis: 'pipe,aln', k: 1 }] },
      { title: 'Step 3: backbone generation',
        en: 'Once the alignment is fixed, building starts. For most of the model this is easy: copy the coordinates, the x, y and z positions, of the aligned template residues. Where the two aligned residues are different amino acids, only the <b>backbone</b> atoms N, Cα, C and O are copied; the side chain comes in step 5.',
        nl: 'Kopieer de x-, y- en z-coördinaten van de gealigneerde template-residuen. Zijn de aminozuren verschillend, dan alleen de ruggengraat (N, Cα, C, O); de zijketen volgt in stap 5.',
        f: [{ vis: 'pipe,tpl', k: 2 }, { vis: 'pipe,tpl,copy,mdl', k: 2 }] },
      { title: 'Step 4: modelling the loops',
        en: 'Gaps in the alignment change the backbone: a <b>deletion</b> leaves a hole to close, an <b>insertion</b> needs extra residues built in. Inside helices and strands this is almost impossible, so gaps are moved into loops. Loop shapes are hard to predict. <b>Knowledge based</b>: copy a known loop of the right length from the PDB. <b>Energy based</b>: score candidates with an energy function. Many candidate loops are made, impossible ones dropped, the rest ranked.',
        nl: 'Gaten in de alignering veranderen de ruggengraat: een deletie laat een gat, een insertie vraagt extra residuen. Die verschuif je naar de lussen. Kennisgebaseerd: een gekende lus uit de PDB kopiëren. Energiegebaseerd: kandidaten scoren met een energiefunctie. Veel kandidaten, onmogelijke weg, rangschikken.',
        f: [{ vis: 'pipe,mdl,gap', k: 3 }, { vis: 'pipe,mdl,gap,decoys', k: 3 }] },
      { title: 'Step 5: modelling the side chains',
        en: 'A side chain can take only a few preferred shapes, called <b>rotamers</b>. Good methods use <b>rotamer libraries</b> from high-resolution X-ray structures. The search is huge: 100 residues with about 5 rotamers each give 5 to the power 100 combinations. The backbone shrinks the search, because a given backbone favours certain rotamers. Accuracy is very high in the hydrophobic core and much lower at the flexible surface.',
        nl: 'Een zijketen heeft maar enkele voorkeursvormen: rotameren, uit rotameerbibliotheken. De zoekruimte is enorm (5 tot de 100ste), maar de ruggengraat beperkt de keuze. Nauwkeurig in de hydrofobe kern, veel minder aan het oppervlak.',
        f: [{ vis: 'pipe,mdl,rot', k: 4 }] },
      { title: 'Step 6: model optimization',
        en: 'A chicken-and-egg problem: correct rotamers need a correct backbone, but the backbone depends on the rotamers. So the work is <b>iterative</b>: predict the rotamers, compute how the backbone shifts, predict rotamers on the new backbone, and so on, until nothing changes any more: <b>convergence</b>.',
        nl: 'Kip-of-ei: juiste rotameren vragen een juiste ruggengraat, maar die hangt af van de rotameren. Dus iteratief: rotameren voorspellen, ruggengraat aanpassen, opnieuw, tot er niets meer verandert (convergentie).',
        f: [{ vis: 'pipe,cyc', k: 5 }] },
      { title: 'Step 7: model validation',
        en: 'Every homology model contains errors, mainly depending on the sequence <b>identity</b> between template and target. Above 90 % the model is comparable to a crystal structure; between 50 and 90 % the RMS error is up to 1.5 Å; below 25 % there are often very large errors, and the alignment is the main bottleneck. Errors in the template are copied into the model. Check the model like an experimental structure: PROCHECK in PDBsum, the Ramachandran plot.',
        say: 'Every homology model contains errors, mainly depending on the sequence identity between template and target. Above 90 percent the model is comparable to a crystal structure; between 50 and 90 percent the RMS error is up to 1.5 angstrom; below 25 percent there are often very large errors, and the alignment is the main bottleneck. Errors in the template are copied into the model. Check the model like an experimental structure: PROCHECK in PDBsum, the Ramachandran plot.',
        nl: 'Elk model bevat fouten, vooral afhankelijk van de identiteit. Boven 90 %: vergelijkbaar met een kristalstructuur; 50 tot 90 %: fout tot 1,5 Å; onder 25 %: vaak heel grote fouten, de alignering is het knelpunt. Fouten in de template gaan mee. Valideer met PROCHECK (PDBsum) en de Ramachandran-plot.',
        f: [{ vis: 'pipe,val', k: 6 }] },
      { title: 'Tools, and where the models are stored',
        en: '<b>SWISS-MODEL</b> is a fully automated homology modelling server on Expasy; <b>MODELLER</b> is a program that is not fully automated and gives more control. Exam trap: the <b>PDB does not contain calculated models</b>, only experimental structures. Homology models are stored in the <b>SWISS-MODEL repository</b> and <b>MODBASE</b>. If no template is found, you need fold recognition, ab initio folding or an experiment.',
        nl: 'SWISS-MODEL: volledig automatische server (Expasy). MODELLER: programma met meer controle. Examenval: de PDB bevat geen berekende modellen. Homologiemodellen staan in de SWISS-MODEL repository en MODBASE. Geen template? Dan fold recognition, ab initio of een experiment.',
        f: [{ vis: 'pipe,tools', k: -1 }] }
    ]
  };

  /* =================================================================
     Scene 2: AlphaFold2, pLDDT and PAE
     ================================================================= */
  var Oaf = {};
  var AFP = ['inputs', 'Evoformer × 48', 'structure module', 'side chains, relax', '3D structure'];
  var OUT = { ox: 640, oy: 140, s: 1.4 };
  var PL = ['vh', 'vh', 'vh', 'hi', 'hi', 'vh', 'vh', 'hi', 'lo', 'vl', 'vl', 'lo', 'hi', 'vh', 'vh', 'hi'];
  var sceneAf = {
    VW: 1000, VH: 440, NW: 760, aria: 'Animation of AlphaFold2: inputs, Evoformer, structure module, recycling, and how to read the pLDDT and PAE confidence scores',
    legend: [['--msa', 'multiple sequence alignment (MSA)'], ['--pair', 'pair representation'], ['--tpl', 'template'], ['--res', 'residue frame'], ['--hl', 'current part']],
    build: function (svg) {
      var o = Oaf = {}, g, i, j;
      marker(svg, 'arr_af');
      txt(svg, 988, 432, 'wm', 'simplified, not to scale', 'end');
      g = grp(svg, o, 'pipe');
      AFP.forEach(function (s, k) { rect(g, 20 + k * 196, 12, 180, 40, 'pbox', 8); T(g, 110 + k * 196, 37, s, 'sm'); if (k < 4) arrow(g, 202 + k * 196, 32, 214 + k * 196, 32, 'arr_af'); });
      g = grp(svg, o, 'phl'); rect(g, 16, 8, 188, 48, 'hlbox', 10);
      /* begin */
      g = grp(svg, o, 'seq1'); T(g, 500, 110, 'one amino acid sequence: the target', 'lbl'); seqRow(g, 240, 150, 'MKTAYIAKQRQISFVKSHFSRQ', 'seq tg', 24);
      box(g, 120, 200, 760, 170, ['Goal: 3D coordinates for every residue, side chains included, without stereochemical errors.', 'AlphaFold: an AI network of DeepMind (owned by Google since 2014) that predicts the 3D structure', 'from the amino acid sequence. It outperformed all other teams in CASP in 2018 and 2020.', 'The version of CASP14 (2020), AlphaFold2 (AF2), is a completely different model from', 'the first AlphaFold; this animation shows AF2. Its design uses evolutionary, physical', 'and geometric constraints of protein structures.'], 'tbox', 'sm');
      /* input 1: MSA */
      g = grp(svg, o, 'msa');
      var rows = ['MKTAYIAKQRQISFVKSHFSRQ', 'MKSAYIAKQRQLSFVKAHFSRQ', 'MRTAYVAKQRNISFIKSHYSRE', 'MKTGYIAEQRQISFVRSHFTRQ', 'MKTAFIAKERQISYVKSHFSKQ', 'LKTAYIGKQRQVSFVKTHFSRQ'];
      rows.forEach(function (r, k) { seqRow(g, 70, 110 + k * 26, r, k === 0 ? 'seqs tg' : 'seqs', 15); });
      rect(g, 60, 92, 340, 166, 'msabox', 6);
      T(g, 230, 280, 'input 1: multiple sequence alignment (MSA)', 'lbl'); T(g, 230, 298, 'related sequences found in public databases', 'sm'); T(g, 230, 314, 'the KEY input', 'sm');
      /* input 2 and 3 */
      g = grp(svg, o, 'pair');
      for (i = 0; i < 8; i++) for (j = 0; j < 8; j++) rect(g, 470 + i * 20, 100 + j * 20, 18, 18, 'pc' + ((i * 3 + j * 5 + i * j) % 4), 2);
      T(g, 550, 280, 'input 2: pair representation', 'lbl'); T(g, 550, 298, 'numbers for every residue pair (i, j)', 'sm'); T(g, 550, 314, 'built from the input sequence', 'sm');
      g = grp(svg, o, 'tplin');
      pline(g, FOLD.map(function (p, k) { return fpos(k, 760, 110, 0.9); }), 'tplw');
      T(g, 850, 280, 'input 3: templates', 'lbl'); T(g, 850, 298, 'known structures from the PDB;', 'sm'); T(g, 850, 314, 'often not even needed', 'sm');
      /* Evoformer */
      g = grp(svg, o, 'evo');
      rect(g, 120, 100, 300, 120, 'msabox', 10); T(g, 270, 150, 'MSA representation', 'lbl'); T(g, 270, 170, '(rows = sequences)', 'sm');
      rect(g, 580, 100, 300, 120, 'pairbox', 10); T(g, 730, 150, 'pair representation', 'lbl'); T(g, 730, 170, '(how residue i relates to j)', 'sm');
      path(g, 'M425 135 C 480 110, 520 110, 575 135', 'arrb'); el('path', { d: 'M570 128 L578 138 L566 142 Z', 'class': 'arrh' }, g);
      path(g, 'M575 185 C 520 210, 480 210, 425 185', 'arrb'); el('path', { d: 'M430 178 L422 188 L434 192 Z', 'class': 'arrh' }, g);
      T(g, 500, 104, 'update each other', 'sm');
      box(g, 120, 280, 760, 90, ['Evoformer: the core network. Each of its 48 blocks updates the MSA representation and the pair', 'representation, letting each inform the other. Afterwards: an informative picture of how residues', 'relate to each other. (Informatics: 48 rounds of message passing between two data structures.)'], 'tbox', 'sm');
      g = grp(svg, o, 'c1'); T(g, 500, 250, 'block 1', 'big2');
      g = grp(svg, o, 'c2'); T(g, 500, 250, 'block 2', 'big2');
      g = grp(svg, o, 'c48'); T(g, 500, 250, 'block 48', 'big2');
      /* structure module: residue frames fly to their places */
      for (i = 0; i < FOLD.length; i++) { g = grp(svg, o, 'r' + i); poly(g, [[0, -9], [9, 7], [-9, 7]], 'resf'); }
      g = grp(svg, o, 'outw'); pline(g, FOLD.map(function (p, k) { return fpos(k, OUT.ox, OUT.oy, OUT.s); }), 'outl');
      g = grp(svg, o, 'lsm');
      box(g, 40, 100, 420, 200, ['Structure module: uses the Evoformer output', 'to predict, for every residue, a rotation and', 'a translation (a turn and a shift) that place', 'it in 3D space.', 'Each triangle = one residue as a small', 'rigid frame; the module moves them all', 'to their place at once.'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'side');
      FOLD.forEach(function (p, k) { if (k % 2) return; var q = fpos(k, OUT.ox, OUT.oy, OUT.s); line(g, q[0], q[1], q[0] + 14, q[1] - 16, 'scl'); circ(g, q[0] + 14, q[1] - 16, 4, 'scb'); });
      g = grp(svg, o, 'lside');
      box(g, 40, 100, 420, 200, ['Side chains: a small extra network predicts', 'the side-chain angles χ (chi).', '', 'Relaxation: a final energy minimisation fixes', 'remaining stereochemical violations', '(impossible bond lengths, atoms that clash).'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'recyc');
      path(g, 'M890 56 C 900 80, 120 80, 110 56', 'recw'); el('path', { d: 'M104 62 L110 50 L118 62 Z', 'class': 'arrh' }, g);
      T(g, 500, 92, 'recycling: certain outputs are fed back into the network → more accurate', 'lbl');
      box(g, 40, 130, 420, 150, ['What a user can change:', '· the MSA', '· the templates', '· the number of recyclings'], 'tbox', 'sm', 'start');
      /* pLDDT */
      g = grp(svg, o, 'plddt');
      FOLD.forEach(function (p, k) { var q = fpos(k, OUT.ox, OUT.oy, OUT.s); circ(g, q[0], q[1], 12, 'pl-' + PL[k]); });
      box(g, 40, 100, 440, 270, ['pLDDT: a confidence score PER RESIDUE (on its Cα),', 'from 0 to 100, higher is better.', 'It is LOCAL: is this part, e.g. one domain, right?', 'Stored in the B-factor column of the file,', 'so "colour by B-factor" shows it.', '', 'colours of the syllabus figure:', '■ > 90 very high      ■ 70–90 confident', '■ 50–70 low             ■ < 50 very low', '(below 50: best read as disorder, page 9.5)'], 'tbox', 'sm', 'start');
      g = grp(svg, o, 'plkey');
      [['pl-vh', '> 90'], ['pl-hi', '70–90'], ['pl-lo', '50–70'], ['pl-vl', '< 50']].forEach(function (q, k) { rect(g, 60 + k * 100, 390, 22, 22, q[0], 4); T(g, 88 + k * 100, 406, q[1], 'sm', 'start'); });
      /* PAE */
      g = grp(svg, o, 'pae');
      var N = 16;
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        var same = (i < 8) === (j < 8), c = i === j ? 'pa0' : same ? ((i + j) % 5 === 0 ? 'pa1' : 'pa0') : ((i + j) % 3 ? 'pa3' : 'pa2');
        rect(g, 640 + i * 18, 80 + j * 18, 18, 18, c, 0);
      }
      T(g, 784, 390, 'residue x →', 'sm'); T(g, 632, 216, 'aligned', 'sm', 'end'); T(g, 632, 232, 'on y', 'sm', 'end');
      T(g, 712, 72, 'domain 1', 'sm'); T(g, 856, 72, 'domain 2', 'sm');
      box(g, 40, 100, 470, 260, ['PAE = predicted aligned error: ONE NUMBER PER PAIR', 'of residues. The expected position error at residue x', 'if the predicted and the true structure were', 'superimposed on residue y, in ångström.', 'Lower (dark) = confident about how the two', 'residues lie relative to each other.', 'Dark squares on the diagonal: each domain is fine;', 'light off-diagonal blocks: unsure how the two', 'domains are placed relative to each other.', 'Syllabus example: domains 1–375 and 400–722.'], 'tbox', 'sm', 'start');
      /* AF3 and ESMFold */
      g = grp(svg, o, 'af3');
      box(g, 40, 80, 450, 300, ['AlphaFold 3 (2024)', '', 'predicts complexes: proteins, DNA and RNA,', 'small molecules and modified residues together', '(so it can also predict interactions, chapter 8)', 'core: a simpler pairformer, less MSA processing', 'building: a diffusion module that directly predicts', 'raw atom coordinates (start from noise and', 'remove it step by step, like image generators)', 'available through the AlphaFold Server'], 'tbox', 'sm');
      box(g, 510, 80, 450, 300, ['ESMFold (Meta)', '', 'uses the ESM-2 protein language model:', 'a transformer that predicts from ONE sequence,', 'with no MSA', 'nearly as accurate, considerably faster', '', 'AlphaFold relies on an MSA and was NOT built', 'with large language models', 'other networks: RoseTTAFold, OmegaFold, Cfold'], 'tbox', 'sm');
      return o;
    },
    init: { vis: 'pipe,seq1', k: -1, placed: -1 },
    layout: function (P) {
      var st = base(Oaf);
      on(st, Oaf, P.vis);
      if (P.k >= 0) st.phl = { x: P.k * 196, y: 0, o: 1 };
      FOLD.forEach(function (p, k) {
        var id = 'r' + k;
        if (P.placed < 0) return;
        var q = P.placed ? fpos(k, OUT.ox, OUT.oy, OUT.s) : [740 + (k % 4) * 22, 150 + Math.floor(k / 4) * 22];
        st[id] = { x: q[0], y: q[1], o: 1 };
      });
      st._cam = { x: 500 };
      return st;
    },
    steps: [
      { title: 'Begin state: one sequence',
        en: 'We start from one amino acid sequence, the <b>target</b>. Goal: 3D coordinates for every residue, side chains included, without stereochemical errors. <b>AlphaFold</b> is an AI network of DeepMind, owned by Google since 2014; it beat all other teams in the CASP prediction contest of 2018 and 2020. The 2020 version, <b>AlphaFold2</b>, is a completely different model from the first one, and it is the one shown here.',
        nl: 'We vertrekken van één aminozuursequentie. Doel: 3D-coördinaten voor elk residu, met zijketens, zonder stereochemische fouten. AlphaFold (DeepMind, sinds 2014 van Google) won CASP in 2018 en 2020. AlphaFold2 (2020) is een totaal ander model dan de eerste versie.',
        f: [{ vis: 'pipe,seq1', k: -1, placed: -1 }] },
      { title: 'Input 1: the multiple sequence alignment',
        en: 'AlphaFold first looks for sequences that are evolutionarily related to the target, using standard tools and public databases, and aligns them: a <b>multiple sequence alignment</b> (MSA). This is the <b>key input</b>.',
        nl: 'Eerst zoekt AlphaFold evolutionair verwante sequenties en aligneert ze: een meervoudige alignering (MSA). Dat is de belangrijkste invoer.',
        f: [{ vis: 'pipe,msa', k: 0 }] },
      { title: 'Inputs 2 and 3: pairs and templates',
        en: 'The input sequence is also used to build the <b>pair representation</b>: an array of numbers for every pair of residues i and j, describing how the two relate. The third input is <b>template structures</b> from the PDB, although accurate predictions are often produced without any template.',
        nl: 'De inputsequentie levert ook de paarvoorstelling: getallen voor elk paar residuen i en j. De derde invoer zijn templates uit de PDB, al zijn goede voorspellingen vaak zonder template mogelijk.',
        f: [{ vis: 'pipe,msa,pair', k: 0 }, { vis: 'pipe,msa,pair,tplin', k: 0 }] },
      { title: 'The Evoformer, repeated 48 times',
        en: 'The core network is the <b>Evoformer</b>. Each of its <b>48 blocks</b> updates the MSA representation and the pair representation, letting each inform the other. After all 48 blocks there is an informative picture of how the residues relate to each other. For an informatician: 48 rounds of message passing between two data structures.',
        nl: 'Het hart is de Evoformer. Elk van de 48 blokken werkt de MSA-voorstelling en de paarvoorstelling bij, zodat ze elkaar informeren. Voor een informaticus: 48 rondes message passing tussen twee datastructuren.',
        f: [{ vis: 'pipe,evo,c1', k: 1 }, { vis: 'pipe,evo,c2', k: 1 }, { vis: 'pipe,evo,c48', k: 1 }] },
      { title: 'The structure module places every residue',
        en: 'The <b>structure module</b> uses the Evoformer output to predict, for every residue, a <b>rotation and a translation</b>: a turn and a shift that place it in 3D space. Picture every residue as a small rigid triangle; the module moves them all to their place.',
        nl: 'De structuurmodule voorspelt voor elk residu een rotatie en een translatie (draaien en verschuiven) die het in 3D plaatsen. Elk residu is een klein driehoekje dat naar zijn plaats gaat.',
        f: [{ vis: 'pipe,lsm', k: 2, placed: 0 }, { vis: 'pipe,lsm,outw', k: 2, placed: 1 }] },
      { title: 'Side chains, then relaxation',
        en: 'A small extra network predicts the side-chain angles <b>χ</b> (chi). Finally the structure goes through <b>relaxation</b>, an energy minimisation that fixes remaining stereochemical violations such as impossible bond lengths or atoms that clash.',
        say: 'A small extra network predicts the side-chain angles chi. Finally the structure goes through relaxation, an energy minimisation that fixes remaining stereochemical violations such as impossible bond lengths or atoms that clash.',
        nl: 'Een klein extra netwerk voorspelt de zijketenhoeken chi. Tot slot volgt relaxatie: energieminimalisatie die resterende stereochemische fouten wegwerkt.',
        f: [{ vis: 'pipe,outw,side,lside', k: 3, placed: 1 }] },
      { title: 'Recycling, and what you can change',
        en: 'Feeding certain outputs back into the network, <b>recycling</b>, improves the accuracy further. As a user you can experiment with three things: the <b>MSA</b>, the <b>templates</b> and the <b>number of recyclings</b>.',
        nl: 'Recycling: bepaalde uitvoer gaat terug in het netwerk, wat de nauwkeurigheid verbetert. Als gebruiker kun je de MSA, de templates en het aantal recyclings aanpassen.',
        f: [{ vis: 'pipe,outw,side,recyc', k: 4, placed: 1 }] },
      { title: 'pLDDT: confidence per residue',
        en: 'AlphaFold judges its own output with two scores. The <b>pLDDT</b> is a confidence score <b>per residue</b>, on a scale of 0 to 100: higher is better. It is <b>local</b>: is this part, for example one domain, correct? Prediction files store it in the <b>B-factor column</b>, so colouring by B-factor shows it. In the syllabus figure: above 90 very high, 70 to 90 confident, 50 to 70 low, below 50 very low, best read as disorder.',
        nl: 'pLDDT: betrouwbaarheid per residu, 0 tot 100, hoger is beter, lokaal (klopt dit domein?). Staat in de B-factorkolom. Boven 90 zeer hoog, 70–90 betrouwbaar, 50–70 laag, onder 50 zeer laag (wanorde).',
        f: [{ vis: 'pipe,outw,plddt,plkey', k: 4, placed: 1 }] },
      { title: 'PAE: confidence per pair, for the domains',
        en: 'The <b>PAE</b>, predicted aligned error, is a number <b>per pair</b> of residues: the expected position error at residue x if the predicted and the true structure were superimposed on residue y, in ångström. Lower is better. It is shown as a square matrix and is used to judge the <b>relative position of domains</b>: dark blocks on the diagonal mean each domain is fine; light blocks between them mean the domains\' placement is uncertain.',
        say: 'The PAE, predicted aligned error, is a number per pair of residues: the expected position error at residue x if the predicted and the true structure were superimposed on residue y, in angstrom. Lower is better. It is shown as a square matrix and is used to judge the relative position of domains: dark blocks on the diagonal mean each domain is fine; light blocks between them mean the placement of the domains is uncertain.',
        nl: 'PAE (predicted aligned error): een getal per paar residuen, de verwachte fout op x als je op y uitlijnt, in ångström; lager is beter. Een vierkante matrix die toont of de domeinen goed ten opzichte van elkaar liggen. Niet verwarren: pLDDT per residu, PAE per paar.',
        f: [{ vis: 'pipe,pae', k: 4, placed: -1 }] },
      { title: 'AlphaFold 3 and ESMFold',
        en: '<b>AlphaFold 3</b> (2024) predicts the joint structure of <b>complexes</b>: proteins, DNA and RNA, small molecules and modified residues. A simpler <b>pairformer</b> replaces the Evoformer, and a <b>diffusion</b> module directly predicts raw atom coordinates. <b>ESMFold</b> of Meta is different again: a protein <b>language model</b> that predicts from one single sequence, with no MSA, nearly as accurately and much faster.',
        nl: 'AlphaFold 3 (2024) voorspelt complexen (eiwitten, DNA/RNA, kleine moleculen). Een eenvoudigere pairformer vervangt de Evoformer, een diffusiemodule voorspelt rechtstreeks atoomcoördinaten. ESMFold (Meta) is een taalmodel dat uit één sequentie voorspelt, zonder MSA, bijna even nauwkeurig en veel sneller.',
        f: [{ vis: 'af3', k: -1, placed: -1 }] }
    ]
  };

  A.scenes.hm = sceneHm;
  A.scenes.af = sceneAf;
})();
