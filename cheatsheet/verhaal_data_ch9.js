// Chapter 9 – story data for the "Verhalen" page: the databases of predicted structures (box T) apart from the prediction methods.
// Sources: chapter_9/9.01–9.05 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 9,
  title: "Structure prediction",
  big: "How do you get a 3D structure from the sequence alone, how far can you trust it, and what about proteins without a fixed shape?",
  bigNl: "Hoe krijg je een 3D-structuur uit de sequentie alleen, hoeveel kan je ze vertrouwen, en wat met eiwitten zonder vaste vorm?",
  intro: "<p>Experimenten (hoofdstuk 4) lukken niet voor elk eiwit. Hoofdstuk 9 voorspelt de structuur uit de sequentie. Bovenaan staan de <b>databanken</b> waar voorspelde modellen en wanorde-gegevens bewaard worden; de PDB bevat géén berekende modellen.</p><p>Dan de methodes. Eerst welke aanpak wanneer, en hoe ze blind getest worden in <b>CASP</b>. Dan de eenvoudigste versie: voorspelling in <b>1D</b> (examenvraag 11). Dan de drie klassieke routes: <b>homology modelling</b> in zeven stappen, <b>fold recognition</b> en <b>ab initio</b>. Dan de doorbraak met deep learning: <b>AlphaFold</b>, met zijn scores <b>pLDDT</b> en <b>PAE</b>, en de andere AI-methodes. Ten slotte de grote uitzondering op „structuur bepaalt functie”: <b>intrinsically disordered proteins</b> (examenvraag 12).</p>",
  resultLabel: "Wat je krijgt",
  mapLabel: "De methodes: elke bak beantwoordt één vraag, met de databanken hierboven",
  usesLabel: "Bewaard in",
  // ───────────────────────────── T DATABASES ─────────────────────────────
  tools: {
    id: "tools", n: "T", color: "#4a5568",
    q: "Databases of predicted models and of disorder (the PDB holds no models)",
    qNl: "Databanken van voorspelde modellen en van wanorde (de PDB bevat geen modellen)",
    nl: "Voorspelde structuren staan niet in de PDB. Deze databanken bewaren modellen en gegevens over wanorde.",
    items: [
      {
        id: "modeldb",
        name: "SWISS-MODEL repository and MODBASE",
        full: "",
        problem: "Waar worden homologiemodellen bewaard, als de PDB ze niet opneemt?",
        short: "De <b>PDB</b> bevat <b>geen berekende modellen</b>, alleen experimentele structuren. Homologiemodellen staan in twee publieke databanken: de <b>SWISS-MODEL repository</b> en <b>MODBASE</b>. Dit is precies examenvraag 12C.",
        vs: "Hier: SWISS-MODEL repository = bewaarde modellen. <b>SWISS-MODEL</b> (server): de tool die modellen bouwt.",
        story: "<p>Een valkuil op het examen: de PDB neemt geen berekende modellen op, alleen structuren uit experimenten (hoofdstuk 5). Wie een homologiemodel zoekt, moet elders kijken.</p><p>De cursus noemt twee publieke opslagplaatsen voor homologiemodellen: de <b>SWISS-MODEL repository</b> en <b>MODBASE</b>. Het voorbeeldexamen vraagt letterlijk naar „een databank waarin homologiemodellen bewaard worden”.</p>",
        result: "Twee plaatsen om kant-en-klare homologiemodellen te vinden.",
        confuse: [{ with: "AlphaFold Protein Structure Database", diff: "die bewaart AlphaFold-voorspellingen; deze twee bewaren homologiemodellen." }],
        exam: "The PDB does not include calculated models; homology models are stored in the SWISS-MODEL repository and MODBASE.",
        page: "../chapter_9/9.02_homology_modeling.html"
      },
      {
        id: "afdb",
        name: "AlphaFold Protein Structure Database",
        full: "",
        problem: "Waar vind je de voorspellingen van AlphaFold en de andere AI-methodes?",
        short: "AlphaFold-voorspellingen staan in de <b>AlphaFold Protein Structure Database</b> bij <b>EMBL-EBI</b>; daarnaast AlphaFold Colab, de v2-code op GitHub en de <b>AlphaFold Server</b> (AlphaFold 3). ESMFold: de <b>ESM Metagenomic Atlas</b> (nov. 2022, ~600 miljoen structuren, &gt;225 miljoen betrouwbaar, +150 miljoen in 2023). RoseTTAFold en Cfold: GitHub.",
        vs: "Hier: AlphaFold DB = voorspellingen van AlphaFold. <b>ESM Metagenomic Atlas</b>: voorspellingen van ESMFold voor metagenomische eiwitten.",
        story: "<p>De cursus (Tabel 9.4) zegt waar je de AI-methodes vindt. Voor AlphaFold: de <b>AlphaFold Protein Structure Database</b> bij EMBL-EBI (het European Bioinformatics Institute, ook thuis van PDBsum en PDBe), AlphaFold Colab (Google's online notebooks), het AlphaFold v2-model op GitHub, en de nieuwste <b>AlphaFold Server</b> voor AlphaFold 3.</p><p>Voor ESMFold is er de <b>ESM Metagenomic Atlas</b> (november 2022): een open atlas van ongeveer 600 miljoen voorspelde structuren van metagenomische eiwitten (uit DNA dat rechtstreeks uit de omgeving gehaald werd, zoals bodem of zeewater), waarvan meer dan 225 miljoen met hoge betrouwbaarheid; in maart 2023 kwamen er nog 150 miljoen bij. RoseTTAFold en Cfold staan op GitHub.</p>",
        result: "Honderden miljoenen voorspelde structuren, klaar om te bekijken.",
        confuse: [{ with: "SWISS-MODEL repository and MODBASE", diff: "die bewaren homologiemodellen; deze databanken AI-voorspellingen." }],
        exam: "AlphaFold predictions are in the AlphaFold Protein Structure Database at EMBL-EBI, and the ESM Metagenomic Atlas holds about 600 million ESMFold-predicted structures.",
        page: "../chapter_9/9.04_alphafold_and_ai.html"
      },
      {
        id: "disdb",
        name: "DisProt, D²P² and MobiDB",
        full: "",
        problem: "Welke databanken verzamelen gegevens over ongeordende eiwitten?",
        short: "<b>DisProt</b>: kleiner, ongeveer <b>1 700</b> ongeordende eiwitten, regio's <b>manueel gecureerd</b> uit de literatuur. <b>D²P²</b> (Database of Disordered Protein Predictions): vooraf berekende voorspellingen voor ongeveer <b>10,4 miljoen</b> eiwitten uit meer dan <b>1 700 genomen</b>. <b>MobiDB 4</b>: voorspellingen en annotaties, combineert tools; eigen voorspeller <b>MobiDB-lite</b>.",
        vs: "Hier: DisProt = 1 700 eiwitten, gecureerd. <b>D²P²</b>: 10,4 miljoen eiwitten uit 1 700 genomen, voorspeld.",
        story: "<p>Drie databanken voor ongeordende eiwitten. <b>DisProt</b> is de kleinere: ongeveer 1 700 ongeordende eiwitten, waarvan de ongeordende regio's met de hand uit de literatuur nagekeken zijn.</p><p><b>D²P²</b>, de Database of Disordered Protein Predictions, is een gemeenschapsbron met vooraf berekende voorspellingen voor ongeveer 10 400 000 eiwitten uit meer dan 1 700 genomen. Let op: het getal 1 700 komt twee keer voor, voor verschillende dingen. <b>MobiDB</b> geeft voorspellingen en annotaties voor IDPs; MobiDB 4 combineert de resultaten van meerdere tools (zoals DisEMBL, GlobPlot, IUPred) met extra info, en zijn eigen voorspellingen komen van <b>MobiDB-lite</b>, beschikbaar als Docker-container en Python-pakket. Dit is examenvraag 12.</p>",
        result: "Gecureerde en voorspelde wanorde-gegevens.",
        confuse: [{ with: "Disorder predictors", diff: "de voorspellers berekenen wanorde uit een sequentie; deze databanken bewaren de resultaten." }],
        exam: "DisProt holds about 1 700 manually curated disordered proteins, D²P² pre-computed predictions for about 10.4 million proteins from over 1 700 genomes, and MobiDB integrates several predictors.",
        page: "../chapter_9/9.05_disordered_proteins.html"
      }
    ]
  },
  hangers: [
    // ───────────────────────────── 1 APPROACH + CASP ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "Which approach when, and how are prediction methods tested blind (CASP, CAFASP, CAPRI)?",
      qNl: "Welke aanpak wanneer, en hoe worden voorspellingsmethodes blind getest (CASP, CAFASP, CAPRI)?",
      nl: "Wat je over je sequentie weet, beslist de methode. Welke methode het best is, test men op structuren die nog niemand zag.",
      items: [
        {
          id: "whichapproach",
          name: "Which approach when?",
          full: "",
          problem: "Welke voorspellingsmethode kies je voor een nieuwe sequentie?",
          short: "Bestaan er <b>homologe structuren</b> in de PDB: <b>comparative of homology modelling</b>. Neemt de sequentie een <b>bestaande fold</b> aan, welke past best: <b>fold recognition</b>. <b>Geen informatie</b>: <b>ab initio</b> (Latijn: van bij het begin). De laatste jaren: <b>AlphaFold</b> en gelijkaardige methodes met <b>deep learning</b>.",
          vs: "Hier: homology modelling = er is een homologe structuur. <b>Fold recognition</b>: geen sequentiegelijkenis, wel een bekende fold.",
          story: "<p>Je hebt een eiwitsequentie, een rij letters (1D). Je wil de 3D-structuur, inclusief het soort fold. Is het een nieuwe fold of een bestaande? Het antwoord beslist de methode.</p><p>Bestaan er homologe structuren in de PDB, dan gebruik je <b>comparative</b> of <b>homology modelling</b> (bak 3). Neemt de sequentie een bestaande fold aan en is de vraag welke het best past, dan is het <b>fold recognition</b>. Is er geen informatie, dan <b>ab initio</b>-voorspelling (bak 4). De laatste jaren heeft <b>AlphaFold</b>, met <b>deep learning</b> (neurale netwerken met veel lagen), de stand van de techniek verder gebracht dan deze klassieke routes (bak 5).</p>",
          result: "De juiste route voor jouw sequentie.",
          confuse: [{ with: "Homology modelling: idea and safe zone", diff: "die kaart legt de eerste route uit; deze kiest tussen de routes." }],
          exam: "With homologous structures in the PDB use homology modelling; for an existing fold use fold recognition; with no information use ab initio; recently AlphaFold uses deep learning.",
          page: "../chapter_9/9.01_casp_and_1d_prediction.html"
        },
        {
          id: "casp",
          name: "CASP, CAFASP and CAPRI",
          full: "Critical Assessment of (Fully Automated) Structure Prediction; Critical Assessment of PRediction of Interactions",
          problem: "Hoe weet je welke voorspellingsmethode het best werkt?",
          short: "Een onafhankelijke groep verzamelt <b>targets</b>: X-ray- en NMR-structuren die bepaald maar <b>nog niet gepubliceerd</b> zijn. Groepen voorspellen uit de sequentie; men vergelijkt kwantitatief; bespreking op de tweejaarlijkse <b>Asilomar</b>-meeting. <b>CASP</b>: 3D-structuur van losse eiwitten. <b>CAFASP</b>: idem, <b>automatische servers</b>, korte tijd. <b>CAPRI</b>: <b>docking</b> van complexen, vertrekt van 3D-structuren.",
          vs: "Hier: CASP vertrekt van een sequentie, test vouwing. <b>CAPRI</b>: vertrekt van 3D-structuren van de partners, test docking.",
          story: "<p>Welke methode is het best? Test ze op eiwitten waarvan nog niemand de structuur zag. Een onafhankelijke groep verzamelt maanden op voorhand targets: sequenties van X-ray- en NMR-structuren die al bepaald maar nog niet gepubliceerd zijn, of waarvan de bepaling binnenkort verwacht wordt. De groepen voorspellen de 3D-structuur uit de sequentie en sturen hun resultaat naar een server. De voorspellingen worden onafhankelijk en met getallen vergeleken met de echte structuren, en besproken op de tweejaarlijkse Asilomar-meeting (predictioncenter.org).</p><p>Drie varianten. <b>CASP</b> test de voorspelling van de 3D-structuur van losse eiwitten; onderzoeksgroepen krijgen meer tijd. <b>CAFASP</b> doet hetzelfde, maar verzamelt de voorspellingen automatisch van geregistreerde servers, binnen korte tijd. <b>CAPRI</b> test docking-algoritmes die de structuur van eiwit-eiwitcomplexen voorspellen (hoofdstuk 8); het volgt het CASP-model maar vertrekt van de 3D-structuren van de losse eiwitten.</p>",
          result: "Een eerlijke, blinde rangschikking van methodes.",
          confuse: [{ with: "AlphaFold history and CASP", diff: "deze kaart legt de wedstrijd uit; die kaart hoe AlphaFold ze won." }],
          exam: "CASP blindly tests structure prediction on unpublished X-ray and NMR structures, CAFASP does the same for fully automated servers, and CAPRI tests docking of protein complexes starting from 3D structures.",
          page: "../chapter_9/9.01_casp_and_1d_prediction.html"
        }
      ]
    },
    // ───────────────────────────── 2 1D ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "Prediction in 1D: secondary structure, solvent accessibility and transmembrane helices",
      qNl: "Voorspelling in 1D: secundaire structuur, toegankelijkheid voor water en transmembraanhelices",
      nl: "Een extreme vereenvoudiging: de 3D-structuur wordt een rij symbolen, één per residu. Nauwkeurig en belangrijk. Examenvraag 11 vraagt de drie methodes.",
      items: [
        {
          id: "ssp",
          name: "Secondary structure prediction",
          full: "",
          problem: "Hoe voorspel je per residu of het in een helix, een streng of geen van beide zit?",
          short: "<b>Prediction in 1D</b> projecteert 3D op een <b>string</b>, één symbool per residu. Opeenvolgende residuen hebben voorkeur voor bepaalde secundaire structuren, dus is het een <b>pattern classification</b>-probleem: helix, streng of geen van beide. Doorbraak: <b>PSI-BLAST</b> en <b>Hidden Markov Models</b>. Tools: <b>PredictProtein</b>, <b>PSIPRED</b>, <b>JPred4</b>, <b>SSPro</b>, <b>JUFO</b>.",
          vs: "Hier: secundaire structuur = helix, streng of lus per residu. <b>Solvent accessibility</b>: begraven of blootgesteld per residu.",
          story: "<p>Structuurvoorspelling in 1D is een extreme vereenvoudiging: de 3D-structuur wordt geprojecteerd op een rij symbolen, één per residu, bv. H voor helix of S voor sheet, of een getal voor de toegankelijkheid. De cursus onderscheidt drie methodes: secundaire structuur, toegankelijkheid voor water en transmembraanhelices.</p><p>Bij <b>secondary structure prediction</b> is het idee: stukken van opeenvolgende residuen hebben een voorkeur voor bepaalde secundaire structuren. Het wordt dus een probleem van patroonclassificatie: zit elk residu in een helix, een streng of geen van beide? Een schijnbare tegenstrijdigheid: ongeveer 67 van 100 residuen kan je vervangen zonder dat de structuur verandert, maar soms destabiliseren enkele vervangingen ze. De verklaring: de evolutie heeft alle „neutrale” mutaties al verkend, dus de variatie tussen verwante sequenties toont wat onschuldig is. De doorbraak kwam met PSI-BLAST en Hidden Markov Models. Tools: PredictProtein, PSIPRED, JPred4, SSPro en JUFO.</p>",
          result: "Per residu een letter: helix, streng of lus.",
          confuse: [{ with: "Solvent accessibility prediction", diff: "beide geven één symbool per residu; dit voorspelt de secundaire structuur, dat begraven of blootgesteld." }],
          exam: "Secondary structure prediction is a pattern classification problem assigning each residue to helix, strand or neither; PSI-BLAST and HMMs were the breakthrough, with tools such as PSIPRED and JPred4.",
          page: "../chapter_9/9.01_casp_and_1d_prediction.html"
        },
        {
          id: "sap",
          name: "Solvent accessibility prediction",
          full: "",
          problem: "Hoe voorspel je of een residu binnenin of aan het oppervlak zit?",
          short: "Ken je de secundaire-structuurstukken, dan probeer je ze in 3D te passen; de voorspelde <b>solvent accessibility</b> helpt de oplossingen beoordelen. Eenvoudigst: twee toestanden, <b>buried</b> (binnenin) of <b>exposed</b> (aan het oppervlak). Klassieke methode: <b>hydrophobicity</b>. Meten: rol een <b>watermolecule als bal</b> over het oppervlak.",
          vs: "Hier: buried = binnenin, vaak hydrofoob. <b>Exposed</b>: aan het oppervlak, bereikbaar voor water.",
          story: "<p>Het idee: als je de stukken secundaire structuur nauwkeurig kon voorspellen, kon je de hele 3D-structuur voorspellen door de verschillende manieren te proberen om die stukken in de ruimte te passen. Een criterium om die oplossingen te beoordelen is de voorspelde <b>solvent accessibility</b>: kan het water (het solvent) dat residu bereiken?</p><p>In de eenvoudigste vorm zijn er twee toestanden: <b>buried</b>, binnenin de structuur, of <b>exposed</b>, aan het oppervlak. De klassieke methode steunt op hydrofobiciteit: waterschuwe residuen zitten meestal binnenin, waterminnende aan het oppervlak. Toegankelijkheid meet je door een watermolecule, getekend als een bal, over het eiwitoppervlak te rollen: wat de bal raakt, is toegankelijk.</p>",
          result: "Per residu: begraven of blootgesteld.",
          confuse: [{ with: "Secondary structure prediction", diff: "dit voorspelt de ligging tegenover water; dat het soort secundaire structuur." }],
          exam: "Solvent accessibility prediction classifies residues as buried or exposed, classically based on hydrophobicity; accessibility is measured by rolling a water ball over the surface.",
          page: "../chapter_9/9.01_casp_and_1d_prediction.html"
        },
        {
          id: "tmp",
          name: "Transmembrane helix prediction",
          full: "",
          problem: "Hoe voorspel je welke stukken van een membraaneiwit door het membraan gaan?",
          short: "<b>TM</b>-eiwitten kristalliseren niet en zijn moeilijk voor NMR. Twee klassen: α-helices of <b>β-barrels</b>; nauwkeurigheid bijna <b>80%</b>. Vier observaties: TM-helices <b>niet-polair</b>, <b>12–35</b> residuen (meestal ~20); lussen ertussen <b>&lt;60</b>; <b>positive-inside rule</b> (meer Arg en Lys binnenin); lange regio's (&gt;60) andere samenstelling. Tools: <b>TMHMM2</b>, <b>Phobius</b>, <b>DeepTMHMM</b>, <b>BOCTOPUS</b>…",
          vs: "Hier: positive-inside = Arg en Lys aan de cytoplasmakant. <b>Lengte en polariteit</b>: helix 12–35 residuen, niet-polair.",
          story: "<p>Transmembraaneiwitten gaan door het membraan, de vetlaag rond een cel. Voor experimenten blijven ze een grote uitdaging: ze kristalliseren niet en zijn ook moeilijk voor NMR, dus voorspelling is waardevol. Er zijn twee grote klassen: eiwitten met α-helices door het membraan, en eiwitten die poriën vormen met β-strengen (β-barrels). De nieuwste algoritmes halen bijna 80% nauwkeurigheid voor beide (Tsirigos et al., 2018).</p><p>Vier observaties helpen TM-helices voorspellen. Ze zijn meestal niet-polair en 12 tot 35 residuen lang, typisch ongeveer 20. De gebieden ertussen zijn meestal korter dan 60 residuen. De <b>positive-inside rule</b>: de positief geladen aminozuren arginine en lysine zitten vooral aan de binnenkant (de cytoplasmakant); dat toont hoe het eiwit in het membraan zit (Nilsson en von Heijne, 1990). En lange regio's van meer dan 60 aminozuren hebben een andere samenstelling. Tools: TMHMM2 en MEMSAT3 (α-helicaal), Phobius, MEMSAT-SVM, TOPCONS2 en DeepTMHMM (met signaalpeptide), PRED-TMBB2 en BOCTOPUS (β-barrels).</p>",
          result: "Een kaart van de membraanstukken en hoe het eiwit in het membraan zit.",
          confuse: [{ with: "Solvent accessibility prediction", diff: "beide zijn 1D-methodes; dit gaat over membraanstukken, dat over water." }],
          exam: "TM helices are mostly non-polar and 12–35 residues long (typically ~20), loops between them are shorter than 60 residues, and the positive-inside rule places Arg and Lys on the cytoplasmic side.",
          page: "../chapter_9/9.01_casp_and_1d_prediction.html"
        }
      ]
    },
    // ───────────────────────────── 3 HOMOLOGY ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "Homology modelling: copy a known template and adjust it in seven steps",
      qNl: "Homologiemodellering: kopieer een gekende mal en pas ze aan in zeven stappen",
      nl: "De eenvoudigste en meest gebruikte route. Het werkt omdat structuur trager verandert dan sequentie.",
      items: [
        {
          id: "homidea",
          name: "Homology modelling: idea and safe zone",
          full: "",
          problem: "Wanneer mag je de structuur van een gelijkaardig eiwit kopiëren?",
          short: "Twee observaties: de <b>sequentie bepaalt de structuur</b>, en <b>structuur verandert trager dan sequentie</b>. Je <b>target</b> kopieert de structuur van een <b>template</b>. Figuur 9.3: % identiteit tegen aantal uitgelijnde residuen; boven de curve de <b>safe homology modelling zone</b>, eronder de <b>twilight zone</b>. Voorbeeld: 150 residuen met 50% identiteit = veilig.",
          vs: "Hier: safe zone = boven de curve, betrouwbaar. <b>Twilight zone</b>: eronder, niet meer veilig.",
          story: "<p>Het doel van modelleren is een structuur zo nauwkeurig als een experiment voorspellen, zodat je het model kan gebruiken voor interacties, geneesmiddelontwerp of functie. Twee observaties maken homologiemodellering mogelijk. De structuur van een eiwit wordt eenduidig bepaald door zijn aminozuursequentie. En tijdens de evolutie is de 3D-structuur stabieler dan de sequentie: gelijkaardige sequenties hebben een gelijkaardige structuur, en zelfs verre verwanten hebben nog een gelijkaardige fold.</p><p>Je eiwit is het <b>target</b>; het eiwit met gekende structuur waarvan je kopieert is het <b>template</b>. Hoe gelijk moet het zijn? Figuur 9.3 zet het percentage identieke residuen uit tegen het aantal uitgelijnde residuen. Boven de curve ligt de veilige zone; eronder de <b>twilight zone</b>. <em>(Achtergrond, niet te kennen.)</em> Daar kan de uitlijning puur toeval zijn. Met weinig uitgelijnde residuen heb je een hoge identiteit nodig; bij lange uitlijningen vlakt de curve af rond 20–25%. Voorbeeld: target A (150 aminozuren) matcht een stuk van 150 van template B met 50% identiteit: veilig. Je muteert in de computer de verschillende aminozuren, en je hebt een model.</p>",
          result: "Een beslissing of homologiemodellering kan, en een eerste model.",
          uses: ["modeldb"],
          confuse: [{ with: "Fold recognition", diff: "homologiemodellering vraagt duidelijke sequentiegelijkenis; fold recognition werkt zonder." }],
          exam: "Homology modelling works because sequence determines structure and structure evolves more slowly than sequence; templates above the curve of Figure 9.3 lie in the safe zone, below it in the twilight zone.",
          page: "../chapter_9/9.02_homology_modeling.html"
        },
        {
          id: "align",
          name: "Steps 1–2: template and alignment",
          full: "",
          problem: "Hoe vind je een template en krijg je de uitlijning juist?",
          short: "<b>Stap 1</b>: zoek met <b>BLAST</b> tegen de PDB. Een <b>residue exchange matrix</b> geeft de score per aminozuurpaar; de <b>alignment matrix</b> heeft de twee sequenties als assen, uitlijnen = beste pad. <b>Stap 2</b>: corrigeer met een <b>MSA</b> en een <b>PSSM</b>: Ala → Glu is in de kern onwaarschijnlijk, aan het oppervlak normaal.",
          vs: "Hier: exchange matrix = 20 × 20, één tabel voor alles. <b>Alignment matrix</b>: de twee sequenties als assen, zoek het beste pad.",
          story: "<p>Er zijn zeven stappen: template en uitlijning, correctie van de uitlijning, ruggengraat, lussen, zijketens, optimalisatie en validatie. In stap 1 zoek je met BLAST je target tegen alle sequenties met gekende structuur in de PDB. Twee matrices: de <b>residue exchange matrix</b>, een tabel van 20 × 20 die zegt hoe waarschijnlijk twee aminozuren tegenover elkaar horen (de diagonaal scoort het hoogst), en de <b>alignment matrix</b>, met de twee sequenties als assen, waarin uitlijnen neerkomt op het beste pad van linksboven naar rechtsonder. <em>(Achtergrond, niet te kennen.)</em> Voor een informaticus: dit is het dynamic-programming-grid.</p><p>In stap 2 corrigeer je. Bij lage identiteit helpen andere homologe sequenties: kan C makkelijk met A en met B uitgelijnd worden, dan weet je via C hoe A en B liggen. Dat is de kracht van een MSA (Clustal Omega, MUSCLE). De context telt: Ala → Glu scoort 0 in de matrix, maar in de hydrofobe kern is het heel onwaarschijnlijk en aan het oppervlak normaal. Uit een MSA haal je een <b>PSSM</b> (profiel) met een aparte scorekolom per positie; het template is het ideale profiel. De uitlijning met de hoogste score is niet altijd juist: in Figuur 9.6 laat ze een gat van 7.5 Å, een andere slechts 1.3 Å.</p>",
          result: "Een uitlijning van target op template die ook in 3D klopt.",
          confuse: [{ with: "Steps 3–7: backbone, loops, side chains, optimization, validation", diff: "stap 1–2 maken de uitlijning; stap 3–7 bouwen en controleren het model." }],
          exam: "The residue exchange matrix is a 20 × 20 table scoring amino-acid pairs, the alignment matrix has the two sequences as axes, and MSAs and profiles correct the alignment using context such as core versus surface.",
          page: "../chapter_9/9.02_homology_modeling.html"
        },
        {
          id: "build",
          name: "Steps 3–7: backbone, loops, side chains, optimization, validation",
          full: "",
          problem: "Hoe bouw je van de uitlijning een volledig, gecontroleerd 3D-model?",
          short: "<b>3</b> Kopieer de coördinaten; bij een ander aminozuur alleen de <b>ruggengraat</b>. <b>4</b> Gaten naar <b>lussen</b>: <b>knowledge based</b> of <b>energy based</b> (<b>Sphinx</b> combineert). <b>5</b> Zijketens uit <b>rotamer libraries</b>; kern goed, oppervlak slecht. <b>6</b> <b>Iteratief</b> optimaliseren tot convergentie. <b>7</b> Valideren: &gt;90% ≈ kristal, 50–90% ≤1.5 Å, &lt;25% grote fouten.",
          vs: "Hier: knowledge based = kopieer een gekende lus uit de PDB. <b>Energy based</b>: zoek de lus met de laagste energie.",
          story: "<p>Stap 3: voor het grootste deel van het model kopieer je de coördinaten van de uitgelijnde template-residuen; bij een ander aminozuur alleen de ruggengraat (N, Cα, C, O). Stap 4: gaten in de uitlijning (deleties en inserties) verschuif je naar lussen, want in helices en strengen zijn ze bijna onmogelijk. Lussen zijn moeilijk: <b>knowledge based</b> zoek je in de PDB een lus met het juiste aantal residuen en passende eindpunten; <b>energy based</b> beoordeelt een energiefunctie elke lus. Korte lussen (5–8) lukken redelijk; <b>Sphinx</b> combineert beide.</p><p>Stap 5: zijketens kiezen uit voorkeursvormen (<b>rotamers</b>) uit bibliotheken van X-ray-structuren. Onder 35% identiteit verschillen de rotameren in ongeveer 45% van de gevallen. De zoekruimte is enorm (5¹⁰⁰ voor 100 residuen); de ruggengraat beperkt ze (backbone-dependent en position-specific libraries). Kern nauwkeurig, oppervlak veel minder. Stap 6: kip-en-ei (rotameren hangen af van de ruggengraat en omgekeerd), dus iteratief tot er niets meer verandert. Stap 7: elk model heeft fouten. Boven 90% identiteit vergelijkbaar met een kristalstructuur; 50–90% RMS-fout tot 1.5 Å; onder 25% vaak grote fouten, de uitlijning is de bottleneck. Fouten in het template worden meegekopieerd. Valideer met PROCHECK en de Ramachandran plot (hoofdstuk 6). Tools: <b>SWISS-MODEL</b> (volledig automatisch, Expasy) en <b>MODELLER</b> (meer controle).</p>",
          result: "Een volledig 3D-model met een idee van zijn nauwkeurigheid.",
          uses: ["modeldb"],
          confuse: [{ with: "Steps 1–2: template and alignment", diff: "die stappen maken de uitlijning; deze bouwen en controleren het model." }],
          exam: "Insertions and deletions are moved to loops, modelled knowledge-based or energy-based; side chains come from rotamer libraries; above 90% identity a model is comparable to a crystal structure, below 25% errors are often very large.",
          page: "../chapter_9/9.02_homology_modeling.html"
        }
      ]
    },
    // ───────────────────────────── 4 FOLD REC + AB INITIO ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "No similar sequence: fold recognition (threading) and ab initio (ROSETTA)",
      qNl: "Geen gelijkaardige sequentie: fold recognition (threading) en ab initio (ROSETTA)",
      nl: "Homologiemodellering vraagt een template met duidelijke sequentiegelijkenis. Vaak is er geen; deze twee methodes vullen dat gat.",
      items: [
        {
          id: "foldrec",
          name: "Fold recognition",
          full: "",
          problem: "Welke gekende fold past bij mijn sequentie, zonder sequentiegelijkenis?",
          short: "Ook <b>inverse folding problem</b> of <b>threading</b>: welke gekende structuur past bij deze sequentie? Werkt vaak: meer dan de helft van de „nieuwe” eiwitten heeft een gekende fold; ongeveer <b>100 folds</b> dekken de helft van de superfamilies; de <b>TIM fold</b> in &gt;20 superfamilies. Servers: <b>Phyre2</b>, <b>MUSTER</b>, <b>GenTHREADER</b>, <b>pDomTHREADER</b>.",
          vs: "Hier: biologische kijk = homologiedetectie. <b>Fysische kijk</b>: laagste vrije energie, energieberekening (threading).",
          story: "<p>Je hebt een nieuwe sequentie zonder duidelijk gelijkaardige sequentie met gekende structuur. De structuur rechtstreeks uit de fysica voorspellen is nog te moeilijk. Dus stel je een makkelijkere vraag: welke gekende fold neemt deze sequentie waarschijnlijk aan? Het probleem had drie namen: het <b>inverse folding problem</b>, <b>threading</b> (je „rijgt” de sequentie door elke gekende structuur en scoort hoe goed ze past) en fold recognition.</p><p>Het werkt verrassend vaak: meer dan de helft van de nieuw opgeloste eiwitten zonder gekende gelijkenis blijkt een bekende fold te hebben. De TIM fold zit in meer dan 20 superfamilies die niet-verwant leken; ongeveer 100 folds dekken de helft van alle superfamilies. Waarom delen niet-verwante eiwitten folds? Vier verklaringen: divergente evolutie (toch verwant), convergente evolutie, een beperkt aantal folds, of een foute analyse (SCOP, CATH en Dali/FSSP zijn het maar 60% eens). Fold recognition is vooral nuttig bij divergentie, omdat de functie dan deels bewaard is. Twee kijken: de <b>biologische</b> (verre verwantschap, homologiedetectie) en de <b>fysische</b> (de natieve vorm heeft de laagste vrije energie, energieberekening). Servers: Phyre2, MUSTER, GenTHREADER en pDomTHREADER.</p>",
          result: "De waarschijnlijke fold, ook zonder sequentiegelijkenis.",
          confuse: [{ with: "Ab initio and ROSETTA", diff: "fold recognition zoekt een gekende fold; ab initio bouwt zonder template." }],
          exam: "Fold recognition (the inverse folding problem, threading) finds which known fold a sequence adopts without sequence similarity; servers include Phyre2, MUSTER and GenTHREADER.",
          page: "../chapter_9/9.03_fold_recognition_ab_initio.html"
        },
        {
          id: "abinitio",
          name: "Ab initio and ROSETTA",
          full: "",
          problem: "Hoe bouw je een structuur uit de sequentie alleen, zonder template?",
          short: "<b>Ab initio</b> zoekt de <b>native conformation</b> uit de sequentie alleen. Alle atomen en water is te zwaar, dus vereenvoudig: alleen veelvoorkomende <b>φ/ψ</b>-paren of <b>fragments</b>. <b>ROSETTA</b> gebruikt een bibliotheek van <b>9-residue</b>-stukken uit experimentele structuren. <b>Rosetta@home</b>: vrijwillige rekentijd; 2020: 10 antivirale kandidaten tegen SARS-CoV-2. Nut: <b>ORF</b>-annotatie, target-selectie.",
          vs: "Hier: ab initio = geen template nodig. <b>Homology modelling</b>: vraagt minstens één homologe gekende structuur.",
          story: "<p><b>Ab initio</b>, „van bij het begin”, probeert de natieve vorm te vinden uit alleen de aminozuursequentie. De meest gedetailleerde modellen nemen elk atoom van het eiwit en het water rond, maar dat is erg zwaar en misschien niet eens nodig. Dus vereenvoudig je de ruimte van mogelijke vormen: laat alleen φ/ψ-paren toe die vaak voorkomen in gekende structuren, of hele fragmenten van gekende structuren.</p><p><b>ROSETTA</b> bouwt uit fragmenten. Het gaat uit van een model waarin korte stukken van de keten wisselen tussen lokale structuren, met een bibliotheek van mogelijke vormen voor stukken van 9 residuen. De natieve toestand verschijnt als die stukken zo liggen dat er overal interacties met lage vrije energie zijn. Via <b>Rosetta@home</b> kan iedereen ongebruikte computertijd schenken; in 2020 publiceerden de onderzoekers in Science 10 krachtige antivirale kandidaten tegen SARS-CoV-2. Ab initio helpt bij de functionele annotatie van genomen (ORFs zonder homologie) en bij targetkeuze in structural genomics. Het vraagt geen template, en vult homologiemodellering dus aan.</p>",
          result: "Een (vaak ruw) model zonder enig template.",
          confuse: [{ with: "Fold recognition", diff: "fold recognition kiest uit gekende folds; ab initio bouwt van nul, met fragmenten." }],
          exam: "Ab initio prediction uses only the sequence, simplifying conformational space with φ/ψ sets or fragments; ROSETTA uses a library of 9-residue fragments from experimental structures.",
          page: "../chapter_9/9.03_fold_recognition_ab_initio.html"
        }
      ]
    },
    // ───────────────────────────── 5 ALPHAFOLD ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "AlphaFold: how it works, how to read pLDDT and PAE, and what AlphaFold 3 adds",
      qNl: "AlphaFold: hoe het werkt, hoe je pLDDT en PAE leest, en wat AlphaFold 3 toevoegt",
      nl: "Machine learning bracht structuurvoorspelling verder dan elke eerdere methode. Je moet de betrouwbaarheidsscores kunnen lezen.",
      items: [
        {
          id: "afhistory",
          name: "AlphaFold history and CASP",
          full: "",
          problem: "Hoe werd AlphaFold de beste voorspellingsmethode?",
          short: "<b>DeepMind</b> werd in <b>2014</b> door Google overgenomen en ontwikkelde AlphaFold. In <b>CASP 2018 en 2020</b> was het beter dan alle andere teams. In 2020 voorspelde het <b>Orf3a</b> van SARS-CoV-2, een ionkanaal met een nieuwe fold, later bevestigd met <b>cryo-EM</b>. <b>AlphaFold2</b> (CASP14) was een volledig ander model dan AlphaFold (CASP13).",
          vs: "Hier: AlphaFold = CASP13 (2018). <b>AlphaFold2</b>: CASP14 (2020), een volledig ander model.",
          story: "<p>In 2014 werd DeepMind overgenomen door Google. DeepMind ontwikkelde AlphaFold, dat met een AI-netwerk de 3D-structuur uit de aminozuursequentie voorspelt. In de CASP-wedstrijden van 2018 en 2020 deed het beter dan alle andere teams, in 2020 met kop en schouders.</p><p>In 2020 publiceerde AlphaFold voorspellingen voor eiwitten van SARS-CoV-2 die nog niet experimenteel bepaald waren. De voorspelling voor Orf3a, een ionkanaal, bleek gelijkaardig aan de structuur die later met cryo-EM bepaald werd. Dat was een moeilijk geval: weinig verwante sequenties en een nieuwe fold die niet in de PDB stond. Let op de versies: het netwerk in CASP14 (2020), teamnaam „AlphaFold2”, was een volledig ander model dan de originele AlphaFold in CASP13 (2018).</p>",
          result: "Een doorbraak, bewezen in blinde tests.",
          uses: ["afdb"],
          confuse: [{ with: "CASP, CAFASP and CAPRI", diff: "CASP is de wedstrijd; AlphaFold won ze." }],
          exam: "AlphaFold (DeepMind, acquired by Google in 2014) outperformed all teams in CASP 2018 and 2020; AlphaFold2 in CASP14 was a completely different model from the CASP13 version.",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        },
        {
          id: "afhow",
          name: "How AlphaFold2 works",
          full: "",
          problem: "Hoe maakt AlphaFold2 van een sequentie een 3D-structuur?",
          short: "Drie inputs: een <b>MSA</b> (de sleutel), de sequentie als tabel van alle <b>residue pairs</b>, en optioneel <b>templates</b>. De <b>Evoformer</b> (<b>48 blokken</b>) laat MSA en paren elkaar bijwerken. De <b>structure module</b> voorspelt per residu een <b>rotation en translation</b>; een klein netwerk de <b>χ</b>-hoeken. Dan <b>relaxation</b> en <b>recycling</b>.",
          vs: "Hier: Evoformer = 48 blokken, MSA en paren. <b>Structure module</b>: plaatst elk residu met draaiing en verschuiving.",
          story: "<p>Het netwerk steunt op evolutionaire, fysische en geometrische beperkingen van eiwitstructuren. Drie inputs: een <b>MSA</b> van evolutionair verwante sequenties (de belangrijkste input), de sequentie zelf, waarmee een tabel van alle residuparen (i, j) gebouwd wordt, en optioneel template-structuren uit de PDB, al lukken nauwkeurige voorspellingen vaak zonder.</p><p>De kern is de <b>Evoformer</b>, 48 keer herhaald: elk blok werkt de MSA-voorstelling en de paarvoorstelling bij, en laat ze elkaar informeren (voor een informaticus: 48 rondes message passing tussen twee datastructuren). De <b>structure module</b> gebruikt dat om per residu een draaiing en verschuiving te voorspellen die het in 3D plaatst. Een klein netwerk voorspelt de χ-hoeken van de zijketens. Een energieminimalisatie (<b>relaxation</b>) haalt de laatste stereochemische fouten weg, en <b>recycling</b>, uitvoer terug als invoer, verbetert de nauwkeurigheid. Je kan experimenteren met de MSA, de templates en het aantal recyclings.</p>",
          result: "Coördinaten voor elk residu, zijketens inbegrepen.",
          confuse: [{ with: "AlphaFold 3", diff: "AF2 gebruikt Evoformer en structure module; AF3 een pairformer en een diffusion module." }],
          exam: "AlphaFold2 takes an MSA, the sequence as residue pairs and optional templates; 48 Evoformer blocks update MSA and pair representations, and the structure module predicts a rotation and translation per residue.",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        },
        {
          id: "plddt",
          name: "pLDDT and PAE",
          full: "PAE = predicted aligned error",
          problem: "Hoeveel kan je elk stuk van een AlphaFold-voorspelling vertrouwen?",
          short: "<b>pLDDT</b>: <b>per residu</b>, lokale betrouwbaarheid (klopt dit domein?), <b>0–100</b>, <b>hoger is beter</b>; in de <b>B-factor</b>-kolom. &gt;90 zeer hoog, 70–90 betrouwbaar, 50–70 laag, <b>&lt;50</b> = lees als wanorde. <b>PAE</b>: <b>per paar</b> residuen, fout in <b>Å</b>, <b>lager is beter</b>; matrix die toont of <b>domeinen</b> juist tegenover elkaar liggen.",
          vs: "Hier: pLDDT = per residu, hoger beter. <b>PAE</b>: per paar, fout in Å, lager beter, voor de ligging van domeinen.",
          story: "<p>AlphaFold beoordeelt zijn eigen uitvoer met twee getallen. De <b>pLDDT</b> is een score per residu (berekend voor zijn Cα) op een schaal van 0 tot 100, hoger is beter. Ze meet lokale betrouwbaarheid binnen een domein: klopt dit stuk? Voorspellingsbestanden zetten de pLDDT in de B-factor-kolom, dus „kleur op B-factor” toont de pLDDT. Banden: boven 90 zeer hoog, 70–90 betrouwbaar, 50–70 laag, onder 50 zeer laag; lees dat laatste als een voorspelling van wanorde, niet als structuur (bak 7).</p><p>De <b>PAE</b>, predicted aligned error, beoordeelt de onderlinge ligging. Ze geeft voor een paar residuen de verwachte positiefout bij x als je voorspelde en echte structuur op y over elkaar legt. Je ziet een vierkante matrix met een kleurschaal in Å; donker = lage fout. Donkere blokken op de diagonaal: elk domein is apart betrouwbaar. Lichte blokken ernaast: AlphaFold weet niet hoe de domeinen tegenover elkaar liggen.</p>",
          result: "Een kaart van wat je kan vertrouwen: per residu en per domeinpaar.",
          confuse: [{ with: "B-factor (chapter 6)", diff: "zelfde kolom, maar bij de B-factor is hoger onzekerder; bij pLDDT is hoger beter." }],
          exam: "pLDDT is a per-residue local confidence score from 0 to 100 stored in the B-factor column (higher is better, below 50 suggests disorder); PAE is a per-pair error in Å judging relative domain positions (lower is better).",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        },
        {
          id: "af3",
          name: "AlphaFold 3",
          full: "",
          problem: "Wat kan AlphaFold 3 (2024) dat AlphaFold2 niet kan?",
          short: "<b>AlphaFold 3</b> (2024) voorspelt de gezamenlijke structuur van <b>complexen</b>: eiwitten, DNA/RNA, kleine moleculen en gemodificeerde residuen. Een eenvoudigere <b>pairformer</b> met minder MSA-verwerking vervangt de Evoformer; een <b>diffusion module</b> voorspelt rechtstreeks <b>ruwe atoomcoördinaten</b>. Kan dus interacties voorspellen. Via de <b>AlphaFold Server</b>.",
          vs: "Hier: AF3 = pairformer en diffusion, complexen. <b>AlphaFold2</b>: Evoformer en structure module, eiwitstructuren.",
          story: "<p>AlphaFold 3 heeft opnieuw een sterk vernieuwd ontwerp, met drie verschillen. Het voorspelt de gezamenlijke structuur van complexen: eiwitten, nucleïnezuren (DNA, RNA), kleine moleculen en gemodificeerde residuen. De kern is een eenvoudigere <b>pairformer</b>-module met minder MSA-verwerking. En in plaats van de structure module met frames per aminozuur en zijketenhoeken, gebruikt het een <b>diffusion module</b> die rechtstreeks ruwe atoomcoördinaten voorspelt.</p><p><em>(Achtergrond, niet te kennen.)</em> Diffusion, in computertermen: een generatieve methode die start van willekeurige ruis en die stap voor stap weghaalt tot er een schoon resultaat verschijnt, zoals beeldgenerators doen; hier is het „beeld” de verzameling atoomposities. Omdat AlphaFold 3 complexen voorspelt, kan het interacties voorspellen (hoofdstuk 8 noemt het naast docking). Je gebruikt het via de AlphaFold Server.</p>",
          result: "Complexen met DNA, RNA en liganden, atoom per atoom.",
          uses: ["afdb"],
          confuse: [{ with: "How AlphaFold2 works", diff: "AF2: Evoformer en structure module, eiwitten; AF3: pairformer en diffusion, complexen." }],
          exam: "AlphaFold 3 predicts complexes of proteins, nucleic acids, small molecules and modified residues, using a simpler pairformer and a diffusion module that predicts raw atom coordinates.",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        }
      ]
    },
    // ───────────────────────────── 6 OTHER AI ─────────────────────────────
    {
      id: "h6", n: 6, color: "#2e4053",
      q: "Other AI methods: ESMFold (language model, no MSA), RoseTTAFold, OmegaFold, Cfold",
      qNl: "Andere AI-methodes: ESMFold (taalmodel, geen MSA), RoseTTAFold, OmegaFold, Cfold",
      nl: "Naast AlphaFold zijn er andere netwerken. Het grote verschil zit in of ze een MSA nodig hebben.",
      items: [
        {
          id: "esmfold",
          name: "ESM and ESMFold",
          full: "Evolutionary Scale Modeling",
          problem: "Kan je een structuur voorspellen uit één sequentie, zonder MSA?",
          short: "<b>ESM</b> maakt <b>language models</b> voor eiwitten (Meta). <b>ESMFold</b> gebruikt <b>ESM-2</b>: een <b>transformer</b> die rechtstreeks uit <b>één sequentie</b> voorspelt, <b>zonder MSA</b>; bijna even nauwkeurig als methodes met uitlijning en veel sneller. AlphaFold steunt op een MSA en werd <b>niet</b> met grote taalmodellen gebouwd.",
          vs: "Hier: ESMFold = taalmodel, geen MSA, sneller. <b>AlphaFold</b>: steunt op een MSA, geen taalmodel.",
          story: "<p><b>ESM</b>, Evolutionary Scale Modeling, is een methode om taalmodellen voor eiwitten te maken, ontwikkeld door het Fundamental AI Research Protein Team van Meta. Een taalmodel leert ontbrekende of volgende „woorden” voorspellen; bij eiwitten zijn de woorden aminozuren.</p><p><b>ESMFold</b> gebruikt het taalmodel ESM-2. Het voorspelt van sequentie naar structuur, bijna even nauwkeurig als methodes met uitlijningen en veel sneller. Het grote verschil: AlphaFold steunt op een MSA; ESMFold is een getrainde transformer die rechtstreeks uit één sequentie voorspelt. De cursus benadrukt dat AlphaFold niet met grote taalmodellen gebouwd werd. ChatGPT deelt het idee „taalmodel” met ESM, maar maakt menselijke tekst.</p>",
          result: "Snelle voorspellingen uit één sequentie.",
          uses: ["afdb"],
          confuse: [{ with: "How AlphaFold2 works", diff: "AlphaFold heeft een MSA als sleutelinput; ESMFold heeft er geen nodig." }],
          exam: "ESMFold uses the ESM-2 protein language model to predict structure directly from a single sequence without an MSA, nearly as accurately as alignment-based methods and much faster.",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        },
        {
          id: "otherai",
          name: "RoseTTAFold, OmegaFold and Cfold",
          full: "",
          problem: "Welke andere netwerken zijn er, en kunnen ze alternatieve vormen voorspellen?",
          short: "<b>RoseTTAFold</b> en <b>OmegaFold</b>: andere machine-learning-methodes voor nauwkeurige voorspelling van <b>single-chain</b>-eiwitten. Eén sequentie kan meer dan één vorm aannemen; of netwerken <b>alternative conformations</b> echt voorspellen, is onduidelijk. <b>Cfold</b>: een nieuwe AlphaFold-versie, getraind op een <b>conformational split</b> van de PDB, om alternatieve vormen te maken.",
          vs: "Hier: Cfold = alternatieve conformaties. <b>RoseTTAFold, OmegaFold</b>: nauwkeurige structuur van één keten.",
          story: "<p><b>RoseTTAFold</b> en <b>OmegaFold</b> zijn andere machine-learning-methodes voor zeer nauwkeurige voorspelling van eiwitten met één keten.</p><p>Eén sequentie kan meer dan één vorm aannemen, en dat kan iets zeggen over de functie. Of zulke netwerken alternatieve vormen echt kunnen voorspellen, is onduidelijk. <b>Cfold</b> is een recent netwerk, een nieuwe versie van AlphaFold die getraind werd op een opdeling van de PDB volgens conformatie, om alternatieve conformaties te maken. <em>(Achtergrond, niet te kennen.)</em> Zo leert het van de ene vorm en wordt het op een andere getest. RoseTTAFold en Cfold staan op GitHub.</p>",
          result: "Alternatieven voor AlphaFold, en een eerste stap naar meerdere vormen.",
          uses: ["afdb"],
          confuse: [{ with: "ESM and ESMFold", diff: "ESMFold is het taalmodel zonder MSA; RoseTTAFold, OmegaFold en Cfold zijn andere netwerken." }],
          exam: "RoseTTAFold and OmegaFold predict single-chain structures accurately; Cfold, a version of AlphaFold trained on a conformational split of the PDB, generates alternative conformations.",
          page: "../chapter_9/9.04_alphafold_and_ai.html"
        }
      ]
    },
    // ───────────────────────────── 7 IDPs ─────────────────────────────
    {
      id: "h7", n: 7, color: "#7d3c98",
      q: "Proteins without a fixed shape: what disorder is, how they bind, and how to predict it",
      qNl: "Eiwitten zonder vaste vorm: wat wanorde is, hoe ze binden en hoe je ze voorspelt",
      nl: "De grote uitzondering op „structuur bepaalt functie”, en geen zeldzame. Examenvraag 12 vraagt uitleg en een databank of voorspeller.",
      items: [
        {
          id: "idp",
          name: "IDP, IUP and IDR",
          full: "intrinsically disordered protein / unstructured protein / disordered region",
          problem: "Wat is een intrinsiek ongeordend eiwit, en hoe vaak komt het voor?",
          short: "Een <b>IDP</b> (of <b>IUP</b>) heeft regio's <b>zonder stabiele tertiaire structuur</b>, en heeft dat nodig voor zijn functie; een <b>IDR</b> is zo'n regio. Wanorde: de evenwichtspositie van de ruggengraat en de <b>φ/ψ</b>-hoeken hebben <b>geen vaste waarden</b> en variëren in de tijd. <b>44%</b> van de menselijke genen: wanorde &gt;30 aminozuren.",
          vs: "Hier: IDR = één ongeordend stuk. <b>IDP/IUP</b>: het eiwit met zulke regio's (twee namen voor hetzelfde).",
          story: "<p>Lang dacht men dat een eiwit juist moest vouwen om te werken. De laatste decennia werd duidelijk dat niet alle eiwitten gevouwen werken: sommige zijn (deels) ongevouwen en moeten dat zijn om hun functie te doen. Een <b>IDP</b>, intrinsically disordered protein, heeft regio's zonder stabiele tertiaire structuur; <b>IUP</b> (intrinsically unstructured protein) is een andere naam; een <b>IDR</b> is één ongeordend stuk.</p><p>Precies: in een ongeordende regio hebben de evenwichtspositie van de ruggengraat en de φ- en ψ-hoeken geen specifieke waarden en variëren ze sterk in de tijd. Gestructureerde domeinen en IDRs zijn twee verschillende klassen bouwstenen. Het is niet zeldzaam: 44% van de menselijke eiwitcoderende genen bevat ongeordende stukken langer dan 30 aminozuren.</p>",
          result: "Een nieuwe soort bouwsteen naast het gevouwen domein.",
          confuse: [{ with: "pLDDT and PAE", diff: "een AlphaFold-regio met pLDDT onder 50 lees je als voorspelde wanorde." }],
          exam: "Intrinsically disordered proteins (IDPs, also IUPs) have regions (IDRs) lacking stable tertiary structure, whose backbone positions and dihedral angles vary over time; 44% of human protein-coding genes have disordered segments over 30 residues.",
          page: "../chapter_9/9.05_disordered_proteins.html"
        },
        {
          id: "binding",
          name: "Lock-and-key, fold as you bind, shape shifting",
          full: "",
          problem: "Wanneer krijgt een eiwit zijn vorm als het een partner bindt?",
          short: "<b>Lock-and-key</b>: eerst gevouwen, het substraat past als een sleutel (Fischer). <b>Fold as you bind</b>: een ongeordend deel van <b>CREB</b> neemt pas vorm aan bij de partner. <b>Shape shifting</b>: <b>Sic1</b> blijft ongeordend; zijn <b>zes fosfaatgroepen</b> bezetten om beurten de bindingsplaats. Voorbeelden: <b>calcineurin</b> (95 ongestructureerde residuen), <b>p53</b> (&gt;100 partners).",
          vs: "Hier: fold as you bind = CREB, vorm bij binding. <b>Shape shifting</b>: Sic1, blijft ongeordend ook gebonden.",
          story: "<p>Een eiwit moet een partner binden. Wanneer krijgt het zijn vorm? In het klassieke <b>lock-and-key</b>-beeld vouwt een enzym meteen in een stabiele vorm, en past het substraat als een sleutel in een slot (Emil Fischer, hoofdstuk 8). Bij <b>fold as you bind</b> neemt een ongeordend deel van het genregelende eiwit <b>CREB</b> pas vorm aan wanneer het zijn partner ontmoet. Bij <b>shape shifting</b> blijft het signaaleiwit <b>Sic1</b> ongeordend, ook gebonden: elk van zijn zes fosfaatgroepen bezet om beurten de bindingsplaats, in een voortdurend bewegend evenwicht.</p><p>Twee beroemde voorbeelden. <b>Calcineurin</b>, een serine/threonine-fosfatase betrokken bij het activeren van T-cellen, was een van de eerste: het heeft een ongestructureerde regio van 95 residuen. <b>p53</b>, het tumoronderdrukkende eiwit, heeft een geordend domein dat DNA bindt, plus ongeordende regio's die meer dan 100 signaalpartners kunnen binden; STRING toont een enorm netwerk. Wanorde laat één eiwit veel partners binden.</p>",
          result: "Drie manieren van binden, en waarom wanorde veel partners toelaat.",
          confuse: [{ with: "Docking: lock-and-key, ligand, search and score (chapter 8)", diff: "docking gaat uit van lock-and-key; IDPs binden ook door vorm te krijgen of te blijven wisselen." }],
          exam: "Besides lock-and-key, disordered proteins bind by folding upon binding (CREB) or by shape shifting (Sic1, six phosphates in turn); calcineurin has a 95-residue unstructured region and p53 binds over 100 partners.",
          page: "../chapter_9/9.05_disordered_proteins.html"
        },
        {
          id: "dispred",
          name: "Disorder predictors",
          full: "",
          problem: "Hoe voorspel je uit de sequentie welke regio's ongeordend zijn?",
          short: "Weet <b>waarop een voorspeller getraind</b> is. Op <b>missing regions</b> in X-ray-structuren (onzichtbaar in de dichtheid): <b>PONDR</b>, <b>DISOPRED</b>. Op een <b>B-factor threshold</b>: <b>GlobPlot</b>, <b>DisEMBL</b>. Volledige lijst (Tabel 9.5): DISOPRED, PONDR, GlobPlot, DisEMBL, <b>IUPred</b>, <b>PrDOS</b>.",
          vs: "Hier: PONDR, DISOPRED = getraind op ontbrekende regio's. <b>GlobPlot, DisEMBL</b>: op een B-factordrempel.",
          story: "<p>Een wanordevoorspeller voorspelt uit de sequentie welke regio's ongeordend zijn. Je moet weten hoe wanorde gedefinieerd werd en waarop de voorspeller getraind is. Twee soorten.</p><p>Getraind op <b>ontbrekende regio's</b> in X-ray-kristalstructuren: stukken van de keten die onzichtbaar zijn in de elektronendichtheid, omdat ze te beweeglijk zijn, gelden als ongeordend. Voorbeelden: PONDR en DISOPRED. Getraind op een <b>B-factor-drempel</b>: atomen met een zeer hoge B-factor (zeer onzekere positie, hoofdstuk 6) gelden als ongeordend. Voorbeelden: GlobPlot en DisEMBL. De volledige lijst van de cursus: DISOPRED, PONDR, GlobPlot, DisEMBL, IUPred en PrDOS.</p>",
          result: "Per regio een voorspelling van wanorde, met een gekende definitie.",
          uses: ["disdb"],
          confuse: [{ with: "DisProt, D²P² and MobiDB", diff: "voorspellers berekenen; databanken bewaren." }],
          exam: "Disorder predictors are trained either on missing regions in X-ray structures (PONDR, DISOPRED) or on a B-factor threshold (GlobPlot, DisEMBL); others are IUPred and PrDOS.",
          page: "../chapter_9/9.05_disordered_proteins.html"
        }
      ]
    }
  ]
};
