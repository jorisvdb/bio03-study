// Chapter 3 – story data for the "Verhalen" page.
// Sources: chapter_3/3.01–3.04 study pages (fact-checked against the syllabus; syllabus oddities such as Avery 1946 and 7 Baltimore classes followed).
window.VH = {
  ch: 3,
  title: "DNA and RNA structure",
  big: "What do DNA and RNA look like in 3D, and what can bind to them or be built from them?",
  bigNl: "Hoe zien DNA en RNA eruit in 3D, en wat kan eraan binden of ermee gebouwd worden?",
  intro: "<p>Hoofdstuk 3 is de tweelingbroer van hoofdstuk 2, maar dan voor nucleïnezuren. Eerst de geschiedenis: van een vreemde stof in de celkern (1869) tot de dubbele helix atoom per atoom (1980). Dan de bouwstenen: <b>nucleotide</b> = fosfaat + suiker + base. Dan de geometrie: hoe basenparen op elkaar liggen en welke hoeken in de ruggengraat kunnen draaien; de belangrijkste zijn de <b>sugar pucker</b> en de hoek <b>χ</b>. Die hoeken bepalen of DNA de <b>B-vorm</b>, de <b>A-vorm</b> of de linksdraaiende <b>Z-vorm</b> aanneemt.</p><p>Daarna kijk je wat er met DNA kan gebeuren: medicijnen die erop binden, en vierstrengs <b>quadruplexes</b> aan de chromosoomuiteinden. Het hoofdstuk eindigt met RNA: één stijve helixvorm (<b>A-RNA</b>), de L-vormige <b>tRNA</b>, RNA dat als enzym werkt (<b>ribozymes</b>) en het grootste ribozym van allemaal, het <b>ribosome</b>.</p>",
  resultLabel: "Wat het betekent",
  hangers: [
    // ───────────────────────────── 1 HISTORY ─────────────────────────────
    {
      id: "h1", n: 1, color: "#4a5568",
      q: "History of DNA: from 'nuclein' in 1869 to the double helix seen atom by atom",
      qNl: "Geschiedenis van DNA: van „nucleïne” in 1869 tot de dubbele helix atoom per atoom",
      nl: "Een tijdlijn waarin elke stap één vraag beantwoordt. Leer vooral wie wat ontdekte en in welk jaar.",
      items: [
        {
          id: "early",
          name: "Miescher, Levene and Avery",
          full: "",
          problem: "Hoe ontdekte men DNA, en dat genen uit DNA bestaan?",
          short: "<b>Miescher</b> (1869) zuiverde uit de kernen van witte bloedcellen (uit etter) een stof die anders was dan eiwit: <b>nuclein</b>. <b>Levene</b> (1909): <b>tetranucleotide theory</b>, DNA bestaat uit vier nucleotiden (1919: hoe ze verbonden zijn). <b>Avery</b> (1946 volgens de syllabus): bewijs dat DNA het hoofdbestanddeel van genen is. Ervoor: Darwin 1859, Mendel 1866.",
          vs: "Hier: Miescher 1869, nucleïne, het begin. <b>Avery</b>: 1946 (syllabus), DNA is het hoofdbestanddeel van genen.",
          story: "<p>Het verhaal begint met twee grote ideeën: <b>Darwin</b> (1859) met de evolutietheorie en de monnik <b>Mendel</b> (1866), een van de grondleggers van de genetica. Maar uit welke stof bestaan erfelijke eigenschappen? In 1869 zuiverde de Zwitser <b>Friedrich Miescher</b> een stof uit de celkernen van witte bloedcellen, die hij uit etter haalde. Ze gedroeg zich anders dan eiwit. Hij noemde ze <b>nuclein</b>, naar de kern (nucleus); het woord leeft voort in „deoxyribonucleic acid”.</p><p>In 1909 stelde <b>Phoebus Levene</b> de <b>tetranucleotide theory</b> voor: DNA bestaat uit vier nucleotiden; in 1919 beschreef hij ook hoe ze aan elkaar hangen. En dan het bewijs dat genen echt uit DNA bestaan: <b>Avery</b>. De syllabus geeft 1946 (veel boeken zeggen 1944); volg voor dit vak de syllabus.</p>",
          result: "Van een vreemde stof in de kern tot het bewijs dat genen uit DNA bestaan.",
          confuse: [{ with: "Watson, Crick and the crystal milestones", diff: "deze kaart gaat over wat DNA is; die kaart over welke vorm het heeft." }],
          exam: "Miescher purified nuclein in 1869, Levene proposed the tetranucleotide theory in 1909, and (according to the syllabus) Avery showed in 1946 that DNA is the main component of genes.",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        },
        {
          id: "helixhist",
          name: "Watson, Crick and the crystal milestones",
          full: "",
          problem: "Wanneer en hoe werd de dubbele helix ontdekt en bewezen?",
          short: "<b>Watson en Crick</b> (1953): DNA is een <b>double helix</b>, dankzij de X-ray-foto van <b>Rosalind Franklin</b>. Nobelprijs 1962 met <b>Wilkins</b>. <b>1973</b>: eerste helix op atomaire resolutie, in kristallen van de RNA-stukjes <b>ApU</b> en <b>GpC</b>. <b>1980</b>: kristalstructuur van <b>B-DNA</b> bewijst dat DNA <b>right-handed</b> is. Rond 1979–1980: linksdraaiend <b>Z-DNA</b>.",
          vs: "Hier: 1953 het model (Watson en Crick). <b>1980</b>: de B-DNA-kristalstructuur, bewijs dat het rechtsdraaiend is.",
          story: "<p>In 1953 publiceerden <b>James Watson en Francis Crick</b> dat DNA een <b>double helix</b> is: twee strengen om elkaar heen gedraaid. Hun model was gebaseerd op een röntgenfoto (X-ray diffraction image) van <b>Rosalind Franklin</b>. In 1962 kregen Watson, Crick en <b>Maurice Wilkins</b> de Nobelprijs Fysiologie of Geneeskunde, hetzelfde jaar als Kendrew en Perutz hun prijs voor eiwitten kregen.</p><p>Maar een model is nog geen foto van de atomen. Die kwam in drie stappen. In 1973 zag men de dubbele helix voor het eerst op atomaire resolutie, in kristallen van twee kleine RNA-stukjes, <b>ApU</b> en <b>GpC</b>. In 1980 verscheen de kristalstructuur van <b>B-DNA</b>, en die nam elke twijfel weg: DNA is een rechtsdraaiende dubbele helix. Rond dezelfde tijd vond men ook een ongewone linksdraaiende vorm, <b>Z-DNA</b>.</p>",
          result: "Het model van 1953 werd in 1973 en 1980 bevestigd met kristalstructuren.",
          confuse: [{ with: "B-DNA", diff: "deze kaart gaat over de geschiedenis; de B-DNA-kaart over de kenmerken van die vorm." }],
          exam: "Watson and Crick described the double helix in 1953 from Franklin's X-ray image; the 1980 B-DNA crystal structure removed all doubt that DNA is a right-handed double helix.",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        }
      ]
    },
    // ───────────────────────────── 2 BUILDING BLOCKS ─────────────────────────────
    {
      id: "h2", n: 2, color: "#1f6f8b",
      q: "Building blocks of DNA and RNA: nucleotides, bases, and how the chain is written",
      qNl: "Bouwstenen van DNA en RNA: nucleotiden, basen, en hoe je de keten opschrijft",
      nl: "Elke herhaalde eenheid is fosfaat + suiker + base. Hier leer je de namen, de twee soorten basen en de nummering 3′ en 5′.",
      items: [
        {
          id: "nucleotide",
          name: "Nucleotide vs nucleoside",
          full: "",
          problem: "Uit welke delen bestaat de bouwsteen van DNA en RNA, en hoe heten ze?",
          short: "<b>Nucleoside</b> = suiker + base. <b>Nucleotide</b> = nucleoside + <b>fosfaatgroep</b>. Suiker: <b>deoxyribose</b> in DNA (één O minder, op 2′), <b>ribose</b> in RNA. Basen: A, G, C, T in DNA; in RNA vervangt <b>U</b> de T. Namen: <b>dAMP</b>, dGMP, dCMP, dTMP (DNA) en AMP, GMP, CMP, UMP (RNA).",
          vs: "Hier: nucleotide heeft een fosfaat. <b>Nucleoside</b>: alleen suiker + base, zonder fosfaat.",
          story: "<p>Begin twintigste eeuw zag men dat „nucleïnezuur” uit losse bouwstenen bestaat: <b>nucleotides</b>. Elke bouwsteen heeft drie delen: een fosfaatgroep (een fosforatoom omringd door zuurstofatomen, negatief geladen), een suiker en één base. Laat je het fosfaat weg, dan heet het overblijvende stuk een <b>nucleoside</b> (met een s): adenosine, guanosine, cytidine, thymidine.</p><p>De suiker is <b>ribose</b> in RNA en <b>deoxyribose</b> in DNA; „deoxy” betekent één zuurstof minder, op koolstof 2′. Vandaar de namen deoxyribonucleic acid en ribonucleic acid. De basen zijn ringen met stikstof: A, G, C en T in DNA, en in RNA neemt uracil (U) de plaats van T in. De namen van de nucleotiden eindigen op „monophosphate”; in DNA begint de afkorting met een d: dAMP is deoxyadenosine monophosphate, AMP de RNA-versie.</p>",
          result: "Fosfaat + suiker + base is één nucleotide; zonder fosfaat een nucleoside.",
          confuse: [{ with: "Purines and pyrimidines", diff: "deze kaart gaat over de hele bouwsteen; die kaart over de twee soorten basen." }],
          exam: "A nucleoside is sugar plus base; a nucleotide is a nucleoside plus a phosphate group; DNA has deoxyribose, RNA ribose.",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        },
        {
          id: "purines",
          name: "Purines and pyrimidines",
          full: "R and Y",
          problem: "In welke twee groepen deel je de basen in?",
          short: "De basen zijn vlakke, aromatische, heterocyclische ringen. <b>Purines</b> (code <b>R</b>): twee ringen, groter: <b>A en G</b>. <b>Pyrimidines</b> (code <b>Y</b>): één ring, kleiner: <b>C, T, U</b>. Truc: „Pure As Gold”, „CUT the pie”. Niet verwarren met R als zijketen of arginine.",
          vs: "Hier: purines = A, G, twee ringen, code R. <b>Pyrimidines</b>: C, T, U, één ring, code Y.",
          story: "<p>De vijf basen zijn vlakke ringen met stikstofatomen erin (<b>heterocyclic</b>: een ring met andere atomen dan koolstof). Ze vallen in twee groepen. De <b>purines</b> zijn groot, met twee aan elkaar gesmolten ringen: adenine en guanine. De <b>pyrimidines</b> zijn klein, met één ring: cytosine, thymine (DNA) en uracil (RNA).</p><p>Als je niet weet welke purine of pyrimidine er staat, schrijf je een groepsletter: <b>R</b> voor een purine (puRine) en <b>Y</b> voor een pyrimidine (pYrimidine). Twee ezelsbruggetjes: „Pure As Gold” (purines A en G) en „CUT the pie” (C, U, T zijn pyrimidines). Pas op: deze R is niet de zijketen R van een aminozuur, en ook niet arginine.</p>",
          result: "Grote basen (A, G) paren straks altijd met kleine (C, T, U).",
          confuse: [{ with: "Watson–Crick base pairs", diff: "deze kaart deelt de basen in; die kaart zegt welke met welke paren (purine met pyrimidine)." }],
          exam: "Purines (R) have two rings: adenine and guanine; pyrimidines (Y) have one ring: cytosine, thymine and uracil.",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        },
        {
          id: "chain",
          name: "3′–5′ chain and sequence notation",
          full: "",
          problem: "Hoe zijn nucleotiden aan elkaar gekoppeld en hoe schrijf je een streng op?",
          short: "Suikeratomen heten 1′ tot 5′ (<b>prime</b>). Fosfaatgroepen verbinden de <b>3′</b> van de ene suiker met de <b>5′</b> van de volgende, dus elke streng heeft een <b>5′ end</b> en een <b>3′ end</b>. <b>p</b> = fosfaat: CpG is C, fosfaat, G. Tegengestelde strengen: <b>antiparallel</b>. <b>(CGCGAATTCG)₂</b> = twee identieke, zelfcomplementaire strengen.",
          vs: "Hier: p = fosfaat tussen twee nucleotiden (CpG). <b>(…)₂</b>: twee kopieën van dezelfde streng die met elkaar paren.",
          story: "<p>De koolstofatomen van de suiker krijgen nummers 1′, 2′, 3′, 4′ en 5′ („één accent”); het accentje (<b>prime</b>) zegt dat het om een suikeratoom gaat, niet om een atoom van de base. De nucleotiden vormen een keten via fosfaatgroepen die telkens de <b>3′</b>-koolstof van de ene suiker koppelen aan de <b>5′</b>-koolstof van de volgende. Daardoor heeft elke streng een richting, met een 5′-uiteinde en een 3′-uiteinde.</p><p>Scheikundigen schrijven dat compact op. A, T, G, C en U zijn de letters; Y is een willekeurige pyrimidine, R een purine; <b>p</b> is een fosfaat. „CpG” is dus C, fosfaat, G; daarom heten de RNA-stukjes van 1973 ApU en GpC. Een dubbele helix met twee strengen in tegengestelde richting (<b>antiparallel</b>) kan je schrijven als twee regels met 5′ en 3′, of korter als (CGCGAATTCG)₂: de 2 betekent twee kopieën van dezelfde streng die met elkaar paren.</p>",
          result: "Elke streng heeft een richting (5′ → 3′); in een duplex lopen de strengen tegengesteld.",
          confuse: [{ with: "Phosphodiester backbone and its angles", diff: "deze kaart gaat over de koppeling en de notatie; die kaart over de draaihoeken in de ruggengraat." }],
          exam: "Phosphate groups link the 3′ carbon of one sugar to the 5′ carbon of the next, so each strand has a 5′ and a 3′ end; p denotes a phosphate (CpG).",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        },
        {
          id: "glycosidic",
          name: "β glycosidic bond",
          full: "",
          problem: "Hoe zit de base vast aan de suiker, en aan welke kant?",
          short: "De <b>glycosidic bond</b> verbindt de <b>C1′</b> van de suiker met een stikstof van de base. In de natuur heeft die binding altijd <b>β stereochemistry</b>: de base zit <b>boven het vlak</b> van de suikerring, aan <b>dezelfde kant als de 5′ hydroxyl</b>-groep.",
          vs: "Hier: de binding zelf, altijd β (base aan dezelfde kant als 5′). <b>Anti / syn</b>: hoe de base rond die binding gedraaid staat.",
          story: "<p>De binding tussen suiker en base heet de <b>glycosidic bond</b>. Ze verbindt de koolstof 1′ van de suiker met een stikstofatoom van de base. Zo'n binding kan in principe op twee manieren in de ruimte liggen; die schikking heet de <b>stereochemistry</b>.</p><p>In de natuur is het altijd dezelfde: <b>β</b>. Dat betekent dat de base boven het vlak van de suikerring zit, aan dezelfde kant als de <b>5′ hydroxyl</b>-groep (de –OH op koolstof 5′). Op de volgende pagina zie je dat de base rond die binding nog kan draaien (anti of syn), maar de kant waar ze vastzit ligt vast.</p>",
          result: "De base zit altijd aan de 5′-kant van de suiker.",
          confuse: [{ with: "Glycosidic angle χ: anti and syn", diff: "β zegt aan welke kant de base vastzit; anti/syn zegt hoe ze rond die binding gedraaid staat." }],
          exam: "The glycosidic bond always has β stereochemistry: the base lies above the plane of the sugar ring, on the same side as the 5′ hydroxyl group.",
          page: "../chapter_3/3.01_history_and_chemistry.html"
        }
      ]
    },
    // ───────────────────────────── 3 BASE PAIRS ─────────────────────────────
    {
      id: "h3", n: 3, color: "#b03a2e",
      q: "Base pairs: what holds two strands together and how pairs sit on top of each other",
      qNl: "Basenparen: wat twee strengen samenhoudt en hoe paren op elkaar liggen",
      nl: "Een purine paart met een pyrimidine via waterstofbruggen. Hoe de paren boven elkaar liggen beschrijf je met twaalf getallen.",
      items: [
        {
          id: "wcpairs",
          name: "Chargaff and Watson–Crick base pairs",
          full: "",
          problem: "Welke basen paren met elkaar, en wat houdt de twee strengen samen?",
          short: "<b>Chargaff</b> (1952): evenveel A als T, evenveel C als G. Dus paart een <b>purine</b> met een <b>pyrimidine</b> van de andere streng, via <b>hydrogen bonds</b>: <b>A:T twee</b>, <b>G:C drie</b>. Beide paren zijn bijna even groot (<b>Rich</b>: C1′–C1′ 10.67 Å G-C, 10.48 Å A-U).",
          vs: "Hier: A:T heeft twee waterstofbruggen. <b>G:C</b>: drie waterstofbruggen.",
          story: "<p>In 1952 maten <b>Chargaff</b> en collega's de basen in DNA. Ze vonden een opvallende regel: er is altijd evenveel A als T, en evenveel C als G. Dat bracht Watson en Crick op het idee van paren: een purine op de ene streng en een pyrimidine op de andere worden vastgehouden door specifieke <b>hydrogen bonds</b> en vormen samen een plat <b>base pair</b>. A:T heeft er twee, G:C drie.</p><p>Belangrijk voor de vorm: beide soorten paren zijn bijna even groot, zodat ze in dezelfde helix passen. In de jaren 1970 mat <b>Rich</b> het kleine verschil met kristallen van (GpC)₂ en (ApU)₂: de afstand tussen de twee C1′-atomen is 10.67 Å in G-C en 10.48 Å in A-U (1 Å, ångström, is 10⁻¹⁰ m).</p>",
          result: "Twee strengen, samengehouden door paren van gelijke grootte.",
          confuse: [{ with: "Stacking", diff: "waterstofbruggen houden de twee basen van een paar samen (horizontaal); stacking houdt de paren boven elkaar samen (verticaal)." }],
          exam: "Chargaff found A = T and C = G; a purine pairs with a pyrimidine through hydrogen bonds, two in A:T and three in G:C.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        },
        {
          id: "grooves",
          name: "Major and minor groove",
          full: "",
          problem: "Waarom heeft de DNA-helix twee ongelijke groeven?",
          short: "In een Watson–Crick-paar zitten de twee suikers <b>asymmetrisch</b>: allebei aan <b>dezelfde kant</b> van het basenpaar. Daardoor laten de ruggengraten twee ongelijke inkepingen: de <b>major groove</b> en de <b>minor groove</b>. Let op: welke breed of smal is, hangt af van de vorm (A-DNA: major diep en smal, minor breed en ondiep).",
          vs: "Hier: de groeven ontstaan doordat beide suikers aan één kant zitten. <b>Grootte</b>: verschilt per vorm (A, B, Z).",
          story: "<p>Kijk naar één basenpaar van bovenaf. De twee suikers waaraan de basen vastzitten liggen niet tegenover elkaar, maar allebei aan dezelfde rand van het paar: ze zijn <b>asymmetrically attached</b>. Als je nu de paren opstapelt en ronddraait, lopen de twee ruggengraten niet op gelijke afstand van elkaar.</p><p>Zo ontstaan twee groeven langs de helix, een grote, de <b>major groove</b>, en een kleine, de <b>minor groove</b>. Hoe breed en diep ze zijn, verschilt per vorm. In A-DNA en A-RNA noemt de syllabus de major groove diep en smal en de minor groove breed en ondiep. Medicijnen en eiwitten gebruiken die groeven om aan DNA te binden.</p>",
          result: "Twee ongelijke groeven waar moleculen kunnen binden.",
          confuse: [{ with: "A-DNA", diff: "deze kaart verklaart waarom er twee groeven zijn; de vormkaarten zeggen hoe breed en diep ze in elke vorm zijn." }],
          exam: "Because the two sugars of a Watson–Crick base pair are attached on the same side of the pair, the helix has a major and a minor groove.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        },
        {
          id: "stacking",
          name: "Stacking",
          full: "",
          problem: "Wat houdt de basenparen boven elkaar op hun plaats?",
          short: "Elke base is een stijve, vlakke ring, maar een paar is vrij flexibel. Hoe de paren <b>boven elkaar</b> liggen (de verticale organisatie) hangt vooral af van <b>stacking interactions</b>: aantrekking tussen vlakke basen die op elkaar liggen, als een stapel munten. Lokale effecten bestudeer je op <b>dinucleotide</b>-niveau, buigen van de helix globaal.",
          vs: "Hier: stacking = paren boven elkaar (verticaal). <b>Hydrogen bonds</b>: de twee basen van één paar naast elkaar (horizontaal).",
          story: "<p>Een basenpaar is plat, maar niet stijf: de twee basen kunnen een beetje ten opzichte van elkaar bewegen. Wat bepaalt dan hoe de paren netjes boven elkaar liggen? Vooral de <b>stacking interactions</b>: platte basen die op elkaar liggen trekken elkaar aan, zoals een stapel munten die samenhangt.</p><p>Die stapeling hangt af van welke basen op elkaar liggen. Lokale effecten van de volgorde bestudeer je daarom per twee opeenvolgende paren (het <b>dinucleotide level</b>); effecten over lange afstand, zoals het buigen van de hele helix, op een globaler niveau.</p>",
          result: "Stacking geeft de helix zijn verticale stevigheid.",
          confuse: [{ with: "Chargaff and Watson–Crick base pairs", diff: "waterstofbruggen houden het paar samen; stacking houdt de paren boven elkaar." }],
          exam: "The vertical organisation of base pairs depends mainly on stacking interactions between the flat bases.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        },
        {
          id: "bpparams",
          name: "Base-pair parameters (intra and inter)",
          full: "",
          problem: "Hoe beschrijf je precies hoe basen en basenparen ten opzichte van elkaar liggen?",
          short: "Met verschuivingen en draaiingen langs drie assen X, Y, Z (Z = helixas). <b>Intra</b> = tussen de twee basen van één paar: shear, stretch, stagger / buckle, <b>propeller twist</b>, opening. <b>Inter</b> = tussen twee opeenvolgende paren: shift, slide, <b>rise</b> / tilt, roll, <b>helical twist</b>. Rise = omhoog, twist = rond.",
          vs: "Hier: inter = tussen twee paren (rise, helical twist). <b>Intra</b>: binnen één paar (propeller twist).",
          story: "<p>Om exact te zeggen hoe de basen liggen, gebruikt de syllabus twaalf getallen. Je kijkt langs drie assen: X, Y en Z, waarbij Z langs de helixas loopt, de ladder omhoog. Langs elke as kan iets verschuiven (translation) of draaien (rotation).</p><p>Er zijn twee sets. <b>Intra</b> beschrijft de twee basen binnen één paar: shear, stretch en stagger (verschuivingen), buckle, <b>propeller twist</b> en opening (draaiingen); bij propeller twist draaien de twee basen tegen elkaar in als de bladen van een schroef. <b>Inter</b> beschrijft twee opeenvolgende paren: shift, slide en <b>rise</b>, tilt, roll en <b>helical twist</b>. De twee Z-getallen tussen paren zijn het belangrijkst: rise is hoe ver je omhoog gaat, helical twist hoeveel je rond draait.</p>",
          result: "Twaalf getallen beschrijven de geometrie; rise en helical twist bepalen de helix.",
          confuse: [{ with: "Sugar pucker", diff: "de parameters beschrijven de basen; de pucker beschrijft de vorm van de suikerring in de ruggengraat." }],
          exam: "Intra-base-pair parameters describe the two bases within one pair (e.g. propeller twist); inter-base-pair parameters describe successive pairs, with rise and helical twist along Z.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        }
      ]
    },
    // ───────────────────────────── 4 BACKBONE ─────────────────────────────
    {
      id: "h4", n: 4, color: "#6c3483",
      q: "Backbone conformation: sugar pucker, the glycosidic angle χ and the other angles",
      qNl: "Conformatie van de ruggengraat: suikerplooiing, de glycosidische hoek χ en de andere hoeken",
      nl: "Zoals φ en ψ de vorm van een eiwit bepalen, bepalen een handvol hoeken de vorm van DNA. De belangrijkste: de plooiing van de suiker en de hoek χ.",
      items: [
        {
          id: "pucker",
          name: "Sugar pucker: C2′-endo and C3′-endo",
          full: "",
          problem: "De suikerring is niet plat: welke vormen kan hij aannemen?",
          short: "De suikerring is niet vlak: <b>puckering</b> (vijf hoeken <b>τ0–τ4</b>). <b>Endo</b> = het meest uitstekende atoom ligt aan de kant van de base (en C4′–C5′); <b>exo</b> = de andere kant. Twee families: <b>C2′-endo = S</b> (south; <b>purines</b>, B-DNA) en <b>C3′-endo = N</b> (north; <b>pyrimidines</b>, A-vormen).",
          vs: "Hier: C2′-endo = S, purines, B-DNA. <b>C3′-endo</b>: N, pyrimidines, A-DNA en A-RNA.",
          story: "<p>De suiker is een ring van vijf atomen: vier koolstoffen (C1′ tot C4′) en één zuurstof (O4′). Die ring is niet plat; hij is geplooid, en dat heet <b>puckering</b>. De precieze vorm leg je vast met vijf hoeken binnen de ring, <b>τ0</b> tot <b>τ4</b> (tau). Meestal liggen drie atomen in een vlak en steken twee atomen uit, de ene verder dan de andere.</p><p>Steekt het atoom dat het verst uitsteekt naar de kant van de base (en van de C4′–C5′-binding), dan heet dat <b>endo</b>; aan de andere kant <b>exo</b>. De meeste suikers zitten dicht bij één van twee vormen: <b>C2′-endo</b>, ook <b>S</b> (south) genoemd, of <b>C3′-endo</b>, ook <b>N</b> (north). Volgens de syllabus verkiezen purines C2′-endo en pyrimidines C3′-endo. Dat lijkt een detail, maar de pucker verandert de richting van de groepen op C1′, C3′ en C4′ en kan de hele vorm veranderen: B-DNA is C2′-endo, A-DNA C3′-endo.</p>",
          result: "De plooiing van de suiker bepaalt mee welke DNA-vorm ontstaat.",
          confuse: [{ with: "Glycosidic angle χ: anti and syn", diff: "de pucker is de vorm van de suikerring; χ is de draaiing van de base rond de suiker-basebinding." }],
          exam: "Most sugar puckers are close to C2′-endo (S, preferred by purines, B-DNA) or C3′-endo (N, preferred by pyrimidines, A-forms); endo means the most displaced atom lies on the side of the base.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        },
        {
          id: "chi",
          name: "Glycosidic angle χ: anti and syn",
          full: "",
          problem: "Hoe kan de base rond haar binding met de suiker draaien?",
          short: "<b>χ (chi)</b> is de draaihoek rond de glycosidische binding: <b>C1′–N9</b> (purines) of <b>C1′–N1</b> (pyrimidines). Twee gunstige waarden. <b>Anti</b>: base en haar Watson–Crick-rand weg van de suiker; de normale vorm (B-DNA: <b>high anti</b>). <b>Syn</b>: base naar de suiker gedraaid, vooral naar O5′.",
          vs: "Hier: anti = base weg van de suiker, normaal in B-DNA. <b>Syn</b>: base over de suiker, naar O5′ gedraaid.",
          story: "<p>De glycosidische binding is een enkele binding, dus de base kan erom draaien. Bij een purine is het de binding C1′–N9, bij een pyrimidine C1′–N1 (N9 en N1 zijn genummerde stikstofatomen in de base). De draaihoek heet <b>χ</b> (chi) en wordt, zoals elke torsiehoek, bepaald door vier atomen op een rij.</p><p>Die draaiing is beperkt; twee standen zijn energetisch het gunstigst. In <b>anti</b> staat de base weggedraaid van de suiker, en haar Watson–Crick-rand is vrij om te paren. Dat is de gewone stand in DNA; in B-DNA heet het „<b>high anti</b>”. In <b>syn</b> is de base teruggeklapt over de suiker, vooral naar het O5′-atoom. In sommige kristallen van syn-purines houdt een waterstofbrug tussen O5′ en N3 van de base die stand vast.</p>",
          result: "Anti laat de base vrij om te paren; syn klapt ze terug.",
          confuse: [{ with: "β glycosidic bond", diff: "β zegt aan welke kant de base vastzit (altijd hetzelfde); anti/syn is hoe ze rond die binding draait." }],
          exam: "χ is the torsion angle around the glycosidic bond (C1′–N9 in purines, C1′–N1 in pyrimidines); in anti the base points away from the sugar, in syn towards it.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        },
        {
          id: "backbone",
          name: "Phosphodiester backbone and its angles",
          full: "",
          problem: "Hoeveel hoeken kunnen draaien in een nucleotide, en waarom zie je toch maar weinig vormen?",
          short: "De <b>phosphodiester bond</b> is een sterke covalente binding: het fosfaat hangt via twee esterbindingen aan <b>C3′</b> van de ene en <b>C5′</b> van de volgende suiker. Per nucleotide: <b>6</b> ruggengraathoeken (α–ζ), <b>5</b> ringhoeken (τ0–τ4), <b>1</b> glycosidische hoek (χ). Het <b>conformation wheel</b> toont voorkeurswaarden. Toch weinig vormen, vooral omdat <b>Watson–Crick pairing</b> de ruggengraat beperkt.",
          vs: "Hier: DNA heeft 6 + 5 + 1 hoeken per nucleotide. <b>Protein</b>: 2 hoofdhoeken per residu (φ, ψ) plus zijketenhoeken.",
          story: "<p>De <b>phosphodiester bond</b> is wat de keten samenhoudt: een sterke covalente binding waarbij de fosfaatgroep via twee esterbindingen (P–O–C) vastzit aan de C3′ van de ene suiker en de C5′ van de volgende. Tel je nu alle hoeken die in één nucleotide kunnen draaien, dan kom je aan zes in de ruggengraat (α, β, γ, δ, ε, ζ), vijf binnen de suikerring (τ0–τ4, de pucker) en één rond de glycosidische binding (χ).</p><p>Het <b>conformation wheel</b> is een cirkelvormige grafiek die de voorkeurswaarden van al die hoeken toont: gekleurde zones zijn toegelaten, zwarte streepjes zijn gemeten waarden. In theorie zouden heel veel vormen kunnen. In werkelijkheid zie je maar een paar structuurklassen. De belangrijkste reden: de Watson–Crick-paren laten de ruggengraat weinig vrijheid. Let op: de letter χ betekent in eiwitten een zijketenhoek en in DNA de basehoek.</p>",
          result: "Veel hoeken, maar weinig vormen, omdat de paren de ruggengraat beperken.",
          confuse: [{ with: "Sugar pucker: C2′-endo and C3′-endo", diff: "de pucker zijn de 5 ringhoeken; deze kaart telt alle 12 hoeken samen." }],
          exam: "A nucleotide has 6 backbone torsion angles (α–ζ), 5 sugar-ring angles (τ0–τ4) and 1 glycosidic angle (χ); Watson–Crick pairing restrains them, so only a few structural classes occur.",
          page: "../chapter_3/3.02_base_pairs_and_backbone.html"
        }
      ]
    },
    // ───────────────────────────── 5 DNA FORMS ─────────────────────────────
    {
      id: "h5", n: 5, color: "#1e8449",
      q: "DNA forms: the B-, A- and Z-double helix and how they differ",
      qNl: "DNA-vormen: de B-, A- en Z-dubbele helix en hoe ze verschillen",
      nl: "Dubbelstrengs DNA komt in drie vormen. Examenvraag 6 vraagt de naam van de Watson–Crick-vorm, twee andere vormen en de kenmerken.",
      items: [
        {
          id: "bdna",
          name: "B-DNA",
          full: "The classical Watson–Crick form",
          problem: "Welke vorm beschreven Watson en Crick, en wat zijn de kenmerken?",
          short: "<b>B-DNA</b> = de klassieke vorm van Watson en Crick (1953): <b>right-handed</b> dubbele helix, <b>C2′-endo</b> suikers, <b>high anti</b> glycosidische hoeken (ongeveer <b>−100°</b>), <b>10 bp per turn</b>, antiparallelle ketens met A-T- en G-C-paren, suikers asymmetrisch (→ major en minor groove). Fosfaatafstand op een keten: 7.0 Å.",
          vs: "Hier: B = 10 bp per draai, C2′-endo, high anti. <b>A-DNA</b>: 11 bp per draai, C3′-endo, anti, breder.",
          story: "<p>Dit is de vorm die iedereen kent: de klassieke structuur die Watson en Crick in 1953 beschreven, en die de kristalstructuur van 1980 bevestigde. De syllabus somt de kenmerken op, en dat lijstje is precies het antwoord op examenvraag 6C.</p><p>B-DNA is een <b>right-handed</b> dubbele helix. De suikers hebben een <b>C2′-endo</b> pucker. De glycosidische hoeken zijn <b>high anti</b>, ongeveer −100°. Eén volle draai bevat <b>10 base pairs</b>. De twee ketens lopen antiparallel en zijn verbonden door Watson–Crick-paren A-T en G-C. En omdat de suikers aan één kant van elk paar zitten, zijn er een major en een minor groove. Op één keten liggen opeenvolgende fosfaten 7.0 Å uit elkaar.</p>",
          result: "De standaardvorm van DNA, en het antwoord op examenvraag 6.",
          confuse: [{ with: "A-DNA", diff: "B is C2′-endo, high anti, 10 bp per draai; A is C3′-endo, anti, 11 bp per draai en breder." }],
          exam: "B-DNA is a right-handed double helix with C2′-endo sugar puckers, high anti glycosidic angles (about −100°) and 10 base pairs per turn.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        },
        {
          id: "adna",
          name: "A-DNA",
          full: "",
          problem: "Wat gebeurt er als de suiker van B-DNA van plooiing verandert?",
          short: "Begin bij B-DNA en maak de pucker <b>C3′-endo</b>. Gevolgen: fosfaten dichterbij (<b>5.9 Å</b> i.p.v. 7.0), hoek van high anti naar <b>anti</b>, paren gekanteld, <b>bredere</b> helix met <b>11 bp per turn</b>, hol midden; <b>major groove diep en smal</b>, <b>minor groove breed en ondiep</b>. Rechtsdraaiend.",
          vs: "Hier: A-DNA = C3′-endo, 11 bp per draai, breder. <b>B-DNA</b>: C2′-endo, 10 bp per draai.",
          story: "<p>Neem B-DNA en verander één ding: de suikers krijgen een <b>C3′-endo</b> pucker. Volg dan de gevolgen, als dominostenen. De opeenvolgende fosfaten op een keten komen dichter bij elkaar: 5.9 Å in plaats van 7.0 Å. De glycosidische hoek verschuift van high anti naar gewoon <b>anti</b>. De basenparen draaien en kantelen, terwijl ze in B-DNA vlakker dwars op de as liggen.</p><p>Het resultaat is een <b>bredere</b> rechtsdraaiende helix met <b>11 base pairs</b> per draai. Het midden is een holle cilinder geworden, en de groeven zijn heel anders: de major groove is diep en smal, de minor groove breed en zeer ondiep. Onthoud A en RNA samen: dubbelstrengs RNA neemt bijna dezelfde vorm aan (A-RNA, bak 7).</p>",
          result: "Een bredere, rechtsdraaiende helix met 11 bp per draai.",
          confuse: [{ with: "B-DNA", diff: "A: C3′-endo, 5.9 Å, anti, 11 bp; B: C2′-endo, 7.0 Å, high anti, 10 bp." }, { with: "A-RNA", diff: "A-RNA lijkt sterk op A-DNA, maar buigt maar weinig (tot 15°)." }],
          exam: "A-DNA has C3′-endo puckers, phosphates 5.9 Å apart, anti glycosidic angles and 11 base pairs per turn; its major groove is deep and narrow and its minor groove wide and shallow.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        },
        {
          id: "zdna",
          name: "Z-DNA",
          full: "",
          problem: "Bestaat er ook een linksdraaiende DNA-helix?",
          short: "<b>Z-DNA</b> (1979) is <b>left-handed</b>. Zijn fosfaatruggengraat loopt <b>zigzag</b>; daarvan komt de naam. De <b>major groove</b> heeft een <b>bol</b> (convex) buitenoppervlak, de <b>minor groove</b> is <b>diep</b>. Het vormt in sequenties met afwisselend <b>C en G</b>, met C op de eerste plaats (CGCGCG…).",
          vs: "Hier: Z = linksdraaiend, zigzag, CGCG. <b>A- en B-DNA</b>: allebei rechtsdraaiend.",
          story: "<p>Rond dezelfde tijd als de B-DNA-kristalstructuur ontdekte men in 1979 iets onverwachts: een <b>left-handed</b> dubbele helix. De fosfaatruggengraat loopt niet in een gladde spiraal maar in een zigzag, en daarom heet ze <b>Z-DNA</b>.</p><p>Ook de groeven zijn anders: de major groove bolt naar buiten (een <b>convex</b> oppervlak) en de minor groove is diep. Z-DNA vormt niet zomaar overal. Je vindt het in sequenties waar cytosine en guanine afwisselen, met een C op de eerste plaats: CGCGCG. Slechts een paar voorbeelden zijn gevonden waarin A de plaats van G en T de plaats van C inneemt.</p>",
          result: "Een uitzondering: een linksdraaiende zigzaghelix in CG-rijke stukken.",
          confuse: [{ with: "B-DNA", diff: "B is rechtsdraaiend en glad; Z is linksdraaiend en zigzag." }],
          exam: "Z-DNA is a left-handed double helix with a zigzag phosphate backbone, a convex major groove and a deep minor groove, formed by alternating C and G.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        }
      ]
    },
    // ───────────────────────────── 6 DRUGS + QUADRUPLEX ─────────────────────────────
    {
      id: "h6", n: 6, color: "#a04000",
      q: "DNA with drugs and four strands: three ways a drug binds, and quadruplexes",
      qNl: "DNA met medicijnen en met vier strengen: drie manieren van binden, en quadruplexen",
      nl: "Een klein molecule kan tussen de paren schuiven, in een groeve liggen of een covalente binding met een base maken. En G-rijk DNA kan vier strengen vormen.",
      items: [
        {
          id: "intercal",
          name: "Intercalation",
          full: "",
          problem: "Hoe kan een plat molecule midden in de DNA-helix gaan zitten?",
          short: "Bij <b>intercalation</b> schuift een <b>vlak, aromatisch</b> molecule <b>tussen de basenparen</b> in het midden van het DNA, zonder covalente binding. Voor het eerst gezien in <b>1975</b> in een kristal van UpA met <b>ethidium bromide</b> (de kleurstof voor DNA in gels). Ook het chemotherapiemiddel <b>daunomycin</b> intercaleert.",
          vs: "Hier: intercalatie = tussen de paren, niet covalent. <b>Alkylation</b>: covalente binding met een base (cisplatine).",
          story: "<p>De basenparen in DNA liggen op elkaar als een stapel munten. Een plat molecule met ringen (<b>planar</b>, <b>aromatic</b>) kan zich daartussen schuiven, zoals een kaart in een stapel. Dat heet <b>intercalation</b> (inschuiven). Er is geen covalente binding nodig: het molecule ligt gewoon tussen de paren.</p><p>Men zag het voor het eerst in 1975, in een kristal van het RNA-stukje UpA met <b>ethidium bromide</b>, de kleurstof waarmee je DNA zichtbaar maakt in een gel. Ook <b>daunomycin</b>, een middel tegen bepaalde kankers, werkt zo.</p>",
          result: "Het platte molecule zit tussen twee basenparen en verstoort de stapel.",
          confuse: [{ with: "Groove binding", diff: "intercalatie zit binnenin, tussen de paren; een groefbinder ligt buiten, in een groeve." }],
          exam: "In intercalation a planar aromatic molecule slides between the base pairs, as first seen in 1975 with ethidium bromide; daunomycin also intercalates.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        },
        {
          id: "groove",
          name: "Groove binding",
          full: "",
          problem: "Hoe kan een molecule aan de buitenkant van DNA binden?",
          short: "Een <b>groove binder</b> ligt in een groeve. <b>Minor-groove binders</b> zijn sterk <b>sequentiespecifiek</b>, via hydrofobe interacties en waterstofbruggen. Eerste structuur <b>1985</b>: <b>netropsin</b> in de minor groove van de <b>Dickerson dodecamer</b>. Major-groove binders zijn zeldzamer; een extra complementaire streng in de major groove geeft <b>triple-helical DNA</b>.",
          vs: "Hier: netropsine, in de minor groove. <b>Major groove</b>: zeldzamer; een extra streng geeft een triple helix.",
          story: "<p>Een molecule hoeft niet binnenin te kruipen; het kan ook in een van de twee groeven gaan liggen. Dat heet <b>groove binding</b>. Moleculen die in de <b>minor groove</b> binden zijn sterk <b>sequence-specific</b>: ze kiezen een bepaalde volgorde van basen, via een mix van hydrofobe interacties en waterstofbruggen.</p><p>De eerste structuur ervan, in 1985, was <b>netropsin</b> in de minor groove van de <b>Dickerson dodecamer</b>, een beroemd stukje B-DNA van 12 basenparen. Binders in de <b>major groove</b> zijn zeldzamer. Een voorbeeld: een extra, complementaire DNA-streng die in de major groove kruipt en zo een drievoudige helix maakt (<b>triple-helical DNA</b>).</p>",
          result: "Het molecule bindt buiten in een groeve en herkent vaak een bepaalde volgorde.",
          confuse: [{ with: "Intercalation", diff: "een groefbinder ligt aan de buitenkant; een intercalator schuift tussen de paren." }],
          exam: "Minor-groove binders show strong sequence specificity; the first structure was netropsin in the minor groove of the Dickerson dodecamer (1985).",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        },
        {
          id: "alkyl",
          name: "Alkylation (platinum drugs)",
          full: "",
          problem: "Hoe kan een medicijn DNA zo beschadigen dat een kankercel sterft?",
          short: "Bij <b>alkylation</b> maakt het medicijn <b>directe covalente bindingen</b> met de basen die de genetische informatie dragen. Dat verstoort de structuur; als de schade niet hersteld wordt, sterft de cel. Voorbeeld: de <b>platinum drugs</b>, met als eerste <b>cisplatin</b> (ontdekt midden jaren 1960, in ziekenhuizen in de jaren 1970).",
          vs: "Hier: alkylering = covalente binding met een base. <b>Intercalation</b>: tussenschuiven zonder covalente binding.",
          story: "<p>De derde manier is de hardste. Bij <b>alkylation</b> legt het medicijn een echte, <b>covalent</b> binding met de basen zelf, de letters met de genetische informatie. Daardoor raakt de structuur van het DNA verstoord. Repareert de cel die schade niet, dan sterft ze.</p><p>Dat is precies wat je wil bij kanker. De <b>platinum drugs</b> worden veel gebruikt tegen kanker. De eerste, <b>cisplatin</b> (platinol), werd midden jaren 1960 ontdekt en kwam in de jaren 1970 in de ziekenhuizen.</p>",
          result: "Een covalent vastgemaakt medicijn beschadigt het DNA; zonder herstel sterft de cel.",
          confuse: [{ with: "Intercalation", diff: "alkylering is covalent op een base; intercalatie is niet covalent tussen de paren." }],
          exam: "Alkylating drugs such as cisplatin form covalent bonds with the bases, disturbing the DNA structure and causing cell death unless the damage is repaired.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        },
        {
          id: "quadruplex",
          name: "DNA quadruplex",
          full: "G-quadruplex",
          problem: "Kan DNA ook met vier strengen een helix vormen?",
          short: "<b>Tetrameric</b> (vierstrengs) helices werden eerst gezien in <b>poly(dG)</b>; hun biologisch belang bleek in <b>telomeres</b> (uiteinden van chromosomen). <b>Guanine</b>-rijke stukken kunnen dat omdat twee kanten van elke G tegelijk waterstofbruggen maken: vier G's vormen een plat vierkant. In het midden zit een <b>Na⁺ of K⁺</b> ion.",
          vs: "Hier: quadruplex = vier strengen, G-rijk, ion in het midden. <b>Triple helix</b>: drie strengen, extra streng in de major groove.",
          story: "<p>DNA en RNA kunnen ook helices van vier strengen maken: <b>tetrameric helices</b>. Men zag ze eerst in <b>poly(dG)</b>, een lange keten van alleen deoxyguanosine. Pas later bleek waarom het belangrijk is: deze vorm komt voor in de <b>telomeres</b>, de beschermende uiteinden van chromosomen.</p><p>Waarom net guanine? Elke G kan aan twee kanten tegelijk waterstofbruggen maken. Zo kunnen vier G's elkaar vasthouden in een plat vierkant (een G-quartet). In het midden van dat vlak zit een natrium- (Na⁺) of kalium-ion (K⁺).</p>",
          result: "G-rijke telomeren kunnen vierstrengs structuren vormen rond een metaalion.",
          confuse: [{ with: "Groove binding", diff: "een triple helix ontstaat als een extra streng in de major groove bindt; een quadruplex heeft vier G-rijke strengen." }],
          exam: "Guanine-rich sequences such as telomeres can form quadruplexes because two sides of each guanine form hydrogen bonds; a Na⁺ or K⁺ ion sits in the centre.",
          page: "../chapter_3/3.03_dna_forms_drugs_quadruplexes.html"
        }
      ]
    },
    // ───────────────────────────── 7 RNA ─────────────────────────────
    {
      id: "h7", n: 7, color: "#2e4053",
      q: "RNA structure: the single A-RNA helix, RNA viruses, bulges and the L-shaped tRNA",
      qNl: "RNA-structuur: de ene A-RNA-helix, RNA-virussen, bulges en het L-vormige tRNA",
      nl: "Dubbelstrengs RNA heeft maar één vorm. Enkelstrengs RNA vouwt in ingewikkelde vormen met foutparen en uitstulpingen, zoals tRNA.",
      items: [
        {
          id: "arna",
          name: "A-RNA",
          full: "",
          problem: "Welke vorm neemt dubbelstrengs RNA aan?",
          short: "Dubbelstrengs RNA is vrij <b>stijf</b>: maar <b>één</b> grote vorm (DNA heeft er meerdere: <b>polymorphism</b>). Die lijkt op A-DNA: <b>A-RNA</b>. Kenmerken: <b>11 bp per turn</b>, major groove smal en diep, minor groove breed en ondiep, paren gekanteld naar de as, <b>C3′-endo</b>, buigt maar <b>tot 15°</b>.",
          vs: "Hier: A-RNA buigt maar tot 15° en heeft één vorm. <b>A-DNA</b>: zelfde 11 bp en C3′-endo, maar kan sterk buigen.",
          story: "<p>RNA is meestal enkelstrengs, maar dubbelstrengs RNA (<b>dsRNA</b>) vormt even gemakkelijk als DNA; uracil paart met adenine zoals thymine dat in DNA doet. Het verschil met DNA: dsRNA is vrij stijf. DNA kan verschillende vormen aannemen (A, B, Z), wat <b>polymorphism</b> heet. Voor RNA heeft men maar één grote vorm gezien.</p><p>Die vorm lijkt sterk op A-DNA, en heet daarom <b>A-RNA</b>: een helix met 11 basenparen per draai, een smalle, diepe major groove en een brede, ondiepe minor groove, basenparen die naar de as toe kantelen, en <b>C3′-endo</b> suikers. Anders dan A-DNA kan A-RNA maar een beetje buigen, tot ongeveer 15°.</p>",
          result: "Eén stijve RNA-helix, verwant aan A-DNA.",
          confuse: [{ with: "A-DNA", diff: "beide zijn 11-voudig en C3′-endo, maar A-RNA buigt weinig en is de enige RNA-vorm." }],
          exam: "Duplex RNA has only one major form, A-RNA: an 11-fold helix with C3′-endo puckers, a narrow deep major groove and a wide shallow minor groove, bending only up to about 15°.",
          page: "../chapter_3/3.04_rna_structures.html"
        },
        {
          id: "baltimore",
          name: "dsRNA viruses and the Baltimore classification",
          full: "",
          problem: "In welke virusgroep is dsRNA het erfelijk materiaal?",
          short: "De <b>Baltimore classification</b> deelt virussen in volgens hoe ze hun mRNA maken; deze cursus telt <b>7 klassen</b>. dsRNA-virussen zijn <b>klasse III</b>: <b>reoviruses</b> (rotavirus, bluetongue). Andere: I dsDNA (herpes), II ssDNA, IV (+)ssRNA (polio, SARS-CoV-2), V (−)ssRNA (influenza), VI ssRNA-RT (HIV), VII dsDNA-RT (hepatitis B).",
          vs: "Hier: klasse III = dsRNA, reovirussen (rotavirus). <b>Class VI</b>: ssRNA-RT, retrovirussen zoals HIV.",
          story: "<p>Dubbelstrengs RNA is ook het erfelijk materiaal van een groep virussen. Om virussen te ordenen gebruikt men de <b>Baltimore classification</b>: ze worden gegroepeerd volgens de manier waarop ze hun boodschapper-RNA (mRNA) maken. Deze cursus noemt zeven klassen (in BIO02 waren het er zes).</p><p>De dsRNA-virussen zijn <b>klasse III</b>, met de <b>reoviruses</b> als voorbeeld: rotavirus en het bluetonguevirus. De rest van de lijst: I dsDNA (herpesvirussen; de syllabus noemt waterpokken als poxvirus), II ssDNA (parvovirussen), IV (+)ssRNA (polio, SARS-CoV-2), V (−)ssRNA (griep), VI ssRNA-RT (retrovirussen zoals HIV) en VII dsDNA-RT (hepatitis B). RT betekent dat het virus reverse transcriptase gebruikt.</p>",
          result: "dsRNA-virussen vormen klasse III van Baltimore.",
          confuse: [{ with: "A-RNA", diff: "A-RNA is de vorm van dsRNA; Baltimore is een indeling van virussen." }],
          exam: "Double-stranded RNA viruses form class III of the Baltimore classification, for example reoviruses such as rotavirus.",
          page: "../chapter_3/3.04_rna_structures.html"
        },
        {
          id: "bulge",
          name: "Mismatches and bulges",
          full: "",
          problem: "Welke onregelmatigheden komen voor in een RNA-helix?",
          short: "RNA vormt gemakkelijk twee soorten onregelmatigheden. <b>Mismatches</b>: stabiele basenparen die <b>niet complementair</b> zijn. <b>Bulges</b>: één of meer extra basen op één streng <b>zonder partner</b>, die uit de helix steken. Voorbeelden: een <b>adenosine bulge</b> in het RNA-genoom van <b>HIV-1</b>, een <b>purine bulge</b> in het <b>SRP</b>.",
          vs: "Hier: bulge = extra base zonder partner, steekt uit. <b>Mismatch</b>: wel een paar, maar niet de juiste partners.",
          story: "<p>Een RNA-helix is niet altijd netjes. Twee soorten afwijkingen komen vaak voor. Een <b>mismatch</b> is een stabiel basenpaar van twee basen die eigenlijk niet bij elkaar horen (geen Watson–Crick-partners). Een <b>bulge</b> is een of meer extra basen op één streng die geen partner hebben en uit de helix steken, een uitstulping.</p><p>Men bestudeert ze intensief, omdat ze voorkomen in grote RNA's zoals tRNA, mRNA en ribosomaal RNA. Twee voorbeelden uit de cursus: een adenosine bulge in het RNA-genoom van HIV-1, en een purine bulge in het <b>signal recognition particle</b> (SRP), een complex van eiwit en RNA dat bepaalde eiwitten naar het endoplasmatisch reticulum brengt (bij eukaryoten) of naar het plasmamembraan (bij prokaryoten).</p>",
          result: "Foutparen en uitstulpingen geven RNA zijn ingewikkelde vormen.",
          confuse: [],
          exam: "RNA readily forms mismatches (non-complementary base pairs) and bulges (unpaired bases sticking out), such as the adenosine bulge in HIV-1 RNA and a purine bulge in SRP RNA.",
          page: "../chapter_3/3.04_rna_structures.html"
        },
        {
          id: "trna",
          name: "tRNA",
          full: "Transfer RNA",
          problem: "Hoe ziet het adaptermolecule eruit dat aminozuren naar het ribosoom brengt?",
          short: "Eerste structuur <b>1974</b> (gist). Een <b>L</b>: twee armen haaks, korte <b>A-RNA</b>-helices. <b>Acceptor stem</b> (paars) met de <b>3′ CCA tail</b> (oranje) = bindingsplaats van het <b>aminozuur</b>, gestapeld op de <b>T arm</b> (5 bp). <b>D stem</b> gestapeld op de <b>anticodon arm</b>, met in de lus het <b>anticodon</b> dat op het codon past.",
          vs: "Hier: CCA-staart (acceptor stem) bindt het aminozuur. <b>Anticodon arm</b>: leest het codon van het mRNA.",
          story: "<p>Een tRNA brengt één aminozuur naar het ribosoom en leest met zijn <b>anticodon</b> één codon van het mRNA. In 1974 loste men de kristalstructuur op van het fenylalanine-tRNA van gist. Meer dan twintig jaar was dat, met een paar andere, de enige bekende complexe RNA-structuur.</p><p>De vorm is een <b>L</b>: twee armen haaks op elkaar, gemaakt van korte A-RNA-helices. De ene arm is de <b>acceptor stem</b> (paars in de figuur), met aan het 3′-uiteinde de drie nucleotiden C-C-A, de <b>CCA tail</b> (oranje): daar hangt het aminozuur aan. Die stem ligt gestapeld op de <b>T arm</b>, een helixje van 5 basenparen. De andere arm is de <b>anticodon arm</b>, met de korte <b>D stem</b> erop gestapeld; in de lus aan het uiteinde zit het anticodon, dat op het passende codon van het mRNA past. In de <b>elbow</b>, de knik, houden vooral niet-Watson–Crick-contacten de vorm samen. Dit is examenvraag 5.</p>",
          result: "Een L-vormig adapter: aminozuur aan het ene uiteinde, anticodon aan het andere.",
          confuse: [{ with: "Ribosome: A, P and E sites", diff: "het tRNA is de drager; de A-, P- en E-plaats zijn de plekken in het ribosoom waar het tRNA na elkaar zit." }],
          exam: "tRNA is L-shaped with two arms at right angles; the acceptor stem carries the 3′ CCA tail where the amino acid binds, and the anticodon in the loop of the anticodon arm pairs with the mRNA codon.",
          page: "../chapter_3/3.04_rna_structures.html"
        }
      ]
    },
    // ───────────────────────────── 8 RIBOZYMES + RIBOSOME ─────────────────────────────
    {
      id: "h8", n: 8, color: "#7d3c98",
      q: "Ribozymes and the ribosome: RNA that works as an enzyme",
      qNl: "Ribozymen en het ribosoom: RNA dat als enzym werkt",
      nl: "Sommige RNA's versnellen zelf een reactie. Er zijn vier klassen, en de grootste is het ribosoom.",
      items: [
        {
          id: "ribozyme",
          name: "Ribozymes (four classes)",
          full: "Catalytic RNA",
          problem: "Kan RNA zelf als enzym werken?",
          short: "<b>Ribozymes</b> zijn <b>catalytic RNA</b>: ze knippen zichzelf of ander RNA. Vier klassen: (1) <b>self-splicing introns</b> (splitsen zonder spliceosoom, met twee transesterificaties), (2) <b>self-cleaving RNAs</b> (bv. de <b>hammerhead ribozyme</b>), (3) <b>RNase P</b> (het RNA doet het werk; bacteriën: RNA + 1 eiwit, eukaryoten: RNA + 9–10 eiwitten), (4) <b>ribosomal RNA</b>.",
          vs: "Hier: self-splicing intron verwijdert zichzelf zonder spliceosoom. <b>Self-cleaving RNA</b>: knipt zijn eigen keten (hammerhead).",
          story: "<p>Enzymen zijn meestal eiwitten, maar sommige RNA's kunnen het ook: ze versnellen een reactie en knippen zichzelf of een ander RNA. Zulke <b>catalytic RNA</b>-moleculen heten <b>ribozymes</b>. De cursus onderscheidt vier klassen.</p><p>(1) <b>Self-splicing introns</b>: introns zijn stukken die niet vertaald worden en normaal door het <b>spliceosome</b> uit het pre-mRNA geknipt worden; sommige doen dat zelf, zonder eiwitten, via twee transesterificaties (een fosfaatbinding wordt telkens geruild voor een andere). (2) <b>Self-cleaving RNAs</b> knippen hun eigen keten; de bekendste is de <b>hammerhead ribozyme</b>, genoemd naar zijn vorm. (3) <b>RNase P</b> is uniek onder de RNA-knippende enzymen omdat het RNA het werk doet; in bacteriën bestaat het uit een RNA-keten en één eiwit, in eukaryoten uit een RNA-keten en 9 tot 10 eiwitten. (4) Het <b>ribosomal RNA</b> in het ribosoom.</p>",
          result: "RNA kan informatie dragen én als enzym werken.",
          confuse: [{ with: "Ribosome: subunits and sizes", diff: "het ribosoom is één van de vier ribozymklassen, en de grootste." }],
          exam: "The four classes of ribozymes are self-splicing introns, self-cleaving RNAs (e.g. hammerhead), RNase P and ribosomal RNA.",
          page: "../chapter_3/3.04_rna_structures.html"
        },
        {
          id: "ribosome",
          name: "Ribosome: subunits and sizes",
          full: "",
          problem: "Hoe is de eiwitfabriek van de cel opgebouwd?",
          short: "Het prokaryote ribosoom is <b>70S</b> (≈2500 kDa) = <b>30S</b> kleine subunit (≈20 eiwitten, RNA ≈1500 nt) + <b>50S</b> grote (27 eiwitten, RNA ≈3000 nt + <b>5S</b> RNA). Klein: regelt de <b>tRNA–mRNA</b>-interacties. Groot: regelt de <b>peptide transfer</b>, maakt de peptidebinding. S = <b>Svedberg</b> (zinksnelheid).",
          vs: "Hier: 30S klein, leest tRNA–mRNA. <b>50S</b>: groot, maakt de peptidebinding.",
          story: "<p>Het <b>ribosome</b> maakt de eiwitten in alle cellen. Het bestaat uit twee subunits, elk een complex van eiwitten en ribosomaal RNA (rRNA). De cursus geeft de getallen voor het prokaryote ribosoom: het geheel heet <b>70S</b> en weegt ongeveer 2500 kDa.</p><p>De kleine subunit, <b>30S</b>, heeft ongeveer 20 eiwitten en één RNA van ongeveer 1500 nucleotiden; ze regelt de interacties tussen tRNA en mRNA. De grote subunit, <b>50S</b>, heeft 27 eiwitten, een groot RNA van ongeveer 3000 nucleotiden en het kleine 5S RNA van 122 nucleotiden; ze regelt de peptide transfer en maakt de peptidebinding. Het mRNA zit tussen de twee subunits gevangen. Waarom is 30 + 50 geen 80? Omdat S (<b>Svedberg unit</b>) meet hoe snel een deeltje zinkt in een centrifuge, en dat telt niet gewoon op.</p>",
          result: "Twee subunits: de kleine leest, de grote bouwt.",
          confuse: [{ with: "Ribosome: A, P and E sites", diff: "deze kaart gaat over de subunits; die kaart over de drie plaatsen voor tRNA." }],
          exam: "The prokaryotic 70S ribosome consists of a 30S small subunit that controls tRNA–mRNA interactions and a 50S large subunit that controls peptide transfer.",
          page: "../chapter_3/3.04_rna_structures.html"
        },
        {
          id: "apesites",
          name: "Ribosome: A, P and E sites",
          full: "Aminoacyl, peptidyl, exit",
          problem: "Waar zitten de tRNA's in het ribosoom terwijl de keten groeit?",
          short: "Drie plaatsen voor tRNA. <b>A site</b> (aminoacyl): het binnenkomende <b>aminoacyl-tRNA</b> met het nieuwe aminozuur, complementair aan het volgende codon. <b>P site</b> (peptidyl): het <b>peptidyl-tRNA</b> met de groeiende keten. <b>E site</b> (exit): lege tRNA's verlaten het ribosoom.",
          vs: "Hier: A = nieuw aminozuur komt binnen. <b>P site</b>: draagt de groeiende keten. <b>E</b>: lege tRNA gaat weg.",
          story: "<p>Stel je het ribosoom voor als een werkbank met drie vakjes naast elkaar, waar tRNA's één voor één doorschuiven. In het eerste vakje, de <b>A site</b> (aminoacyl), komt een nieuw tRNA binnen dat een aminozuur draagt (een <b>aminoacyl-tRNA</b>); het past op het volgende codon van het mRNA.</p><p>In het middelste vakje, de <b>P site</b> (peptidyl; de syllabus schrijft „peptidylation”), zit het tRNA dat de groeiende eiwitketen vasthoudt, het <b>peptidyl-tRNA</b>. De keten wordt doorgegeven aan het nieuwe aminozuur. Het lege tRNA schuift dan naar de <b>E site</b> (exit) en verlaat het ribosoom.</p>",
          result: "Binnen (A), keten vasthouden (P), buiten (E).",
          confuse: [{ with: "tRNA", diff: "tRNA is het molecule; A, P en E zijn de plekken waar het na elkaar zit." }],
          exam: "The A site binds the incoming aminoacyl-tRNA, the P site holds the peptidyl-tRNA with the growing chain, and empty tRNAs leave from the E site.",
          page: "../chapter_3/3.04_rna_structures.html"
        }
      ]
    }
  ]
};
