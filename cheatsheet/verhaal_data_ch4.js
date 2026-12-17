// Chapter 4 – story data for the "Verhalen" page: tools (crystal, X-ray source, heavy atoms, expression, NMR magnet) apart from the methods.
// Sources: chapter_4/4.01–4.05 study pages (fact-checked against the syllabus; LHC-as-synchrotron followed as the syllabus writes it).
window.VH = {
  ch: 4,
  title: "Structure determination",
  big: "How do we measure where the atoms of a molecule are: with X-rays, NMR or electrons?",
  bigNl: "Hoe meten we waar de atomen van een molecule zitten: met röntgenstralen, NMR of elektronen?",
  intro: "<p>Elke 3D-structuur in deze cursus komt uit een experiment. Er zijn drie methodes. <b>X-ray crystallography</b> schiet röntgenstralen op een kristal; de meeste structuren komen hiervandaan. Het verhaal heeft drie stappen: een goed kristal kweken, de vlekjes meten, en dan het <b>phase problem</b> oplossen en een model van atomen in de kaart passen. <b>NMR</b> meet de kleine magneetjes in atoomkernen, in oplossing, en geeft een bundel mogelijke structuren. <b>Electron microscopy</b> gebruikt een elektronenbundel en is sterk voor grote complexen; met cryo-EM bijna tot op het atoom.</p><p>Bovenaan staan de bouwstenen die steeds terugkomen: het kristal, de röntgenbron, de zware atomen, het eiwit zelf (gemaakt door een expressiesysteem) en de NMR-magneet. Het hoofdstuk eindigt met <b>structural genomics</b>: structuren op industriële schaal, met <b>DLS</b> als snelle controle van een staal. Hoofdstuk 5 bewaart al die structuren in de PDB, hoofdstuk 6 beoordeelt hoe goed ze zijn.</p>",
  resultLabel: "Wat je krijgt",
  mapLabel: "De methodes: elke bak beantwoordt één vraag, met de bouwstenen hierboven",
  usesLabel: "Gebruikt",
  // ───────────────────────────── T TOOLS ─────────────────────────────
  tools: {
    id: "tools", n: "T", color: "#4a5568",
    q: "Building blocks: the crystal, the X-ray source, heavy atoms, the protein and the NMR magnet",
    qNl: "Bouwstenen: het kristal, de röntgenbron, zware atomen, het eiwit en de NMR-magneet",
    nl: "Dit zijn geen methodes op zich, maar de onderdelen die je in de methodes hieronder terugziet. Bij elke methode staat welke ze gebruikt.",
    items: [
      {
        id: "crystal",
        name: "Crystal (protein crystal)",
        full: "",
        problem: "Waarom heeft X-ray een kristal nodig, en wat is een goed kristal?",
        short: "Een <b>crystal</b> is vaste stof waarin moleculen ordelijk geschikt zijn, herhaald in x, y en z; het hele patroon is de <b>crystal lattice</b>. Een goed eiwitkristal is <b>groter dan 0.1 mm</b> (100 µm) in alle richtingen, <b>zuiver</b>, <b>homogeen</b> en <b>regelmatig</b>. Vaak de moeilijkste stap.",
        vs: "Hier: X-ray heeft een kristal nodig. <b>NMR</b>: werkt met het eiwit in oplossing, zonder kristal.",
        story: "<p>Eén eiwitmolecule is te klein om met röntgenstralen te zien. Maar als je miljoenen kopieën netjes in rijen pakt, gedraagt het geheel zich als een raster dat de stralen afbuigt in een patroon dat je kan meten. Zo'n ordelijk gestapelde vaste stof heet een <b>crystal</b>; het patroon dat zich in de drie richtingen herhaalt is de <b>crystal lattice</b>. Keukenzout is een eenvoudig voorbeeld: een kubuspatroon van natrium- en chloride-ionen.</p><p>Voor <b>single-crystal X-ray diffraction</b> moet het kristal groot genoeg zijn (meer dan 0.1 mm in alle richtingen), zuiver en homogeen (elk molecule hetzelfde) en regelmatig. Dat kristal krijgen is de eerste stap en vaak de moeilijkste. Hoe je het kweekt, staat in bak 2.</p>",
        result: "Een ordelijk raster van miljoenen identieke moleculen dat röntgenstralen afbuigt.",
        confuse: [{ with: "Unit cell, space group and Bravais lattices", diff: "het kristal is het hele ding; de unit cell is het kleinste herhaalde doosje waaruit het rooster bestaat." }],
        exam: "For single-crystal X-ray diffraction the crystal must be larger than 0.1 mm in all dimensions, pure, homogeneous and regular in structure.",
        page: "../chapter_4/4.01_xray_crystallization.html"
      },
      {
        id: "xsource",
        name: "X-ray source: in-house and synchrotron",
        full: "",
        problem: "Waar komen de röntgenstralen vandaan?",
        short: "<b>X-rays</b> zijn elektromagnetische straling met een veel <b>kortere golflengte</b> dan licht (Röntgen, 1895). Bron: een <b>in-house diffractometer</b> (in het labo, om kristallen te testen) of, beter en meest gebruikt, een <b>synchrotron</b>: een deeltjesversneller in ringvorm met <b>beamlines</b>, dag en nacht. Elektronen in een bocht geven <b>synchrotron radiation</b>. Europa: Grenoble, Hamburg, Trieste.",
        vs: "Hier: synchrotron = beste bron, nationale ring. <b>In-house diffractometer</b>: eigen labotoestel, vooral om kristallen te testen.",
        story: "<p>Röntgenstralen ontdekte <b>Wilhelm Röntgen</b> in 1895 (eerste Nobelprijs Fysica, 1901). Ze zijn elektromagnetische straling zoals licht, maar met een veel kortere golflengte (λ, lambda), kort genoeg om de kleine afstanden in een kristal te zien.</p><p>Sommige labo's hebben een eigen toestel, een <b>in-house X-ray diffractometer</b> (zoals UGent), om de kwaliteit van kristallen te testen en soms een structuur op te lossen. De beste en meest gebruikte bron is een <b>synchrotron</b>: een ringvormige deeltjesversneller, meestal een nationale installatie met verschillende <b>beamlines</b> (meetstations rond de ring) die zeven dagen op zeven meten. Grote magneten dwingen elektronen in een bocht, en daarbij geven ze <b>synchrotron radiation</b> af: de röntgenbundels. De syllabus noemt de LHC van CERN (27 km, 2008) de grootste synchrotron ter wereld; volg dat voor het examen.</p>",
        result: "Een intense, monochromatische röntgenbundel voor het kristal.",
        confuse: [{ with: "Electron microscopy: why electrons", diff: "X-ray gebruikt röntgenstralen uit een synchrotron; EM gebruikt een elektronenbundel uit een electron gun." }],
        exam: "The best and most used X-ray source is a synchrotron, a ring-shaped particle accelerator whose bending magnets make electrons emit synchrotron radiation to the beamlines.",
        page: "../chapter_4/4.02_diffraction_and_model.html"
      },
      {
        id: "heavy",
        name: "Heavy atoms and selenomethionine",
        full: "",
        problem: "Welke extra atomen helpen om de ontbrekende fasen terug te vinden?",
        short: "<b>Heavy atoms</b> zoals goud (Au), kwik (Hg), lood (Pb) en platina (Pt) breng je in het kristal door <b>soaking</b> of <b>co-crystallisation</b> (voor MIR). Of je bouwt <b>selenium</b> in het eiwit: <b>selenomethionine</b> (methionine met Se in plaats van S) geeft een <b>anomalous</b> signaal (voor SAD/MAD). Zo vind je de fasen terug.",
        vs: "Hier: zware atomen erin geweekt (MIR) of Se ingebouwd (SAD/MAD). <b>Molecular replacement</b>: geen zware atomen, een gekende structuur.",
        story: "<p>Het grote probleem van X-ray is dat je de fase van elke golf kwijt bent (bak 4). Een slimme oplossing: voeg atomen toe die de röntgenstralen veel sterker verstrooien dan de lichte atomen van een eiwit (C, N, O). Dat zijn <b>heavy atoms</b>: goud, kwik, lood, platina. Je weekt het kristal in een oplossing ervan (<b>soaking</b>) of je laat eiwit en zwaar atoom samen kristalliseren (<b>co-crystallisation</b>). Dat gebruikt MIR.</p><p>De tweede manier bouwt het zware atoom in het eiwit zelf. Je laat de cellen het eiwit maken met <b>selenomethionine</b> in plaats van methionine: het zwavelatoom is vervangen door selenium. Selenium buigt röntgenstralen op een ongewone (<b>anomalous</b>) manier af, en dat signaal gebruikt SAD/MAD.</p>",
        result: "Een herkenbaar extra signaal waarmee je de fasen kan berekenen.",
        confuse: [{ with: "MIR (multiple isomorphous replacement)", diff: "deze kaart is het materiaal; MIR en SAD/MAD zijn de methodes die het gebruiken." }],
        exam: "Heavy atoms such as Au, Hg, Pb or Pt are soaked into or co-crystallised with the crystal for MIR; selenomethionine builds selenium into the protein for SAD/MAD.",
        page: "../chapter_4/4.02_diffraction_and_model.html"
      },
      {
        id: "expression",
        name: "Expression system and labeling",
        full: "",
        problem: "Hoe krijg je genoeg zuiver eiwit voor X-ray of NMR?",
        short: "Een <b>expression system</b> is een cel die het eiwit uit het gen maakt. <b>E. coli</b> is het populairst. Tijdens het maken kan je <b>labelen</b>: zware atomen (selenomethionine) voor X-ray, stabiele isotopen (<b>¹³C, ¹⁵N</b>) voor NMR. Eukaryote systemen (gist, insecten-, menselijke cellen) maken <b>PTMs</b>, maar zijn <b>duur en traag</b>.",
        vs: "Hier: E. coli = goedkoop en populair, maar geen PTMs. <b>Eukaryotic systems</b>: wel PTMs, maar duur en traag.",
        story: "<p>Zowel X-ray als NMR hebben veel zuiver eiwit nodig. Dat haal je niet uit een weefsel: je geeft het gen aan een cel die het eiwit voor je maakt, een <b>expression system</b>. De bacterie <b>E. coli</b> is daarvoor het populairst. Een extra voordeel: terwijl de cel het eiwit maakt, kan je het <b>metabolically labelen</b>. Voor X-ray bouw je aminozuren met zware atomen in (selenomethionine), voor NMR stabiele isotopen zoals ¹³C en ¹⁵N.</p><p>Soms lukt het niet in bacteriën: het eiwit vouwt verkeerd of klontert. Dat gebeurt vaak bij eukaryote eiwitten met meerdere domeinen, eiwitten die een cofactor of partner nodig hebben om te vouwen, en eiwitten met veel posttranslationele modificaties. Dan gebruik je eukaryote systemen (gist, insectencellen, menselijke cellijnen); die kunnen PTMs maken, maar zijn duur en tijdrovend. Een Belgisch voorbeeld: met <b>GlycoSwitch</b> paste het Callewaert-labo (VIB, Gent) de gist Pichia pastoris aan (OCH1 gemuteerd) zodat ze mensachtige suikerketens maakt.</p>",
        result: "Veel zuiver, eventueel gelabeld eiwit om te kristalliseren of te meten.",
        confuse: [{ with: "Heavy atoms and selenomethionine", diff: "het expressiesysteem maakt het eiwit; selenomethionine is één van de labels die je tijdens het maken inbouwt." }],
        exam: "E. coli is the most popular expression system; proteins can be labeled with heavy atoms for X-ray or stable isotopes for NMR, while eukaryotic systems add PTMs but are expensive and slow.",
        page: "../chapter_4/4.03_nmr.html"
      },
      {
        id: "magnet",
        name: "NMR magnet and isotopes",
        full: "",
        problem: "Wat heeft een NMR-meting nodig aan toestel en atomen?",
        short: "Een NMR-toestel heeft een zeer sterke, <b>superconducting</b> magneet: bv. <b>900 MHz / 21.2 T</b> (ziekenhuis-MRI 1.5–7 T, aarde 0.00003–0.00007 T). Het moet afgeschermd worden van het aardmagnetisch veld. Magnetisch actieve isotopen voor eiwitten: <b>¹H, ¹³C, ¹⁵N, ³¹P</b>. Staal: hoge concentratie zonder klonteren, zonder stof, in dunne glazen buisjes.",
        vs: "Hier: NMR-spectrometer, 21.2 T. <b>MRI</b>: zelfde principe in het ziekenhuis, 1.5 tot 7 T.",
        story: "<p>NMR meet kleine magneetjes in atoomkernen, en daarvoor heb je een enorme magneet nodig. De syllabus toont een toestel van <b>900 MHz</b> met een magneet van <b>21.2 T</b> (tesla, de eenheid van magnetische veldsterkte). Ter vergelijking: een MRI-scanner in het ziekenhuis haalt 1.5 of 3 T, de nieuwste 7 T, en het aardmagnetisch veld is maar 0.00003 tot 0.00007 T. De magneet is <b>superconducting</b>: de stroom loopt zonder weerstand door de spoelen. Hij is zo precies dat hij afgeschermd moet worden van het veel zwakkere aardmagnetisch veld.</p><p>Niet elke kern doet mee. Voor eiwitten zijn de belangrijkste <b>isotopes</b> ¹H, ¹³C, ¹⁵N en ³¹P. Het staal moet zo geconcentreerd mogelijk zijn zonder te klonteren, vrij van stof of neerslag (centrifugeren of filteren), en zit in dunne glazen buisjes.</p>",
        result: "Een zeer sterk, stabiel veld waarin de kernspins gemeten kunnen worden.",
        confuse: [{ with: "NMR principle", diff: "deze kaart is het toestel en de atomen; die kaart legt uit wat er in het veld gebeurt (spin, resonantie)." }],
        exam: "The most important NMR-active isotopes for proteins are ¹H, ¹³C, ¹⁵N and ³¹P; a 900 MHz spectrometer uses a 21.2 T superconducting magnet.",
        page: "../chapter_4/4.03_nmr.html"
      }
    ]
  },
  hangers: [
    // ───────────────────────────── 1 CHOOSING ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "The three experimental methods: X-ray, NMR and EM, and when to choose which",
      qNl: "De drie experimentele methodes: X-ray, NMR en EM, en wanneer je welke kiest",
      nl: "Elke structuur komt uit één van drie experimenten. Ze vullen elkaars zwaktes aan. AI-voorspelling is iets anders.",
      items: [
        {
          id: "threemethods",
          name: "Three experimental methods (and AI)",
          full: "",
          problem: "Met welke experimenten bepaal je de 3D-structuur van een macromolecule?",
          short: "Drie <b>experimental methods</b>: (1) <b>X-ray crystallography</b> (röntgenstralen op een kristal), (2) <b>NMR spectroscopy</b> (kernmagneetjes, in oplossing), (3) <b>electron microscopy</b> (EM, elektronenbundel). AI-tools zoals <b>AlphaFold</b> en <b>ESMFold</b> maken een model uit de sequentie alleen: dat is <b>voorspelling</b>, geen experiment (hoofdstuk 9).",
          vs: "Hier: X-ray, NMR, EM zijn experimenten. <b>AlphaFold / ESMFold</b>: voorspelling uit de sequentie, geen meting.",
          story: "<p>Hoe weet iemand waar elk atoom van een eiwit zit? Door te meten. De syllabus noemt drie experimentele methodes. <b>X-ray crystallography</b>: je kristalliseert het molecule en schiet er röntgenstralen op. <b>NMR spectroscopy</b> (nuclear magnetic resonance): je meet de kleine magneetjes in de atoomkernen, terwijl het eiwit in oplossing zit. <b>Electron microscopy</b> (EM): je beeldt het molecule af met een bundel elektronen. Op rcsb.org/stats zie je hoeveel structuren elke methode per jaar toevoegt.</p><p>De laatste jaren maken AI-programma's zoals <b>AlphaFold</b> en <b>ESMFold</b> een atoommodel uit alleen de aminozuurvolgorde. Dat heeft het vak veranderd, maar het is voorspelling, geen experiment; het komt in hoofdstuk 9.</p>",
          result: "Drie manieren om te meten; AI voorspelt.",
          confuse: [{ with: "Structural genomics projects and the wwPDB", diff: "de PDB bevat als regel alleen experimentele structuren, geen berekende modellen." }],
          exam: "The three experimental methods to determine a macromolecular structure are X-ray crystallography, NMR spectroscopy and electron microscopy; AlphaFold and ESMFold are prediction.",
          page: "../chapter_4/4.01_xray_crystallization.html"
        },
        {
          id: "nmrvsxray",
          name: "NMR vs X-ray: when to choose which",
          full: "",
          problem: "Wanneer kies je NMR in plaats van X-ray?",
          short: "X-ray en <b>solution-state NMR</b> zijn de enige methodes geschikt voor <b>high-throughput</b>, en ze zijn <b>complementair</b>. X-ray: als het eiwit goed kristalliseert, volledig en snel. NMR: <b>kleine</b> eiwitten die deels <b>disordered</b> zijn, meerdere vormen hebben, <b>zwak</b> binden aan liganden, of <b>niet kristalliseren</b>. <b>Solid-state NMR</b>: veelbelovend voor membraaneiwitten.",
          vs: "Hier: NMR voor kleine, flexibele, niet-kristalliseerbare eiwitten. <b>X-ray</b>: voor eiwitten die goede kristallen vormen.",
          story: "<p>Kristallografie en NMR in oplossing zijn volgens de syllabus de enige twee methodes die geschikt zijn voor <b>high-throughput</b>: veel structuren snel, geautomatiseerd. Ze vullen elkaar aan. Vormt een eiwit goede kristallen, dan is X-ray volledig en snel.</p><p>NMR heeft geen kristal nodig en schittert waar X-ray het moeilijk heeft: kleine eiwitten die deels ongeordend zijn, die in oplossing meerdere stabiele vormen hebben, die maar zwak binden aan cofactoren en liganden, of die gewoon niet willen kristalliseren. NMR geeft ook nuttige informatie over de globale vouwing en over eiwit-ligandinteracties, en een NMR-structuur van lage resolutie kan zelfs helpen het faseprobleem van X-ray op te lossen. <b>Solid-state NMR</b> (op vaste stof in plaats van oplossing) is veelbelovend voor onoplosbare eiwitten zoals membraaneiwitten.</p>",
          result: "X-ray voor goede kristallen, NMR voor kleine, flexibele eiwitten.",
          confuse: [{ with: "EM: advantages and disadvantages", diff: "NMR werkt best voor kleine eiwitten; EM heeft geen groottelimiet en is sterk voor grote complexen." }],
          exam: "X-ray crystallography and solution NMR are complementary: NMR suits small, partly disordered, flexible or non-crystallising proteins, and solid-state NMR is promising for membrane proteins.",
          page: "../chapter_4/4.03_nmr.html"
        },
        {
          id: "emproscons",
          name: "EM: advantages and disadvantages",
          full: "",
          problem: "Waarom werd elektronenmicroscopie belangrijk, en wat kost het?",
          short: "EM is sterk voor grote, <b>complex multimolecular</b> structuren, met resolutie van 2–3 nm tot bijna atomair (0.3–0.1 nm). Voordelen: <b>geen groottelimiet</b>, <b>weinig staal</b> nodig, met cryo in de <b>natuurlijke waterige omgeving</b>. Nadelen: <b>zeer duur</b>, een gebouw met speciale voorzieningen, <b>gespecialiseerde opleiding</b>.",
          vs: "Hier: EM heeft geen groottelimiet. <b>NMR</b>: vooral voor kleine eiwitten.",
          story: "<p>X-ray en NMR zijn de gevestigde methodes op atomaire schaal. Maar de moleculaire biologie interesseert zich steeds meer voor grote machines van veel moleculen samen. Dankzij betere experimenten en computers werd elektronenmicroscopie daar een krachtige methode voor, met resoluties van moleculair (2–3 nm) tot bijna atomair (0.3–0.1 nm; 1 nm = 10 Å).</p><p>De voordelen zijn precies de grenzen van de andere twee: er is geen limiet aan de grootte, je hebt relatief weinig staal nodig, en met cryo-methodes zie je de moleculen in hun natuurlijke, waterige omgeving. De nadelen zijn praktisch: een toestel is zeer duur om te kopen en te onderhouden, het vraagt een gebouw met speciale voorzieningen, en je hebt een gespecialiseerde opleiding nodig.</p>",
          result: "De methode voor grote complexen, als je het je kan permitteren.",
          confuse: [{ with: "NMR vs X-ray: when to choose which", diff: "NMR past bij kleine eiwitten; EM bij grote complexen." }],
          exam: "Advantages of EM are no size limit, small sample amounts and, with cryo methods, a native aqueous environment; disadvantages are high cost, a special building and specialised training.",
          page: "../chapter_4/4.04_electron_microscopy.html"
        }
      ]
    },
    // ───────────────────────────── 2 CRYSTALLIZE ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "X-ray step 1 – Crystallization: how to grow a good protein crystal",
      qNl: "X-ray stap 1 – Kristallisatie: hoe je een goed eiwitkristal kweekt",
      nl: "Je haalt langzaam water uit een druppel eiwit tot het net genoeg geconcentreerd is om kristallen te vormen. De kunst is: weinig kiemen, die traag groeien.",
      items: [
        {
          id: "vapor",
          name: "Crystallization methods: vapor diffusion",
          full: "Hanging drop and sitting drop",
          problem: "Hoe maak je een eiwitoplossing langzaam geconcentreerd genoeg om te kristalliseren?",
          short: "Factoren: zuiverheid, concentratie, pH, temperatuur, <b>precipitant</b>. Vier methodes: <b>vapor diffusion</b>, free interface (liquid–liquid) diffusion, <b>batch</b>, <b>dialysis</b>. Meest gebruikt: vapor diffusion, als <b>hanging drop</b> of <b>sitting drop</b>. Druppel eiwit + <b>mother liquor</b> boven een reservoir: water verdampt naar het reservoir tot de druppel <b>supersaturated</b> is. Goed voor <b>screening</b>.",
          vs: "Hier: hanging drop = druppel hangt onder een dekglaasje. <b>Sitting drop</b>: druppel staat op een verhoogd plateautje.",
          story: "<p>Je hebt een zuivere, geconcentreerde eiwitoplossing en een <b>mother liquor</b>: een reservoiroplossing met een <b>precipitant</b>, een stof (vaak een zout) die het eiwit uit de oplossing duwt. Of er kristallen groeien, hangt af van zuiverheid, eiwitconcentratie, pH, temperatuur en precipitant. Er zijn vier methodes: <b>vapor diffusion</b>, free interface diffusion, batch (gewoon mengen) en dialyse. De populairste is vapor diffusion.</p><p>Zo werkt het. Vul de putjes van een plaat met 24 putjes met mother liquor (0.5–1 ml). Zet een druppel van 1 µl mother liquor plus 1 µl eiwit op een dekglaasje: in die druppel is de precipitant half zo geconcentreerd als in het reservoir. Bij de <b>hanging drop</b> draai je het glaasje om boven het putje en sluit je het luchtdicht met vet; bij de <b>sitting drop</b> staat de druppel op een plateautje in het putje. Omdat het reservoir geconcentreerder is, verdampt water langzaam uit de druppel naar het reservoir. De druppel krimpt, tot hij <b>supersaturated</b> is en er kristallen kunnen vormen. Omdat het weinig eiwit vraagt, kan je zo veel condities naast elkaar testen (<b>screening</b>).</p>",
          result: "Een druppel die langzaam oververzadigd raakt, zodat kristallen kunnen groeien.",
          uses: ["crystal"],
          confuse: [{ with: "Solubility diagram", diff: "vapor diffusion is hoe je de druppel concentreert; het diagram toont waar in dat proces kiemen ontstaan en groeien." }],
          exam: "Vapor diffusion, as hanging or sitting drop, is the most used crystallization method: water diffuses from the drop to the more concentrated reservoir until the drop becomes supersaturated.",
          page: "../chapter_4/4.01_xray_crystallization.html"
        },
        {
          id: "solubility",
          name: "Solubility diagram: metastable and labile zone",
          full: "",
          problem: "Wanneer ontstaan kristalkiemen, en wanneer groeien ze alleen?",
          short: "Onder de <b>solubility curve</b>: <b>undersaturated</b>, nooit kristallen. Erboven: <b>supersaturated</b>, met van onder naar boven <b>metastable</b> (bestaande kiemen <b>groeien alleen</b>), <b>labile</b> of <b>nucleation zone</b> (kiemen <b>ontstaan</b> en groeien) en <b>precipitation</b>. Diep in labile: veel kleine, slechte kristallen. Ideaal: kiemen <b>net boven de metastabiele zone</b>.",
          vs: "Hier: metastabiel = alleen groei, geen nieuwe kiemen. <b>Labile zone</b>: nieuwe kiemen ontstaan (nucleatie).",
          story: "<p>Het <b>solubility diagram</b> zet de eiwitconcentratie (verticaal) uit tegen de precipitantconcentratie (horizontaal). De onderste lijn, de <b>solubility</b>- of saturatiecurve, is het maximum dat kan oplossen. Eronder zit je in de <b>undersaturated</b> zone: daar groeien nooit kristallen. Erboven is de oplossing <b>supersaturated</b>, en daar zijn drie zones, van onder naar boven. In de <b>metastable</b> zone kunnen bestaande kiemen (<b>nuclei</b>, de eerste piepkleine kristalletjes) alleen groeien; er ontstaan geen nieuwe. In de <b>labile</b> of nucleatiezone ontstaan kiemen en groeien ze. Helemaal bovenaan valt het eiwit gewoon uit als een klont (<b>precipitation</b>).</p><p>Waar wil je zijn? Diep in de labiele zone vormen zich te veel kiemen te snel: veel kleine kristallen vol fouten die slecht afbuigen. Ideaal is net boven de metastabiele zone: weinig kiemen, die traag groeien tot grotere kristallen met minder fouten, terwijl de druppel snel terugvalt naar metastabiel zodat er geen nieuwe kiemen bijkomen.</p>",
          result: "Weinig kiemen die traag groeien geven de beste kristallen.",
          uses: ["crystal"],
          confuse: [{ with: "Seeding", diff: "in de labiele zone vormt de oplossing zelf kiemen; bij seeding breng je kiemen in een metastabiele oplossing." }],
          exam: "Crystal nuclei form in the labile (nucleation) zone and only grow in the metastable zone; ideally nuclei form just above the metastable region.",
          page: "../chapter_4/4.01_xray_crystallization.html"
        },
        {
          id: "seeding",
          name: "Seeding",
          full: "Macroseeding, microseeding, streak seeding",
          problem: "Hoe sla je de moeilijke stap van kiemvorming over?",
          short: "Bij <b>seeding</b> breng je kiemen uit eerdere kristallen in een oplossing in de <b>metastable</b> zone, waar alleen groei kan. <b>Macroseeding</b>: grotere kristallen. <b>Microseeding</b>: fijngemaakte kristallen (sonicatie, vortexen, seed beads). <b>Streak seeding</b>: met een kattensnorhaar of paardenhaar door nieuwe druppels getrokken. Kan betere kristallen geven, maar zeker is het niet.",
          vs: "Hier: microseeding = fijngemalen kristalletjes. <b>Streak seeding</b>: kiemen met een haar in een lijn door de druppel getrokken.",
          story: "<p>Kiemvorming is de moeilijkste stap. Geavanceerde methodes slaan ze over: ze vertrekken van kleine kristallen in plaats van een oplossing. Je brengt kiemen uit vroegere kristallen in een oplossing die in de <b>metastable</b> zone zit, waar alleen groei mogelijk is. Je „zaait” dus kiemen: <b>seeding</b> (enten).</p><p>Er zijn drie soorten. Bij <b>macroseeding</b> gebruik je grotere kristallen als zaad. Bij <b>microseeding</b> maak je kristallen eerst fijn tot piepkleine deeltjes, door sonicatie (geluidsgolven), vortexen (snel schudden), seed beads of glazen staafjes. Bij <b>streak seeding</b> pik je kristalletjes op met een kattensnorhaar of paardenstaarthaar en trek je die in een lijn door nieuwe druppels. Seeding kan mooiere, beter afbuigende kristallen geven, maar het kan ook slechter uitvallen.</p>",
          result: "Groei zonder nieuwe kiemvorming, met kans op betere kristallen.",
          uses: ["crystal"],
          confuse: [{ with: "Solubility diagram: metastable and labile zone", diff: "seeding gebeurt in de metastabiele zone, net omdat daar geen nieuwe kiemen ontstaan." }],
          exam: "Seeding adds nuclei from earlier crystals to a solution in the metastable zone, where only growth occurs: macroseeding, microseeding and streak seeding.",
          page: "../chapter_4/4.01_xray_crystallization.html"
        }
      ]
    },
    // ───────────────────────────── 3 DIFFRACTION ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "X-ray step 2 – Diffraction: from spots on a detector to an electron density map",
      qNl: "X-ray stap 2 – Diffractie: van vlekjes op een detector naar een elektronendichtheidskaart",
      nl: "Het kristal buigt röntgenstralen af in een patroon van vlekjes. Met wiskunde maak je daar een 3D-kaart van, en je beschrijft het kristal met zijn kleinste herhaalde doosje.",
      items: [
        {
          id: "bragg",
          name: "Diffraction and Bragg's law",
          full: "nλ = 2d sin θ",
          problem: "Hoe vertellen de afgebogen röntgenstralen iets over afstanden in het kristal?",
          short: "<b>Von Laue</b> (1912, Nobel 1914): een kristal werkt als een natuurlijk raster dat röntgenstralen afbuigt (<b>diffraction</b>). De <b>Braggs</b> (1913, NaCl): <b>nλ = 2d sin θ</b>; een vlek verschijnt alleen als de extra weg een geheel aantal golflengtes is. Je kent λ, meet θ, en berekent <b>d</b>, de afstand tussen atoomlagen.",
          vs: "Hier: Bragg geeft de afstand d tussen lagen. <b>Fourier transformation</b>: zet alle vlekken om in een 3D-kaart.",
          story: "<p>In 1912 begreep <b>Max von Laue</b> dat een kristal, met zijn regelmatige herhalingen, als een natuurlijk raster voor straling kan werken, op voorwaarde dat de golflengte korter is dan die van licht. Hij schoot röntgenstralen op een zinksulfidekristal en ving het patroon op een fotografische plaat (Nobelprijs 1914). Wat er gebeurt heet <b>diffraction</b>: de golf wordt in veel richtingen verstrooid, en de verstrooide golven versterken of doven elkaar (<b>interference</b>). Zo ontstaat een patroon van heldere vlekken.</p><p>Vader en zoon <b>Bragg</b> losten in 1913 de structuur van keukenzout op en schreven de regel. De atomen liggen in evenwijdige lagen. Een golf die op de tweede laag weerkaatst, legt een beetje meer weg af dan een golf op de eerste laag: 2d sin θ. Komen ze in de pas aan, dan zie je een vlek; anders doven ze uit. Dus <b>nλ = 2d sin θ</b>: n is een geheel getal, λ de golflengte, θ de hoek, d de afstand tussen de lagen. Je kiest λ, meet θ, en berekent d.</p>",
          result: "Uit de positie van een vlek bereken je een afstand in het kristal.",
          uses: ["crystal", "xsource"],
          confuse: [{ with: "Data collection and the map", diff: "Bragg verklaart waarom vlekken ontstaan; data collection en Fourier maken er een kaart van." }],
          exam: "Bragg's law nλ = 2d sin θ relates the X-ray wavelength λ and the angle θ to the distance d between atomic planes in the lattice.",
          page: "../chapter_4/4.01_xray_crystallization.html"
        },
        {
          id: "collect",
          name: "Data collection and the electron density map",
          full: "",
          problem: "Hoe verzamel je alle vlekjes en maak je er een 3D-beeld van?",
          short: "Kristal uit de druppel met een lusje, <b>flash-cooled</b> in vloeibare stikstof (beperkt stralingsschade), in een <b>monochromatic</b> röntgenbundel. Vlekken (<b>reflections</b>) op een detector. Eén beeld is niet genoeg: het kristal <b>draait over 180°</b>. Dan <b>indexing</b> (elke vlek benoemen) en <b>Fourier transformation</b>: van 2D-vlekken naar een 3D <b>electron density map</b>.",
          vs: "Hier: flash-cooling in stikstof beperkt röntgenschade. <b>Vitrification</b> (cryo-EM): water wordt glasachtig, zonder ijskristallen.",
          story: "<p>Je hebt een goed kristal. Je vist het uit de druppel met een nylon lusje en bevriest het bliksemsnel in vloeibare stikstof (<b>flash-cooling</b>), zodat de röntgenstralen het minder beschadigen. Dan zet je het in een intense <b>monochromatic</b> bundel (alle stralen met dezelfde golflengte). Het kristal verstrooit de stralen in een patroon van vlekken, <b>reflections</b>, op een detector erachter. Eén beeld is niet genoeg om de hele structuur te reconstrueren, dus draai je het kristal stap voor stap over 180° en neem je bij elke stap een beeld.</p><p>Dan begint het rekenwerk. Bij <b>indexing</b> krijgt elke vlek een label, zodat je weet bij welke set vlakken in het kristal ze hoort. Een <b>Fourier transformation</b> zet de 2D-beelden om in een 3D-kaart van de <b>electron density</b>: waar de elektronen zitten, en dus waar de atomen zitten. Voor een informaticus: van „welke golven, hoe sterk” naar „hoe ziet het object eruit”.</p>",
          result: "Een 3D-kaart van de elektronendichtheid.",
          uses: ["crystal", "xsource"],
          confuse: [{ with: "The phase problem", diff: "voor die Fourier-stap heb je naast de helderheid ook de fasen nodig, en die meet de detector niet." }],
          exam: "The crystal is flash-cooled in liquid nitrogen to limit radiation damage and rotated over 180°; indexing and Fourier transformation turn the spots into a 3D electron density map.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "unitcell",
          name: "Unit cell, space group and Bravais lattices",
          full: "",
          problem: "Hoe beschrijf je de bouw van een kristal?",
          short: "De <b>unit cell</b> is het herhaalde doosje van het rooster, met randen <b>a, b, c</b>; alle kristallen hebben <b>translational symmetry</b>. De <b>space group</b> = alle symmetrie-operaties van de unit cell. Er zijn <b>14 Bravais lattices</b> (Bravais, 1848) in <b>7 crystal systems</b> (cubic, tetragonal, hexagonal, rhombohedral, orthorhombic, monoclinic, triclinic).",
          vs: "Hier: 14 Bravais-roosters in 7 kristalsystemen. <b>Space group</b>: de symmetrie-operaties van één unit cell.",
          story: "<p>Een kristal is opgebouwd uit één doosje dat zich steeds herhaalt: de <b>unit cell</b>. De drie randen van dat doosje heten <b>a</b>, <b>b</b> en <b>c</b>. Elk kristal heeft <b>translational symmetry</b>: schuif één doosje op en alles ziet er hetzelfde uit. Sommige kristallen hebben nog meer symmetrie, bijvoorbeeld een draaiing die de inhoud onveranderd laat. Alle symmetrie-operaties van de unit cell samen heten de <b>space group</b>.</p><p>Hoeveel soorten roosters bestaan er? <b>Auguste Bravais</b> vond in 1848 dat er precies 14 mogelijke 3D-schikkingen van punten zijn: de <b>Bravais lattices</b>, gegroepeerd in 7 kristalsystemen (kubisch, tetragonaal, hexagonaal, rhomboëdrisch, orthorhombisch, monoklien, triklien). Een Belgisch voorbeeld: het Atomium is de unit cell van een ijzerkristal, miljarden keer vergroot: een kubus met een atoom op elke hoek en één in het midden. Dit is examenvraag 7A.</p>",
          result: "Een kristal is beschreven door zijn unit cell, zijn symmetrie en zijn roostertype.",
          uses: ["crystal"],
          confuse: [{ with: "Crystal (protein crystal)", diff: "het kristal is het geheel; de unit cell is het kleinste herhaalde doosje." }],
          exam: "The 14 possible unit-cell lattice types are the Bravais lattices, grouped into 7 crystal systems; the space group is the collection of all symmetry operations of the unit cell.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        }
      ]
    },
    // ───────────────────────────── 4 PHASES + MODEL ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "X-ray step 3 – The phase problem, then building, refining and judging the model",
      qNl: "X-ray stap 3 – Het faseprobleem, en dan het model bouwen, verfijnen en beoordelen",
      nl: "De detector meet alleen hoe helder elke vlek is; de fase gaat verloren. Drie trucs halen ze terug. Daarna pas je atomen in de kaart en verfijn je het model.",
      items: [
        {
          id: "phase",
          name: "The phase problem",
          full: "",
          problem: "Waarom kan je de kaart niet zomaar uit de vlekjes berekenen?",
          short: "Elke vlek is een golf met een <b>amplitude</b> (gemeten als helderheid) en een <b>phase</b> (waar in haar cyclus de golf zit). De detector meet alleen helderheid: de fase gaat verloren. Ze is wel nodig om de kaart te berekenen: dat is het <b>phase problem</b>. Oplossingen: <b>MIR</b>, <b>SAD/MAD</b>, <b>molecular replacement</b>.",
          vs: "Hier: de fase gaat verloren. <b>Amplitude</b>: die meet je wel, als de helderheid van de vlek.",
          story: "<p>Om een bruikbare elektronendichtheidskaart te berekenen, moet je van elke golf achter elke vlek twee dingen weten. De <b>amplitude</b>: hoe hoog de golf is. Die meet je, want dat is hoe helder de vlek is. En de <b>phase</b>: waar de golf in haar op-en-neer-cyclus zit, hoe ver ze verschoven is. Twee golven zijn in fase als hun toppen samenvallen.</p><p>Het probleem: de detector registreert alleen helderheid. De fase kan je in het diffractie-experiment niet rechtstreeks bepalen, maar je hebt ze nodig om het model te bouwen. Dat is het <b>phase problem</b>. De cursus geeft drie oplossingen, en die vraagt examenvraag 7B: MIR, SAD/MAD en molecular replacement.</p>",
          result: "Zonder fasen geen kaart; je moet ze op een andere manier terugvinden.",
          uses: ["xsource"],
          confuse: [{ with: "Resolution", diff: "het faseprobleem gaat over ontbrekende informatie per vlek; resolutie over het kleinste detail dat je ziet." }],
          exam: "Each diffraction spot is a wave with an amplitude and a phase; only the amplitude is measured, so the phase is lost: the phase problem.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "mir",
          name: "MIR (multiple isomorphous replacement)",
          full: "Multiple isomorphous replacement",
          problem: "Hoe vind je de fasen terug door zware atomen in het kristal te brengen?",
          short: "Bij <b>MIR</b> breng je <b>heavy atoms</b> (Au, Hg, Pb, Pt) in het kristal door <b>soaking</b> of <b>co-crystallisation</b>, en vergelijk je de vlekken met en zonder. <b>Isomorphous</b> = dezelfde vorm: kristalvorm en unit cell blijven gelijk, de verstrooiing door de eiwitatomen verandert niet. Het verschil komt dus van de zware atomen.",
          vs: "Hier: MIR = zware atomen erin geweekt, kristallen vergelijken. <b>SAD/MAD</b>: zwaar atoom ingebouwd, anomaal signaal.",
          story: "<p>Stel dat je twee bijna identieke kristallen hebt: één gewoon, en één met een paar zware atomen erin. Alles is gelijk, behalve die zware atomen. Dan vertelt het verschil tussen de twee vlekkenpatronen je iets over waar die atomen zitten, en daarmee kan je de fasen berekenen. Dat is <b>multiple isomorphous replacement</b> (MIR).</p><p>De zware atomen (goud, kwik, lood, platina) breng je erin door het kristal te weken in een oplossing ervan (<b>soaking</b>), of door eiwit en zwaar atoom samen te kristalliseren (<b>co-crystallisation</b>). <b>Isomorphous</b> betekent „zelfde vorm”: de kristalvorm en de afstanden van de unit cell blijven gelijk, en de verstrooiing door de eiwitatomen verandert niet.</p>",
          result: "Het verschil tussen kristallen met en zonder zware atomen geeft de fasen.",
          uses: ["heavy", "crystal"],
          confuse: [{ with: "SAD / MAD", diff: "MIR vergelijkt kristallen met erin geweekte zware atomen; SAD/MAD gebruikt het anomale signaal van een ingebouwd atoom (selenium)." }],
          exam: "In multiple isomorphous replacement, heavy atoms (Au, Hg, Pb, Pt) are soaked into or co-crystallised with the crystal without changing its shape, and the diffraction is compared.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "sadmad",
          name: "SAD / MAD",
          full: "Single- / multi-wavelength anomalous diffraction",
          problem: "Hoe vind je de fasen met een zwaar atoom dat in het eiwit zelf zit?",
          short: "<b>SAD/MAD</b> gebruikt de <b>anomalous</b> (ongewone) diffractie van röntgenstralen door zware atomen <b>ingebouwd in het eiwit</b>, bij <b>één</b> (single) of <b>meerdere</b> (multi) golflengtes. Meestal <b>selenium</b>: je maakt het eiwit met <b>selenomethionine</b> in plaats van methionine.",
          vs: "Hier: SAD = één golflengte, MAD = meerdere. <b>MIR</b>: zware atomen van buitenaf, meerdere kristallen vergelijken.",
          story: "<p>In plaats van zware atomen erin te weken, kan je ze in het eiwit zelf laten bouwen. Je laat het expressiesysteem het eiwit maken met <b>selenomethionine</b>: methionine waarin het zwavelatoom vervangen is door selenium.</p><p>Selenium buigt röntgenstralen op een ongewone, <b>anomalous</b> manier af, en dat effect hangt af van de golflengte. Meet je bij één golflengte, dan heet dat <b>SAD</b> (single-wavelength anomalous diffraction); bij meerdere golflengtes <b>MAD</b> (multi-wavelength). Uit dat signaal bereken je de fasen. Het MDD-voorbeeld van structural genomics werd zo opgelost (bak 7).</p>",
          result: "Het anomale signaal van ingebouwd selenium geeft de fasen.",
          uses: ["heavy", "expression", "xsource"],
          confuse: [{ with: "MIR (multiple isomorphous replacement)", diff: "SAD/MAD bouwt het zware atoom in het eiwit (selenomethionine); MIR weekt het erin." }],
          exam: "SAD/MAD uses the anomalous diffraction of heavy atoms built into the protein, usually selenium from selenomethionine, at one or several wavelengths.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "molrep",
          name: "Molecular replacement",
          full: "",
          problem: "Hoe vind je de fasen als er al een gelijkaardige structuur bekend is?",
          short: "Bij <b>molecular replacement</b> leen je de fasen van een al opgeloste <b>homologous</b> structuur (een verwant eiwit). Je plaatst dat model juist in de onbekende unit cell: <b>3 rotatiehoeken</b> om het te oriënteren en <b>3 translatieparameters</b> om het te plaatsen. Geen zware atomen nodig.",
          vs: "Hier: een gekende, verwante structuur, geen zware atomen. <b>MIR en SAD/MAD</b>: gebruiken allebei zware atomen.",
          story: "<p>Soms heb je geluk: iemand heeft al de structuur van een verwant eiwit opgelost, een <b>homologous</b> structuur. Verwante eiwitten hebben een gelijkaardige vorm. Dan kan je de fasen gewoon lenen van dat bekende model.</p><p>Het werk zit in het plaatsen. Je moet het bekende model in de juiste oriëntatie en op de juiste plek in de unit cell van je nieuwe kristal zetten. Daarvoor zoek je 3 rotatiehoeken (om het te draaien) en 3 translatieparameters (om het te verschuiven). Past het, dan heb je startfasen. Je hebt dus geen zware atomen nodig, maar wel een gekende, gelijkaardige structuur.</p>",
          result: "Startfasen uit een verwante structuur, na 3 rotaties en 3 translaties.",
          uses: [],
          confuse: [{ with: "MIR (multiple isomorphous replacement)", diff: "molecular replacement leent een bekende structuur; MIR gebruikt zware atomen." }],
          exam: "Molecular replacement borrows phases from a known homologous structure, placed in the unit cell with 3 rotation angles and 3 translational parameters.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "refine",
          name: "Model building, refinement and R-factor",
          full: "",
          problem: "Hoe maak je van de kaart een atoommodel dat klopt?",
          short: "Eerst een <b>initial model</b> (atomen in de kaart), dan <b>refinement</b>. Doel: een model dat <b>het best past bij de data</b> én de gekende <b>stereochemistry</b> volgt (normale bindingslengtes en hoeken). De <b>R-factor</b> meet hoe goed model en diffractiedata overeenkomen; goed verfijnd: <b>R &lt; 0.25</b>, lager is beter.",
          vs: "Hier: R-factor = overeenkomst model en data, onder 0.25. <b>Resolution</b>: kleinste zichtbare detail, in Å.",
          story: "<p>Met de fasen kan je eindelijk de kaart berekenen. Daarin bouw je een eerste model: je plaatst de atomen van het eiwit in de wolken van elektronendichtheid. Dat eerste model is nog ruw. Daarom volgt <b>refinement</b> (verfijning).</p><p>Het doel van verfijning heeft twee kanten: een atoommodel dat zo goed mogelijk past bij de experimentele data, én dat de gekende <b>stereochemistry</b> respecteert, de normale bindingslengtes en hoeken van moleculen. Hoe goed het past, meet je met de <b>R-factor</b>: hoe lager, hoe beter de overeenkomst tussen model en diffractiedata. Een goed verfijnde structuur zit meestal onder 0.25. In hoofdstuk 6 komen de free R-factor en de B-factor erbij.</p>",
          result: "Een atoommodel dat bij de data past en chemisch klopt.",
          uses: [],
          confuse: [{ with: "Resolution", diff: "de R-factor zegt hoe goed het model bij de data past; de resolutie zegt hoe fijn de data zelf zijn." }],
          exam: "Refinement aims at an atomic model that best fits the experimental data and complies with known stereochemistry; a well-refined structure has an R-factor below 0.25.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        },
        {
          id: "resolution",
          name: "Resolution",
          full: "in ångström (Å)",
          problem: "Hoe fijn zijn de details die je in een structuur kan zien?",
          short: "<b>Resolution</b> = het kleinste detail dat je in de kaart nog ziet, in <b>ångström</b> (1 Å = 10⁻¹⁰ m). <b>Kleiner getal = beter</b>. Boven <b>4 Å</b>: alleen secundaire structuren. Rond <b>2.0–2.5 Å</b>: water en kleine liganden zichtbaar. Onder <b>1.5 Å</b>: afzonderlijke atomen, bijna geen fouten.",
          vs: "Hier: 1.5 Å is beter dan 3 Å (kleiner = scherper). <b>R-factor</b>: ook lager is beter, maar meet de pasvorm.",
          story: "<p>Uit de elektronendichtheid haal je de 3D-coördinaten van de atomen, maar maar tot een bepaalde <b>resolution</b>: de grootte van het kleinste detail dat je in de kaart nog kan zien. Je drukt het uit in <b>ångström</b>, Å, ongeveer de grootte van een atoom. Let op: een kleiner getal betekent een scherper beeld.</p><p>Tabel 4.1 vertelt wat je kan verwachten. Boven 4 Å zijn de coördinaten van afzonderlijke atomen zinloos; je ziet alleen helices en strengen. Tussen 3 en 4 Å is de vouw misschien juist, maar fouten zijn zeer waarschijnlijk, met veel zijketens in de verkeerde <b>rotamer</b> (voorkeursvorm). Tussen 2.5 en 3 Å is de vouw waarschijnlijk juist, maar oppervlaktelussen kunnen fout zijn. Rond 2.0–2.5 Å worden watermoleculen en kleine liganden zichtbaar. Tussen 1.5 en 2 Å zijn vouwen zelden fout. Onder 1.5 Å zie je afzonderlijke atomen en zijn er bijna geen fouten.</p>",
          result: "Het getal dat zegt hoeveel je een structuur kan vertrouwen.",
          uses: [],
          confuse: [{ with: "Model building, refinement and R-factor", diff: "resolutie is de scherpte van de data; de R-factor is de pasvorm van het model." }],
          exam: "Resolution, in ångström, is the smallest feature visible in the map; a smaller number is better, with single atoms resolved below about 1.5 Å and only secondary structure above 4 Å.",
          page: "../chapter_4/4.02_diffraction_and_model.html"
        }
      ]
    },
    // ───────────────────────────── 5 NMR ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "NMR spectroscopy: measuring nuclear magnets in solution, giving a bundle of conformers",
      qNl: "NMR-spectroscopie: kernmagneetjes meten in oplossing, met een bundel conformeren als resultaat",
      nl: "Het eiwit zit opgelost in een sterke magneet. Radiogolven laten de kernen omklappen, en uit de signalen bereken je een groep mogelijke structuren.",
      items: [
        {
          id: "nmrprinciple",
          name: "NMR principle",
          full: "Nuclear magnetic resonance",
          problem: "Hoe geven atoomkernen in een magneet een signaal?",
          short: "NMR kijkt naar <b>kernen</b>, niet elektronen (bekend: MRI). Kernen met <b>spin</b> zijn kleine magneetjes. In een sterk veld <b>B₀</b> staat een proton <b>spin-up</b> (grondtoestand) of <b>spin-down</b> (aangeslagen). Een <b>radio wave</b> met precies de juiste frequentie laat het omklappen: <b>resonance absorption</b>. Absorptie tegen frequentie = het <b>NMR spectrum</b>.",
          vs: "Hier: NMR meet kernen met radiogolven. <b>X-ray</b>: meet elektronen (elektronendichtheid) met röntgenstralen.",
          story: "<p>NMR staat voor <b>nuclear magnetic resonance</b> (kernspinresonantie). Het kijkt naar de kernen van atomen, niet naar de elektronen. De bekendste toepassing is de MRI-scanner in het ziekenhuis. Sommige kernen hebben een <b>spin</b>: denk aan een tolletje dat rond zijn as draait. Omdat de kern geladen is, maakt dat draaien een klein magneetveld; de kern is een piepklein kompasnaaldje.</p><p>Zonder magneet wijzen die naaldjes alle kanten op. In een sterk magneetveld, <b>B₀</b>, kan een proton maar twee kanten op: mee met het veld (<b>spin-up</b>, de grondtoestand) of ertegenin (<b>spin-down</b>, de aangeslagen toestand). Nu stuur je radiogolven door het staal. Past de frequentie precies bij het energieverschil tussen de twee toestanden, dan neemt de kern de golf op en klapt om: <b>resonance absorption</b>, zoals een schommel die je op precies het juiste ritme duwt. Zet je die opname uit tegen de frequentie, dan krijg je een patroon van pieken: het <b>NMR spectrum</b>. Bindt een ligand aan het eiwit, dan verandert dat spectrum.</p>",
          result: "Een spectrum van pieken dat iets zegt over de omgeving van elke kern.",
          uses: ["magnet", "expression"],
          confuse: [{ with: "NMR magnet and isotopes", diff: "deze kaart legt het effect uit; die kaart het toestel en welke isotopen meedoen." }],
          exam: "In NMR, nuclei with spin in a strong field B₀ orient spin-up (ground state) or spin-down (excited state); a radio wave of matching frequency is absorbed (resonance absorption), giving the NMR spectrum.",
          page: "../chapter_4/4.03_nmr.html"
        },
        {
          id: "conformers",
          name: "NMR conformers and RMSD",
          full: "Root mean square deviation",
          problem: "Waarom bevat een NMR-structuur niet één model maar een bundel?",
          short: "NMR-data geven afstands- en hoekgrenzen, geen foto. Men berekent ongeveer <b>100 conformations</b> die passen, en houdt de <b>10 of 20</b> met de minste fouten als het NMR-model: de <b>conformers</b>. Vooral oppervlakte-zijketens en de <b>uiteinden</b> variëren. De <b>RMSD</b> (gemiddelde afstand tussen atomen van de gesuperponeerde structuren) meet de nauwkeurigheid.",
          vs: "Hier: NMR geeft 10–20 conformeren, uiteinden het meest wanordelijk. <b>X-ray</b>: één model per kristal.",
          story: "<p>NMR geeft geen foto. Het levert veel grenzen: deze twee atomen liggen dicht bij elkaar, die hoek ligt tussen zoveel en zoveel graden. Om daar een model van te maken, berekent de computer meestal een honderdtal 3D-vormen (<b>conformations</b>) die bij de data passen. Daaruit kies je de 10 of 20 met de minste fouten. Die samen vormen het NMR-model; elk ervan heet een <b>conformer</b>. Daarom bevat een NMR-bestand in de PDB vaak 10 of 20 modellen.</p><p>Leg je ze op elkaar, dan valt de kern mooi samen, maar de zijketens aan het oppervlak variëren meer, en de twee uiteinden van de keten zwieren alle kanten op. Die wanorde aan de uiteinden is in een cartoon meestal het enige duidelijke verschil met een kristalstructuur. Hoe sterk de conformeren overeenkomen, meet je met de <b>RMSD</b> (root mean square deviation): de gemiddelde afstand tussen de atomen van de op elkaar gelegde structuren. Kleine RMSD = goede overeenkomst.</p>",
          result: "Een bundel van 10–20 conformeren; de RMSD zegt hoe nauwkeurig.",
          uses: ["magnet"],
          confuse: [{ with: "Resolution", diff: "X-ray drukt nauwkeurigheid uit als resolutie in Å; NMR als RMSD tussen conformeren." }],
          exam: "About 100 conformations are calculated and the 10 or 20 with the fewest errors are kept as NMR conformers; the RMSD between them measures the accuracy.",
          page: "../chapter_4/4.03_nmr.html"
        }
      ]
    },
    // ───────────────────────────── 6 EM ─────────────────────────────
    {
      id: "h6", n: 6, color: "#2e4053",
      q: "Electron microscopy: imaging with electrons, from TEM to cryo-EM and tomography",
      qNl: "Elektronenmicroscopie: beelden met elektronen, van TEM tot cryo-EM en tomografie",
      nl: "Elektronen hebben een veel kleinere golflengte dan licht, dus zie je kleinere details. Met bevroren stalen en beelden uit veel hoeken maak je een 3D-reconstructie.",
      items: [
        {
          id: "emhow",
          name: "Electron microscopy: why electrons",
          full: "",
          problem: "Waarom zie je met elektronen meer dan met licht, en hoe werkt een EM?",
          short: "Versnelde elektronen hebben een <b>veel kleinere golflengte</b> dan fotonen: veel betere resolutie dan licht. <b>Ruska</b> bouwde de eerste EM in <b>1931</b> (Nobel Fysica 1986). Een <b>electron gun</b> schiet elektronen door het staal; <b>magnetic lenses</b> maken een beeld (<b>CCD camera</b>). Ook EM geeft 3D-<b>electron density maps</b>.",
          vs: "Hier: Ruska 1931, eerste EM, Nobel Fysica 1986. <b>Cryo-EM</b>: Nobel Chemie 2017 (Dubochet, Frank, Henderson).",
          story: "<p>Net als bij röntgenstralen geldt: hoe kleiner de golflengte, hoe kleinere details je ziet. Versnelde elektronen gedragen zich als een golf met een veel kleinere golflengte dan fotonen (lichtdeeltjes). Daarom ziet een elektronenmicroscoop veel fijner dan een lichtmicroscoop. De Duitse fysicus <b>Ernst Ruska</b> redeneerde precies zo en bouwde in 1931 de eerste elektronenmicroscoop; in 1986 kreeg hij er de Nobelprijs Fysica voor.</p><p>Zo werkt het: een <b>electron gun</b> schiet een bundel elektronen door het staal. Sommige gaan er ongestoord door, andere worden verstrooid. Een systeem van magnetische lenzen vangt ze op en focust ze, eerst tot een diffractiepatroon en dan tot een beeld, dat je ziet met een <b>CCD camera</b> (een digitale camerachip) of op film. Net als X-ray levert EM uiteindelijk 3D-kaarten van elektronendichtheid.</p>",
          result: "Veel fijnere beelden dan met licht, tot 3D-dichtheidskaarten.",
          confuse: [{ with: "X-ray source: in-house and synchrotron", diff: "EM gebruikt elektronen uit een electron gun; X-ray gebruikt röntgenstralen op een kristal." }],
          exam: "Accelerated electrons have a much smaller wavelength than photons, so EM has a much better resolution than light microscopy; Ruska built the first electron microscope in 1931.",
          page: "../chapter_4/4.04_electron_microscopy.html"
        },
        {
          id: "temsem",
          name: "TEM, SEM and STEM",
          full: "Transmission / scanning / scanning transmission electron microscope",
          problem: "Welke soorten elektronenmicroscopen zijn er en wat kunnen ze?",
          short: "<b>TEM</b> (transmission): bundel <b>door</b> een dun object, op een fluorescerend scherm of CCD; tot <b>een miljoen keer</b> of meer, resolutie tot <b>0.1 nm</b> (atomen zichtbaar). <b>SEM</b> (scanning): een gefocuste bundel <b>scant</b> lijn per lijn over het oppervlak; tot <b>100 000 keer</b>, resolutie in de nanometers. <b>STEM</b>: beide, door een dun staal en scannend.",
          vs: "Hier: TEM = door het staal, 10⁶×, 0.1 nm. <b>SEM</b>: scant het oppervlak, 10⁵×, nanometers.",
          story: "<p>Er zijn drie soorten. Bij de <b>TEM</b>, de transmission electron microscope, schiet je de bundel door een dun object („transmission” = erdoorheen) en vang je hem op een fluorescerend scherm dat oplicht waar elektronen invallen, of met een CCD-camera. Een TEM vergroot tot een miljoen keer of meer, met een resolutie tot 0.1 nm: de atoomstructuur wordt zichtbaar.</p><p>Bij de <b>SEM</b>, de scanning electron microscope, beweegt een gefocuste bundel lijn per lijn over een rechthoekig stuk van het staal. Die vergroot tot 100 000 keer, met een resolutie in de nanometers. De <b>STEM</b> combineert beide: ze schiet door een dun staal én scant. Valkuil: TEM is de sterkere van de twee; verwissel de getallen niet.</p>",
          result: "TEM voor het fijnste detail, SEM voor oppervlakken.",
          confuse: [{ with: "Cryo-EM, 3D reconstruction and tomography", diff: "TEM/SEM/STEM zijn soorten toestellen; cryo-EM en tomografie zijn manieren om er 3D mee te maken." }],
          exam: "A TEM sends the beam through a thin object (up to a million times, 0.1 nm resolution); a SEM scans a focused beam across the specimen (up to 100 000 times, nanometre resolution).",
          page: "../chapter_4/4.04_electron_microscopy.html"
        },
        {
          id: "cryoem",
          name: "Cryo-EM, 3D reconstruction and tomography",
          full: "Electron cryomicroscopy",
          problem: "Hoe krijg je een 3D-structuur uit platte elektronenbeelden van moleculen in water?",
          short: "Bij <b>cryo-EM</b> bevries je het staal bliksemsnel als dunne film: water wordt glasachtig zonder ijskristallen, <b>vitrification</b>. Elk beeld is een <b>2D-projectie</b>; neem genoeg beelden uit <b>verschillende hoeken</b> en combineer ze tot een <b>3D reconstruction</b>. <b>Tomography</b> (tomos = snede): een <b>tomogram</b> is een 2D-beeld van een snede; cryotomografie = 3D TEM.",
          vs: "Hier: vitrificatie = glasachtig water, geen ijskristallen. <b>Flash-cooling</b> (X-ray): kristal bevriezen tegen stralingsschade.",
          story: "<p>Je wil een eiwitcomplex zien zoals het in water is. Bij <b>electron cryomicroscopy</b> bevries je het staal zo snel als een dunne film dat het water geen ijskristallen kan vormen: het wordt glasachtig. Dat heet <b>vitrification</b> (Latijn vitrum, glas). Voor de analyse kies je de beelden met de beste elektronenbelichting.</p><p>Elk beeld is een platte, 2D-projectie van het molecule, zoals een schaduw. Neem je genoeg beelden vanuit verschillende hoeken, dan kan de computer ze combineren tot één <b>3D reconstruction</b>. De meest gebruikte manier om met EM 3D-informatie te krijgen is <b>tomography</b> (Grieks tomos, snede): een <b>tomogram</b> is een 2D-beeld van één snede van een 3D-object, en elektronen-cryotomografie is eigenlijk 3D-TEM. Voor deze ontwikkeling kregen Dubochet, Frank en Henderson in 2017 de Nobelprijs Chemie. Voorbeeld uit de cursus: het Arp2/3-complex (7 subunits) dat vertakkingen maakt in actinefilamenten.</p>",
          result: "Een 3D-reconstructie van een complex in zijn natuurlijke, waterige toestand.",
          confuse: [{ with: "Data collection and the electron density map", diff: "flash-cooling beschermt een kristal tegen röntgenschade; vitrificatie houdt moleculen in glasachtig water voor EM." }],
          exam: "In cryo-EM the sample is frozen rapidly as a thin film (vitrification), and 2D images from many angles are combined into a 3D reconstruction; a tomogram is a 2D image of a section of a 3D object.",
          page: "../chapter_4/4.04_electron_microscopy.html"
        }
      ]
    },
    // ───────────────────────────── 7 STRUCTURAL GENOMICS ─────────────────────────────
    {
      id: "h7", n: 7, color: "#7d3c98",
      q: "Structural genomics: solving structures on an industrial scale, with DLS as sample check",
      qNl: "Structurele genomica: structuren op industriële schaal, met DLS als controle van het staal",
      nl: "Na de genoomprojecten waren er duizenden eiwitten zonder gekende vorm. Grote projecten bouwden een automatische pijplijn van gen tot structuur.",
      items: [
        {
          id: "sgprojects",
          name: "Structural genomics projects and the wwPDB",
          full: "Protein 3000, PSI-1, PSI-2",
          problem: "Waarom en hoe begon men structuren op grote schaal te bepalen?",
          short: "Volledige genomen gaven duizenden eiwitten zonder vorm. <b>Structural genomics</b> (SG) bepaalde structuren op grote schaal. De <b>wwPDB</b> bewaart experimentele structuren (&gt;180 000, gratis), als regel <b>geen berekende modellen</b>. <b>Protein 3000</b> (Japan, 2002–2007, doel ≥3000, vooral RIKEN). <b>PSI-1</b> (VS, 2000–2005): methodes. <b>PSI-2</b> (2005–2010): 4800 structuren, 4100 <b>unique</b> (&lt;30% identiek).",
          vs: "Hier: PSI-1 ontwikkelde vooral methodes. <b>PSI-2</b>: gebruikte die pijplijn, 4800 structuren tegen augustus 2010.",
          story: "<p>Toen de volledige genomen van mens, muis, fruitvlieg, gist, bacteriën en meer beschikbaar kwamen, stonden er plots duizenden eiwitten op papier zonder gekende vorm. Kristallografen, NMR-spectroscopisten en computationele biologen begonnen daarom structuren op grote schaal te bepalen, om een overzicht te krijgen van het „protein structure universe”: <b>structural genomics</b>. De structuren gaan naar de <b>wwPDB</b>, het centrale archief met meer dan 180 000 experimentele structuren, gratis te downloaden. Algemene regel: de PDB bevat geen berekende modellen.</p><p>De grote projecten: <b>Protein 3000</b> in Japan (2002–2007), met als doel minstens 3000 structuren, waarvan meer dan 2500 van RIKEN. In de VS het <b>PSI</b> (Protein Structure Initiative). <b>PSI-1</b> (2000–2005, ongeveer $270 miljoen) wilde vooral methodes ontwikkelen om het proces te stroomlijnen: ongeveer 1200 structuren, 700 uniek. <b>PSI-2</b> (2005–2010, $325 miljoen, 14 centra) gebruikte die pijplijn: tegen augustus 2010 4800 structuren, waarvan 4100 <b>unique</b>, dus minder dan 30% identiek aan wat al bekend was. Toen leverde PSI ook de meeste doelwitten voor CASP (hoofdstuk 9).</p>",
          result: "Duizenden nieuwe structuren en folds, en geautomatiseerde pijplijnen.",
          confuse: [{ with: "Impact and criticism of structural genomics", diff: "deze kaart zegt wat de projecten deden; die kaart wat ze opleverden en wat men erop aanmerkte." }],
          exam: "Structural genomics projects (Protein 3000, PSI-1, PSI-2) determined structures on a large scale; PSI-1 mainly developed methods, and the PDB as a rule contains no calculated models.",
          page: "../chapter_4/4.05_structural_genomics.html"
        },
        {
          id: "mdd",
          name: "MDD pipeline (NYSGRC case study)",
          full: "Mevalonate-5-diphosphate decarboxylase",
          problem: "Hoe ziet een structural genomics-pijplijn eruit, van gen tot structuur?",
          short: "Het NYSGRC koos <b>gisteiwitten zonder structurele info</b>. <b>MDD</b> (396 aa): tot expressie in <b>E. coli</b> met een N-terminale <b>6xHis</b>-tag → controle met <b>DLS</b> en <b>MALDI</b> → kristallisatie-screens → <b>selenomethionine</b> → opgelost met <b>MAD</b> → α/β-dimeer met diepe kloof, P-loop: een <b>novel fold</b> → met <b>MODPIPE</b> modellen voor verwante eiwitten.",
          vs: "Hier: één experimentele structuur (MDD) geeft via MODPIPE veel modellen. <b>PDB</b>: bewaart alleen de experimentele structuur.",
          story: "<p>Het New York-consortium (<b>NYSGRC</b>) begon met eiwitten van bakkersgist: een goed bestudeerd organisme met een volledig gekend genoom en veel genen met een menselijke tegenhanger. Hoe kies je doelwitten? Alle gisteiwitten gingen door automatische comparative modeling. Wie dicht genoeg bij een bekende PDB-structuur lag, viel af; de rest, zonder enige structurele info, waren de interessante doelwitten.</p><p>Het voorbeeld is <b>MDD</b>, een enzym van 396 aminozuren uit de route die sterolen zoals cholesterol bouwt. Het gen werd tot expressie gebracht in <b>E. coli</b>, met zes histidines aan het begin (een <b>6xHis</b>-tag). Het eiwit werd gecontroleerd met <b>DLS</b> en met <b>MALDI</b>-massaspectrometrie, dan door kristallisatie-screens gestuurd, gemaakt met <b>selenomethionine</b> en opgelost met <b>MAD</b>. Resultaat: een α/β-domein met een diepe kloof, een symmetrisch dimeer, een mogelijke ATP-bindende P-loop en een positief geladen plek voor het negatieve substraat. In 2000 leek het op niets in de PDB: een nieuwe fold. Met <b>MODPIPE</b> en MDD als sjabloon maakte men dan modellen voor alle verwante MDD's en enkele kinases. Eén experiment, veel modellen.</p>",
          result: "Een nieuwe structuur, en via homology modeling meteen een hele familie modellen.",
          uses: ["expression", "heavy", "crystal", "xsource"],
          confuse: [{ with: "Dynamic light scattering (DLS)", diff: "DLS is één controlestap in de pijplijn; de pijplijn is de hele weg van gen tot structuur." }],
          exam: "In the NYSGRC pipeline, yeast MDD was expressed in E. coli with a 6xHis tag, checked by DLS and MALDI, labelled with selenomethionine and solved by MAD, revealing a novel fold.",
          page: "../chapter_4/4.05_structural_genomics.html"
        },
        {
          id: "dls",
          name: "Dynamic light scattering (DLS)",
          full: "",
          problem: "Hoe weet je vooraf of een eiwitstaal geschikt is om te kristalliseren?",
          short: "<b>DLS</b> schijnt <b>laserlicht</b> door de oplossing en meet het licht dat de opgeloste macromoleculen <b>verstrooien</b>. Dat geeft de <b>hydrodynamic dimensions</b> (grootte in de vloeistof), de <b>polydispersity</b> (één of veel groottes) en <b>aggregation</b> (klonteren). <b>Monodisperse</b> = homogeen = goed voor kristallisatie. DLS geeft <b>geen structuur</b>.",
          vs: "Hier: DLS = laserlicht op een oplossing, controle van het staal. <b>X-ray diffraction</b>: röntgenstralen op een kristal, geeft de structuur.",
          story: "<p>Kristalliseren kost weken. Voor je eraan begint, wil je weten of je eiwitstaal wel deugt: zijn alle moleculen gelijk en los van elkaar, of klonteren ze samen? Daarvoor is er <b>dynamic light scattering</b>. Je schijnt laserlicht door de oplossing, de opgeloste macromoleculen verstrooien dat licht, en DLS meet het verstrooide licht.</p><p>Daaruit haal je drie dingen: de <b>hydrodynamic dimensions</b> (hoe groot de moleculen zijn terwijl ze door de vloeistof bewegen), de <b>polydispersity</b> (hebben de deeltjes één grootte of veel verschillende) en <b>aggregation</b> (plakken ze samen tot klonten). Een <b>monodisperse</b>, homogene oplossing met één grootte is goed nieuws voor kristallisatie; een <b>polydisperse</b>, heterogene oplossing niet. DLS geeft dus geen structuur: het zegt of het staal de moeite waard is. Dit is examenvraag 13.</p>",
          result: "Een snelle check: één grootte (monodispers) betekent een geschikt staal.",
          uses: [],
          confuse: [{ with: "Diffraction and Bragg's law", diff: "DLS gebruikt laserlicht op een oplossing en geeft grootte en klonters; X-ray gebruikt röntgenstralen op een kristal en geeft de structuur." }],
          exam: "Dynamic light scattering measures laser light scattered by dissolved macromolecules to obtain their hydrodynamic size, polydispersity and aggregation, to judge whether a sample is suitable for crystallization.",
          page: "../chapter_4/4.05_structural_genomics.html"
        },
        {
          id: "sgimpact",
          name: "Impact and criticism of structural genomics",
          full: "",
          problem: "Wat leverde structural genomics op, en wat vond men ervan?",
          short: "<b>Impact</b> (2006): ongeveer <b>2/3</b> van alle SG-data kwam van PSI-centra; <b>20%</b> nieuwe Pfam-families (tegen 5% buiten SG) en <b>16%</b> nieuwe SCOP-folds en superfamilies (tegen 4%). <b>Kritiek</b>: de PDB-coördinaten wegen niet op tegen de kost (ongeveer <b>$600 miljoen</b>), en structuren alleen geven te weinig <b>functionele</b> informatie.",
          vs: "Hier: kritiek = te duur en te weinig info over functie. <b>Impact</b>: veel nieuwe families en folds.",
          story: "<p>Was het de moeite waard? Eerst de cijfers voor de impact (2006). Ongeveer twee derde van alle structural genomics-data ter wereld kwam van PSI-centra. Ze leverden 20% nieuwe Pfam-families (Pfam is een databank van eiwitfamilies), tegenover 5% van gewoon onderzoek, en 16% nieuwe SCOP-folds en superfamilies (SCOP is een classificatie van structuren, hoofdstuk 5), tegenover 4%.</p><p>Toch was er kritiek. Volgens de structuurbiologische gemeenschap woog het hoofdresultaat, PDB-structuren met coördinaten, niet op tegen de kost van ongeveer $600 miljoen. En een structuur alleen zegt niet genoeg over wat een eiwit doet. Dat laatste is precies het probleem van hoofdstuk 7: functie afleiden uit structuur.</p>",
          result: "Veel nieuwe folds, maar duur en met weinig functionele info.",
          confuse: [{ with: "Structural genomics projects and the wwPDB", diff: "die kaart beschrijft de projecten; deze kaart weegt hun resultaat af." }],
          exam: "Structural genomics delivered many new Pfam families and SCOP folds, but was criticised because the cost (about $600 million) outweighed the coordinates and structures alone give too little functional information.",
          page: "../chapter_4/4.05_structural_genomics.html"
        }
      ]
    }
  ]
};
