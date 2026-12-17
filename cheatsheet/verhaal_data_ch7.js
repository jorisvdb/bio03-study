// Chapter 7 – story data for the "Verhalen" page: the reference databases (box T) apart from the ideas and tools that use them.
// Sources: chapter_7/7.01–7.02 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 7,
  title: "Protein function",
  big: "What does a protein do, and how can you infer that from its sequence and 3D structure?",
  bigNl: "Wat doet een eiwit, en hoe leid je dat af uit zijn sequentie en 3D-structuur?",
  intro: "<p>Functie voorspellen uit structuur is een van de hoofddoelen van de structurele bio-informatica. Bovenaan staan de <b>referenties</b> waartegen je een functie benoemt en controleert: de <b>EC numbers</b> voor enzymen en de twee delen van <b>UniProtKB</b>, het betrouwbare <b>Swiss-Prot</b> en het automatische <b>TrEMBL</b>.</p><p>Dan het verhaal. Eerst wat „functie” betekent en wanneer je ze mag overnemen van een gelijkaardige sequentie (de 40–50%-regel). Dan de vier klassieke voorbeelden die tonen dat sequentie of structuur geen garantie geeft: <b>lysozyme</b> en <b>α-lactalbumin</b>, de <b>globins</b>, <b>subtilisin</b> en <b>chymotrypsin</b>, en <b>δ-crystallin</b>. Daarna de manieren om toch een functie af te leiden: 3D-vergelijking, <b>motifs</b>, <b>clefts</b>, en servers die alles combineren: <b>ProFunc</b> en <b>P2Rank</b>.</p>",
  resultLabel: "Wat je krijgt",
  mapLabel: "Ideeën en tools: elke bak beantwoordt één vraag, met de referenties hierboven",
  usesLabel: "Steunt op",
  // ───────────────────────────── T REFERENCES ─────────────────────────────
  tools: {
    id: "tools", n: "T", color: "#4a5568",
    q: "References: how functions are named (EC) and stored (UniProtKB)",
    qNl: "Referenties: hoe functies benoemd (EC) en bewaard (UniProtKB) worden",
    nl: "Een voorspelde functie moet je ergens mee vergelijken: een officiële naam en een databank met annotaties.",
    items: [
      {
        id: "ec",
        name: "EC numbers and the ENZYME database",
        full: "Enzyme Commission",
        problem: "Hoe worden enzymfuncties officieel ingedeeld en benoemd?",
        short: "Het <b>EC</b>-schema is de best ontwikkelde functionele indeling. Een EC-nummer heeft <b>4 niveaus</b>; het eerste cijfer is de reactieklasse: 1 <b>oxidoreductases</b>, 2 <b>transferases</b>, 3 <b>hydrolases</b>, 4 <b>lyases</b>, 5 <b>isomerases</b>, 6 <b>ligases</b>, 7 <b>translocases</b>. Niet de eiwitten, maar de <b>reacties</b> worden ingedeeld. Namen: de <b>ENZYME</b>-databank.",
        vs: "Hier: lyases (EC 4) breken een binding. <b>Ligases</b> (EC 6): verbinden twee moleculen.",
        story: "<p>Enzymen zijn een goed vertrekpunt voor structuur–functiestudies. Ze hebben een goede hiërarchische indeling, ze zijn oververtegenwoordigd in de PDB, en ze zijn makkelijker in te delen dan andere eiwitten, omdat ze chemische reacties versnellen: eigenlijk deel je de reacties in, niet de eiwitten. Andere eiwitten zijn moeilijker; ze nemen deel aan verschillende eiwit-eiwitinteracties en signaalnetwerken die los van elkaar werken.</p><p>Het schema van de <b>Enzyme Commission</b> is de best ontwikkelde en meest gebruikte functionele indeling. Een EC-nummer heeft vier getallen. Het eerste is de klasse: 1 oxidoreductases, 2 transferases, 3 hydrolases, 4 lyases, 5 isomerases, 6 ligases, 7 translocases (ezelsbruggetje: „Oh The Hungry Little Insects Like Tea”). Het tweede niveau beschrijft bv. bij transferases de overgedragen groep en bij hydrolases het type binding. De officiële namen staan in de <b>ENZYME</b>-databank (Bairoch, 2000).</p>",
        result: "Een officiële code van vier getallen voor elke enzymreactie.",
        confuse: [{ with: "Three meanings of function", diff: "EC deelt alleen de chemische reactie in, dus de biochemische functie." }],
        exam: "An EC number has four levels; the first digit is the reaction class from 1 (oxidoreductases) to 7 (translocases), and the ENZYME database holds enzyme nomenclature.",
        page: "../chapter_7/7.01_protein_function.html"
      },
      {
        id: "uniprot",
        name: "UniProtKB: Swiss-Prot vs TrEMBL",
        full: "UniProt Knowledgebase",
        problem: "Hoeveel kan je vertrouwen op de functie die in een databank staat?",
        short: "Een <b>annotation</b> is een beschrijving bij een entry, zoals de functie. Veel functies zijn alleen via <b>sequentiegelijkenis</b> afgeleid en dus soms fout. <b>UniProtKB</b> heeft twee delen: <b>Swiss-Prot</b> (<b>manueel</b>, <b>reviewed</b>, hoge kwaliteit) en <b>TrEMBL</b> (<b>automatisch</b>, <b>niet reviewed</b>). Vertrouw een <b>putative</b> functie niet zonder experimentele bevestiging.",
        vs: "Hier: Swiss-Prot = manueel en nagekeken. <b>TrEMBL</b>: automatisch, niet nagekeken, met zorg gebruiken.",
        story: "<p>In een databank staat bij elke sequentie een <b>annotation</b>: een beschrijving, bijvoorbeeld van de functie. Maar veel functies werden alleen afgeleid uit sequentiegelijkenis met een ander eiwit, en kunnen dus fout zijn. Van sommige annotaties weet men dat ze fout zijn, en dat maakt annotaties in het algemeen minder betrouwbaar. Het advies van de cursus: vertrouw een vermoedelijke (<b>putative</b>) functie niet zonder experimentele bevestiging.</p><p>De grote eiwitdatabank <b>UniProtKB</b> heeft twee delen. <b>Swiss-Prot</b> wordt met de hand geannoteerd en nagekeken: een bron van hoge kwaliteit. <b>TrEMBL</b> wordt automatisch geannoteerd en niet nagekeken: lagere kwaliteit, gebruik met zorg.</p>",
        result: "Weten welke annotaties je kan vertrouwen.",
        confuse: [{ with: "The 40–50% identity rule", diff: "die regel zegt wanneer functie-overdracht werkt; deze kaart zegt dat veel annotaties net zo ontstonden en dus fout kunnen zijn." }],
        exam: "TrEMBL and Swiss-Prot are both part of UniProtKB; TrEMBL is automatically annotated and not reviewed, Swiss-Prot is manually annotated and reviewed.",
        page: "../chapter_7/7.01_protein_function.html"
      }
    ]
  },
  hangers: [
    // ───────────────────────────── 1 FUNCTION ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "What is function, and when can you copy it from a similar sequence?",
      qNl: "Wat is functie, en wanneer mag je ze overnemen van een gelijkaardige sequentie?",
      nl: "„Functie” heeft drie betekenissen. De klassieke route is functie overnemen van een gekende, gelijkaardige sequentie, maar dat werkt niet altijd.",
      items: [
        {
          id: "threemeanings",
          name: "Three meanings of function",
          full: "",
          problem: "Wat bedoel je precies als je zegt „de functie van een eiwit”?",
          short: "Drie aspecten, van klein naar groot (molecule → cel → organisme). <b>Biochemical</b>: de chemische interacties, bv. enzym met substraat; studeren met een <b>in vitro</b>-reactie met gezuiverd eiwit. <b>Biological</b>: de rol in de cel; studeren met microscopie en een <b>fluorescent tag</b>. <b>Phenotypic</b>: de rol in het hele organisme.",
          vs: "Hier: biological = rol in de cel. <b>Biochemical</b>: de chemie, bv. welke reactie het enzym versnelt.",
          story: "<p>Het woord „functie” dekt veel eigenschappen. De cursus (Tabel 7.1) onderscheidt drie aspecten, van klein naar groot. De <b>biochemical</b> functie gaat over de chemische interacties, bijvoorbeeld van een enzym met zijn substraat. Die bestudeer je met een reactie in een proefbuis (<b>in vitro</b>) met gezuiverd eiwit.</p><p>De <b>biological</b> functie is de rol van het eiwit in de cel. Die bestudeer je bijvoorbeeld met microscopie, waarbij het eiwit een oplichtend label draagt (een <b>fluorescent tag</b>) zodat je ziet waar het zit. De <b>phenotypic</b> functie is de rol in het organisme als geheel, in de zichtbare kenmerken (het fenotype).</p>",
          result: "Drie niveaus om „functie” mee te bedoelen.",
          confuse: [{ with: "EC numbers and the ENZYME database", diff: "EC beschrijft alleen het biochemische aspect." }],
          exam: "Protein function has a biochemical aspect (chemical interactions, studied in vitro), a biological aspect (role in the cell, e.g. fluorescent tag) and a phenotypic aspect (role in the organism).",
          page: "../chapter_7/7.01_protein_function.html"
        },
        {
          id: "identityrule",
          name: "The 40–50% identity rule",
          full: "",
          problem: "Wanneer mag je de functie van een gelijkaardige sequentie overnemen?",
          short: "Klassieke route: zoek een eiwit met <b>gelijkaardige sequentie</b> en gekende functie, en neem die over. Voor structuur klopt dat; voor functie is het moeilijker. Boven ongeveer <b>40–50% identity</b> delen homologe eiwitten vaak dezelfde moleculaire functie. Daaronder heb je extra bewijs nodig: geconserveerde domeinen, active-site-residuen, structuurgelijkenis of experimenten.",
          vs: "Hier: boven 40–50% identiteit vaak dezelfde functie. <b>Daaronder</b>: functies groeien uit elkaar, extra bewijs nodig.",
          story: "<p>Je hebt een nieuw eiwit zonder gekende functie. De klassieke route: zoek eiwitten met een gelijkaardige aminozuursequentie waarvan de functie gekend is, en neem aan dat structuur en functie overdraagbaar zijn, omdat ze over lange evolutietijd bewaard bleven. Voor structuur is dat bevestigd; voor functie is het moeilijker te verdedigen.</p><p><b>Sequence identity</b> is het percentage uitgelijnde posities met hetzelfde aminozuur. Boven ongeveer 40–50% delen homologe eiwitten vaak dezelfde moleculaire functie. Daaronder groeien functies steeds vaker uit elkaar. Waarom mist sequentievergelijking soms de functie? Een actieve plaats wordt vaak bepaald door maar enkele geconserveerde residuen die samenwerken in 3D. Die ziet een sequentiemethode niet altijd, maar een structuurvergelijking wel, zelfs tussen niet-verwante eiwitten.</p>",
          result: "Een vuistregel voor wanneer functie-overdracht betrouwbaar is.",
          confuse: [{ with: "δ-crystallin: 94% and still different", diff: "de regel is een vuistregel; δ-crystallin toont dat zelfs 94% geen garantie is." }],
          exam: "Above about 40–50% sequence identity homologous proteins frequently share the same molecular function; below that, extra evidence such as conserved active-site residues or structural similarity is needed.",
          page: "../chapter_7/7.01_protein_function.html"
        }
      ]
    },
    // ───────────────────────────── 2 FOLDS + EXAMPLES ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "Structure versus function: limited folds and the four classic examples",
      qNl: "Structuur tegenover functie: een beperkt aantal folds en de vier klassieke voorbeelden",
      nl: "Elk voorbeeld toont een val in „zelfde sequentie of structuur = zelfde functie”. Het examen vraagt ze graag.",
      items: [
        {
          id: "limitedfolds",
          name: "A limited number of folds",
          full: "",
          problem: "Waarom zijn er maar een beperkt aantal folds, en welke horen bij enzymen?",
          short: "De PDB suggereert dat er maar een <b>beperkt aantal folds</b> bestaan, waarschijnlijk door <b>fysisch-chemische grenzen</b> van vouwing samen met <b>evolutionaire selectie</b>. <b>α/β folds</b> zijn oververtegenwoordigd bij enzymen; <b>all-α</b> en kleine folds zijn meestal geen enzymen; de <b>top 5</b> meest veelzijdige folds zijn α/β of α+β.",
          vs: "Hier: α/β = vooral enzymen. <b>All-α en kleine folds</b>: meestal geen enzymen.",
          story: "<p>Een <b>fold</b> is de algemene 3D-schikking van de helices en strengen (hoofdstuk 2). Analyse van de PDB suggereert dat er in de natuur maar een beperkt aantal folds en families bestaan. Waarschijnlijke redenen: de fysisch-chemische grenzen van eiwitvouwing, die bepaalde schikkingen bevoordelen, samen met evolutionaire selectie.</p><p>Folds en functies hangen samen. α/β-folds zijn oververtegenwoordigd bij enzymen; all-α- en kleine folds zijn meestal geen enzymen. De vijf meest veelzijdige folds (gebruikt voor veel verschillende functies) zijn α/β of α+β. De meeste folds horen bij een homologe familie, en daarbinnen verwacht je verwante functies, maar dat is niet altijd zo: binnen homologe superfamilies zag men grote diversiteit.</p>",
          result: "Een verband tussen foldtype en enzymfunctie, met uitzonderingen.",
          confuse: [{ with: "Divergence: lysozyme and α-lactalbumin", diff: "binnen één familie kan de functie toch verschillen." }],
          exam: "Only a limited number of folds exist, probably due to physical-chemical limits plus evolutionary selection; α/β folds are overrepresented in enzymes and the top 5 most versatile folds are α/β or α+β.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "divergence",
          name: "Divergence: lysozyme and α-lactalbumin",
          full: "",
          problem: "Kunnen verwante eiwitten met dezelfde vorm toch iets anders doen?",
          short: "<b>Divergent evolution</b>: verwante eiwitten groeien uit elkaar. <b>Lysozyme</b> (een enzym dat suikerketens knipt) en <b>α-lactalbumin</b> hebben <b>40%</b> identiteit en een gelijkaardige structuur. Bij lysozyme zijn de <b>catalytic residues</b> bewaard; bij α-lactalbumin zijn ze veranderd: geen enzym meer, maar een regelaar van <b>galactosyl transferase</b>.",
          vs: "Hier: zelfde familie, andere functie (divergentie). <b>Globins</b>: maar 8% identiteit, toch zelfde functie.",
          story: "<p>Bij <b>divergent evolution</b> groeien eiwitten met een gemeenschappelijke voorouder uit elkaar, en kunnen ze een andere functie krijgen. Het klassieke voorbeeld: <b>lysozyme</b>, een enzym dat suikerketens knipt (een hydrolase), en <b>α-lactalbumin</b>, dat helpt bij het maken van melksuiker. Ze hebben 40% sequentie-identiteit en een gelijkaardige structuur.</p><p>Bij lysozyme zijn de katalytische residuen, die het knippen doen, bewaard: het is een enzym. Bij α-lactalbumin zijn ze veranderd, dus het is geen enzym meer. De suikerbindingsplaats bleef wel, en wordt nu gebruikt om de substraatspecificiteit van het enzym galactosyl transferase te regelen. Zelfde familie, gelijkaardige vorm, maar het ene is een enzym en het andere een regelaar.</p>",
          result: "Bewijs dat sequentie- en structuurgelijkenis geen zelfde functie garanderen.",
          confuse: [{ with: "Globins: 8% and the same function", diff: "lysozyme/α-lactalbumin: veel gelijkenis, andere functie; globins: weinig gelijkenis, zelfde functie." }],
          exam: "Lysozyme and α-lactalbumin share 40% identity and a similar structure, but α-lactalbumin lost its catalytic residues and regulates galactosyl transferase: divergence of function.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "globins",
          name: "Globins: 8% and the same function",
          full: "",
          problem: "Kunnen eiwitten met bijna geen sequentiegelijkenis toch hetzelfde doen?",
          short: "De <b>globin</b>-familie (zuurstofbindende eiwitten zoals hemoglobine) kende veel aminozuurveranderingen, maar de functie bleef. De bacteriële <b>Vitreoscilla</b>-hemoglobine en de <b>Petromyzon marinus</b>-hemoglobine (zeeprik) delen maar <b>8%</b> identiteit, met een <b>identieke fold en functie</b>.",
          vs: "Hier: globins = 8%, zelfde fold en functie. <b>Lysozyme/α-lactalbumin</b>: 40%, andere functie.",
          story: "<p>Het omgekeerde geval van lysozyme. De <b>globins</b> zijn eiwitten die zuurstof binden, zoals hemoglobine. Tijdens de evolutie veranderden veel aminozuren, maar de functie bleef dezelfde.</p><p>De hemoglobine van de bacterie Vitreoscilla en die van de zeeprik Petromyzon marinus (een kaakloze vis) delen maar 8% sequentie-identiteit. Toch zijn hun algemene vouwing en hun functie identiek. Lage identiteit sluit dus dezelfde functie niet uit; de vorm bleef bewaard terwijl de sequentie veranderde.</p>",
          result: "Bewijs dat lage sequentie-identiteit dezelfde functie niet uitsluit.",
          confuse: [{ with: "Convergence: subtilisin and chymotrypsin", diff: "globins zijn verwant (zelfde fold); subtilisin en chymotrypsin niet (andere folds)." }],
          exam: "Vitreoscilla and Petromyzon marinus hemoglobins share only 8% sequence identity, yet their overall fold and function are identical.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "convergence",
          name: "Convergence: subtilisin and chymotrypsin",
          full: "",
          problem: "Kunnen niet-verwante eiwitten met een andere fold dezelfde functie hebben?",
          short: "Ja: <b>convergent evolution</b>; zulke eiwitten heten <b>analogues</b>. <b>Subtilisin</b> en <b>chymotrypsin</b> (de syllabus noemt ook trypsine) zijn allebei <b>endopeptidases</b>, zonder sequentie-identiteit en met niet-verwante folds. Toch hebben ze een identieke 3D <b>catalytic triad</b>: <b>Ser-His-Asp</b>, op dezelfde manier geschikt, die de peptidebinding hydrolyseert.",
          vs: "Hier: convergentie = geen voorouder, zelfde functie. <b>Divergentie</b>: zelfde voorouder, functies groeien uit elkaar.",
          story: "<p>Sommige functies hebben verschillende structurele oplossingen. Eiwitten die hetzelfde doen zonder gemeenschappelijke voorouder heten <b>analogues</b>; ze komen uit <b>convergent evolution</b>: de natuur vond hetzelfde antwoord twee keer.</p><p>Het klassieke voorbeeld: <b>subtilisin</b> en <b>chymotrypsin</b>, allebei endopeptidasen (enzymen die peptidebindingen binnen een keten knippen). Ze hebben geen sequentie-identiteit en hun folds zijn niet verwant. Toch hebben ze een identieke <b>catalytic triad</b>: drie residuen, serine, histidine en asparaginezuur, op dezelfde manier in de ruimte geschikt, die de peptidebinding met water knippen. De syllabus noemt het paar eerst „trypsin en subtilisin”; trypsine en chymotrypsine zijn naaste familie, dus de les is dezelfde. Actieve plaatsen zijn vaak sterker bewaard dan de rest van de fold.</p>",
          result: "Bewijs dat dezelfde functie op een totaal andere fold kan zitten.",
          confuse: [{ with: "Globins: 8% and the same function", diff: "globins delen een fold en voorouder; subtilisin en chymotrypsin delen alleen de triade." }],
          exam: "Subtilisin and chymotrypsin share no sequence identity and have unrelated folds, but both have the same Ser-His-Asp catalytic triad: convergent evolution, analogues.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "crystallin",
          name: "δ-crystallin: 94% and still different",
          full: "",
          problem: "Garandeert zeer hoge sequentie-identiteit dezelfde functie?",
          short: "Nee. <b>δ-I crystallin</b> (geen enzym; crystallines zijn eiwitten van de ooglens) en <b>δ-II crystallin</b> (een <b>lyase</b>, EC 4) delen <b>94%</b> sequentie-identiteit, maar hebben een <b>andere functie</b>. Zelfs zeer hoge identiteit is dus geen garantie.",
          vs: "Hier: 94% identiteit, andere functie. <b>De 40–50%-regel</b>: boven die grens vaak, niet altijd, dezelfde functie.",
          story: "<p>De cursus noemt het een opmerkelijke uitzondering. <b>δ-I crystallin</b> is geen enzym; crystallines zijn eiwitten van de ooglens. <b>δ-II crystallin</b> is wel een enzym, een lyase (EC 4).</p><p>Ze delen 94% sequentie-identiteit, ver boven de 40–50%-regel, en toch hebben ze een andere functie. Zelfs zeer hoge identiteit is dus geen garantie. Zet de drie getallen naast elkaar: globins 8% en zelfde functie, lysozyme en α-lactalbumin 40% en andere functie, δ-crystallin 94% en andere functie. Identiteit alleen beslist de functie niet.</p>",
          result: "De sterkste waarschuwing: identiteit alleen beslist niets.",
          confuse: [{ with: "Divergence: lysozyme and α-lactalbumin", diff: "lysozyme: 40% en andere functie; δ-crystallin: zelfs 94% en andere functie." }],
          exam: "δ-I crystallin (a non-enzyme) and δ-II crystallin (a lyase) share 94% sequence identity but have different functions.",
          page: "../chapter_7/7.02_structure_and_function.html"
        }
      ]
    },
    // ───────────────────────────── 3 COMPARE + MOTIFS ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "Inferring function from structure: 3D comparison and motif search",
      qNl: "Functie afleiden uit structuur: 3D-vergelijking en zoeken naar motieven",
      nl: "Twee soorten methodes: op sequentie (boven 40% vaak zelfde functie) of op structuur, op drie manieren: vergelijken, motieven zoeken, of ab initio (bak 4).",
      items: [
        {
          id: "threeways",
          name: "Three structure-based ways and 3D comparison tools",
          full: "",
          problem: "Op welke manieren leid je functie af uit een 3D-structuur?",
          short: "<b>Sequence-based</b>: boven 40% identiteit vaak dezelfde functie. <b>Structure-based</b>, op drie manieren: (1) vergelijken met gekende structuren via <b>CATH</b> en <b>SCOP</b>; (2) zoeken naar <b>structural motifs</b>; (3) <b>ab initio</b>: alleen de structuur zelf. Vergelijkingstools: <b>PDBeFold</b> (<b>Secondary Structure Matching</b>, SSM) en <b>VAST</b> (vergelijkt ruimtelijke coördinaten).",
          vs: "Hier: PDBeFold = SSM, paarsgewijs en meervoudig. <b>VAST</b>: vergelijkt coördinaten (hoofdstuk 5.3).",
          story: "<p>Er zijn twee grote soorten computermethodes om de functie van een eiwit af te leiden. Op sequentie: eiwitten met meer dan 40% identiteit hebben meestal dezelfde functie. Op structuur, en dat op drie manieren. Vergelijk met eiwitten met gekende structuur en functie, via de structuurdatabanken CATH en SCOP (hoofdstuk 5). Zoek naar structurele motieven met een essentiële biochemische functie. Of werk <b>ab initio</b>: alleen met de opgeloste structuur zelf, zonder te vergelijken (bak 4).</p><p>Twee online tools vergelijken eiwitten in 3D. <b>PDBeFold</b> gebruikt Secondary Structure Matching (SSM): het vergelijkt structuren paarsgewijs of met meerdere tegelijk en maakt 3D-uitlijningen. <b>VAST</b> vergelijkt de ruimtelijke coördinaten; de syllabus verwijst naar „5.4.4”, maar VAST staat in 5.3.3.</p>",
          result: "Een overzicht van de routes van structuur naar functie.",
          uses: ["ec"],
          confuse: [{ with: "Motif tools: PROSITE, ELM, ConSurf", diff: "PDBeFold en VAST vergelijken hele structuren; motieftools zoeken kleine stukjes met een gekende taak." }],
          exam: "Structure-based function inference compares with known structures (CATH, SCOP), searches for structural motifs, or works ab initio; PDBeFold uses Secondary Structure Matching and VAST compares spatial coordinates.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "motifs",
          name: "Motif tools: PROSITE, ELM, ConSurf",
          full: "",
          problem: "Hoe vind je kleine stukjes met een gekende taak, zoals een actieve plaats?",
          short: "Een <b>motif</b> is een klein terugkerend groepje residuen met een gekende taak. Lokale motieven vinden verwanten en ook eiwitten met dezelfde functie op een andere fold. <b>PROSITE</b>: profielen en patronen voor domeinen, families en functionele plaatsen. <b>ELM</b>: eukaryote lineaire motieven. <b>ConSurf</b>: evolutie-info op het oppervlak.",
          vs: "Hier: ConSurf = evolutionaire info op het oppervlak. <b>PROSITE</b>: motieven als profielen en patronen.",
          story: "<p>Een <b>motif</b> is hier een klein, terugkerend groepje residuen met een gekende taak, zoals een actieve plaats. Lokale structurele motieven kunnen voorouders vinden, eiwitten met dezelfde globale fold en activiteit, en ook eiwitten met gelijkaardige functie maar een andere fold, zoals de triade van subtilisin. Het nadeel: je hebt gedetailleerde kennis van de actieve plaats nodig. Residuen van de actieve plaats zijn vaak sterker bewaard dan die van de fold.</p><p>Drie tools. <b>PROSITE</b> beschrijft motieven als profielen en patronen, om domeinen, families en functionele plaatsen te herkennen. <b>ELM</b> is de Eukaryotic Linear Motif-bron (Kumar et al., 2020). <b>ConSurf</b> zoekt functionele gebieden door evolutionaire (fylogenetische) informatie op het oppervlak van het eiwit te projecteren (Yariv et al., 2023).</p>",
          result: "Functionele plekjes gevonden, ook over foldgrenzen heen.",
          uses: ["uniprot"],
          confuse: [{ with: "Three structure-based ways and 3D comparison tools", diff: "motieftools zoeken kleine stukjes; PDBeFold en VAST vergelijken hele structuren." }],
          exam: "PROSITE uses profiles and patterns to identify domains, families and functional sites; ELM is the Eukaryotic Linear Motif resource; ConSurf maps phylogenetic information onto the protein surface.",
          page: "../chapter_7/7.02_structure_and_function.html"
        }
      ]
    },
    // ───────────────────────────── 4 CLEFTS ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "Ab initio: where does the ligand bind? The largest cleft, SURFNET and PDBePISA",
      qNl: "Ab initio: waar bindt het ligand? De grootste spleet, SURFNET en PDBePISA",
      nl: "Je kijkt alleen naar de structuur zelf. De grootte van de spleten in het oppervlak zegt veel over waar andere moleculen binden.",
      items: [
        {
          id: "largestcleft",
          name: "The largest cleft is the active site",
          full: "",
          problem: "Waar bindt een klein molecule waarschijnlijk op het eiwitoppervlak?",
          short: "Een <b>cleft</b> is een groef of holte in het oppervlak. Ze geeft meer oppervlak waar het <b>solvent</b> (water) weggehouden wordt, dus meer kans op contact met een <b>ligand</b>. De bindingsplaats is vaak de <b>grootste cleft</b>, vaak veel groter dan de rest. Twee voordelen: <b>nauwkeurige positionering</b> van het substraat en <b>afscherming</b> van het solvent.",
          vs: "Hier: grootste spleet = waarschijnlijke actieve plaats. <b>Kleinere spleten</b>: minder kans op ligandbinding.",
          story: "<p>Begin met een eiwitoppervlak vol groeven. Waar zal een klein molecule binden? Een van de belangrijkste factoren is de grootte van de <b>clefts</b>, de spleten in het oppervlak. Een spleet geeft meer oppervlak waar het water weggehouden kan worden, dus meer kans dat het eiwit contact maakt met een klein <b>ligand</b>.</p><p>De ligandbindingsplaats (de actieve plaats) is vaak de grootste spleet, en vaak beduidend groter dan elke andere (Laskowski en collega's, 1996). Voorbeeld: in PDB 1MMR past het ligand sulfodiimine in de grote, diepe spleet van matrix metallopeptidase 7. Een actieve plaats in een spleet heeft twee voordelen: het substraat wordt nauwkeurig gepositioneerd, wat de katalyse makkelijker en sneller maakt, en het wordt afgeschermd van het water, wat ook goed is voor de katalyse.</p>",
          result: "Een gok voor de actieve plaats, uit de vorm alleen.",
          confuse: [{ with: "P2Rank", diff: "de cleftregel kijkt alleen naar grootte; P2Rank leert ook chemische eigenschappen en geeft een kans per holte." }],
          exam: "The ligand binding site is often the largest cleft on the surface; a cleft positions the substrate accurately and shields it from the solvent.",
          page: "../chapter_7/7.02_structure_and_function.html"
        },
        {
          id: "surfnet",
          name: "SURFNET and PDBePISA",
          full: "",
          problem: "Welke tools vinden spleten en contactvlakken in een structuur?",
          short: "<b>SURFNET</b> vindt gaten door <b>bollen van verschillende groottes</b> tussen de atomen te passen; de gevonden clefts kan je met een databank van gekende clefts vergelijken. <b>PDBsum</b> gebruikt SURFNET voor zijn Clefts-pagina (kleur op volume). <b>PDBePISA</b> is een interactieve tool op de PDBe-site om <b>interfaces</b> tussen moleculen te verkennen.",
          vs: "Hier: SURFNET = spleten met bollen. <b>PDBePISA</b>: contactvlakken tussen moleculen.",
          story: "<p>Twee ab initio-tools. <b>SURFNET</b> spoort gaten in het eiwit op door bollen van een reeks groottes tussen de eiwitatomen te passen. Waar veel bollen passen, zit een spleet of holte. Die kan je dan vergelijken met een databank van gekende spleten. PDBsum gebruikt SURFNET voor zijn Clefts-pagina, waar de spleten gekleurd worden volgens hun relatieve volume (hoofdstuk 5).</p><p><b>PDBePISA</b> is een interactieve tool op de site van PDBe (EMBL-EBI) om de <b>interfaces</b> van macromoleculen te verkennen: de oppervlakken waar moleculen elkaar raken. Die komen terug in hoofdstuk 8.</p>",
          result: "Een kaart van de spleten en contactvlakken van een structuur.",
          confuse: [{ with: "The largest cleft is the active site", diff: "SURFNET vindt de spleten; de regel zegt welke spleet waarschijnlijk de actieve plaats is." }],
          exam: "SURFNET detects clefts by fitting spheres of a range of sizes between protein atoms and is used by PDBsum's Clefts page; PDBePISA explores macromolecular interfaces.",
          page: "../chapter_7/7.02_structure_and_function.html"
        }
      ]
    },
    // ───────────────────────────── 5 SERVERS ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "Combined servers: ProFunc (many methods at once) and P2Rank (machine-learned pockets)",
      qNl: "Gecombineerde servers: ProFunc (veel methodes tegelijk) en P2Rank (holtes via machine learning)",
      nl: "Je geeft een 3D-structuur en krijgt een functievoorspelling. Werkt ook op betrouwbare AlphaFold-modellen.",
      items: [
        {
          id: "profunc",
          name: "ProFunc",
          full: "",
          problem: "Hoe draai je veel functievoorspellingen tegelijk op één structuur?",
          short: "<b>ProFunc</b> (Laskowski et al., 2005) combineert veel methodes op één server, in drie groepen. <b>Sequence-based</b>: BLAST tegen UniProtKB, FASTA tegen de PDB, <b>InterProScan</b>, Superfamily, residuconservatie. <b>Structure-based</b>: fold matching (<b>MSDfold</b>, <b>DALI</b>), HTH-motief, <b>nests</b>, clefts. <b>3D templates</b>: gekende actieve, ligand- en DNA-bindingsplaatsen.",
          vs: "Hier: nest = anion- of kationbindingsplaats van 3 of meer aminozuren. <b>Cleft</b>: groef of holte in het oppervlak.",
          story: "<p><b>ProFunc</b> (Laskowski en collega's, 2005) bundelt veel methodes voor functievoorspelling op één server. Je dient een 3D-structuur in, en drie groepen methodes draaien erop. De <b>sequence-based</b> methodes gebruiken alleen de sequentie: BLAST tegen UniProtKB, een FASTA-zoektocht tegen de PDB, InterProScan (gekende families en domeinen), een Superfamily-zoektocht, en residuconservatie geprojecteerd op de structuur.</p><p>De <b>structure-based</b> methodes analyseren de 3D-structuur zelf: fold matching met MSDfold en DALI, een zoektocht naar het helix-turn-helix-motief (het DNA-bindingsmotief uit hoofdstuk 2), <b>nest</b>-analyse (een nest is een plek waar een negatief of positief ion bindt, gevormd door drie of meer aminozuren) en spleetanalyse. De <b>3D template</b>-methodes vergelijken met bestaande PDB-entries om gekende actieve plaatsen, ligandbindingsplaatsen en DNA-bindingsplaatsen te vinden. Voorbeeld: PDB 5p21.</p>",
          result: "Een rapport met resultaten van tientallen methodes in drie groepen.",
          uses: ["uniprot", "ec"],
          confuse: [{ with: "P2Rank", diff: "ProFunc zoekt ook gekende sites (templates); P2Rank zoekt geen gekende sites maar scoort elke holte." }],
          exam: "ProFunc combines sequence-based methods (BLAST, FASTA, InterProScan), structure-based methods (MSDfold and DALI fold matching, HTH motif, nests, clefts) and 3D template methods.",
          page: "../chapter_7/7.01_protein_function.html"
        },
        {
          id: "p2rank",
          name: "P2Rank",
          full: "",
          problem: "Hoe voorspel je ligandbindingsplaatsen zonder te zoeken naar gekende plaatsen?",
          short: "<b>P2Rank</b> (Krivák en Hoksza, 2018) is een <b>machine-learning</b>-methode die bindingsholtes rechtstreeks uit de <b>3D-structuur</b> vindt. Anders dan <b>template methods</b> zoekt het geen gekende plaatsen: het analyseert vorm en <b>fysisch-chemische</b> eigenschappen van het oppervlak en geeft elke holte een <b>kans</b> op ligandbinding. Gebruik: annotatie, <b>drug targets</b>, <b>docking</b>; ook op AlphaFold-modellen.",
          vs: "Hier: P2Rank = geleerd, kans per holte, geen templates. <b>Template methods</b>: zoeken gekende plaatsen uit de PDB.",
          story: "<p>Een <b>ligand</b> is een molecule dat aan het eiwit bindt: een substraat, een cofactor of een remmer. Veel eiwitten hebben holtes in het oppervlak waar liganden passen, en waar die zitten en hoe ze chemisch zijn, zegt vaak veel over de functie.</p><p><b>P2Rank</b> (Krivák en Hoksza, 2018) is een methode met <b>machine learning</b>: een programma dat patronen leerde uit voorbeelden. Het vindt mogelijke bindingsholtes rechtstreeks uit de 3D-structuur. Anders dan templatemethodes zoekt het niet naar gekende plaatsen; het analyseert de vorm en de fysisch-chemische eigenschappen van oppervlaktegebieden en geeft elke holte een kans dat ze een ligand bindt. Gebruik: functionele annotatie, het vinden van doelwitten voor geneesmiddelen, en docking (hoofdstuk 8). Moderne voorspelling combineert sequentie, structuurvergelijking en AI: ProFunc en P2Rank werken ook op betrouwbare modellen, bv. van AlphaFold (hoofdstuk 9).</p>",
          result: "Een lijst van holtes, elk met een kans op ligandbinding.",
          confuse: [{ with: "ProFunc", diff: "ProFunc gebruikt ook templates van gekende sites; P2Rank niet." }],
          exam: "P2Rank is a machine-learning method that predicts ligand-binding pockets from the 3D structure without templates, scoring each pocket with a probability; it also works on high-confidence AlphaFold models.",
          page: "../chapter_7/7.01_protein_function.html"
        }
      ]
    }
  ]
};
