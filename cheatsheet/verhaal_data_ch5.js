// Chapter 5 – story data for the "Verhalen" page: the databases (box T) apart from the tools and formats that use them.
// Sources: chapter_5/5.01–5.04 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 5,
  title: "Databases and formats",
  big: "Where are 3D structures stored, in which file format, and which tools find, compare and classify them?",
  bigNl: "Waar worden 3D-structuren bewaard, in welk bestandsformaat, en welke tools zoeken, vergelijken en ordenen ze?",
  intro: "<p>Hoofdstuk 4 maakte structuren; hoofdstuk 5 zegt waar ze naartoe gaan en hoe je ze terugvindt. Bovenaan staan de <b>databases</b>: de <b>PDB</b> (het ene wereldarchief van experimentele structuren), NCBI's <b>Entrez</b>, <b>MMDB</b> (de PDB met extra's) en <b>CDD</b> (modellen van geconserveerde domeinen). Daaronder de tools die erin zoeken.</p><p>Eerst de PDB zelf: wie ze beheert en hoe je zoekt. Dan de bestandsformaten: het oude <b>PDB format</b> met vaste kolommen, het officiële <b>PDBx/mmCIF</b> en het XML-broertje <b>PDBML</b>. Dan de NCBI-tools: <b>VAST</b> zoekt gelijkaardige vormen, <b>CD-search</b> zoekt domeinen in een sequentie, <b>CDART</b> zoekt eiwitten met dezelfde domeinen. Dan <b>PDBsum</b> en <b>DALI</b>, en ten slotte de twee grote stambomen van domeinen: <b>SCOP</b> en <b>CATH</b>. Hoofdstuk 6 gebruikt PROCHECK om de kwaliteit te beoordelen; hoofdstuk 9 voorspelt de structuren die (nog) niet in de PDB zitten.</p>",
  resultLabel: "Wat je krijgt",
  mapLabel: "De tools en formaten: elke bak beantwoordt één vraag, met de databanken hierboven",
  usesLabel: "Zoekt in",
  // ───────────────────────────── T DATABASES ─────────────────────────────
  tools: {
    id: "tools", n: "T", color: "#4a5568",
    q: "Databases: the archives that the tools below search in",
    qNl: "Databanken: de archieven waarin de tools hieronder zoeken",
    nl: "Dit zijn de verzamelingen data zelf. De tools in de bakken eronder zoeken erin, vergelijken of ordenen wat erin zit.",
    items: [
      {
        id: "pdb",
        name: "PDB (Protein Data Bank)",
        full: "Protein Data Bank",
        problem: "Waar worden alle experimenteel bepaalde 3D-structuren bewaard?",
        short: "De <b>PDB</b> is het ene archief van <b>experimenteel bepaalde</b> 3D-structuren van macromoleculen (eiwitten, DNA, RNA, complexen). Elke entry heeft een <b>PDB ID</b> van <b>vier tekens</b> (bv. 6VXX). Opgericht in <b>1971</b> door <b>Walter Hamilton</b> in Brookhaven, met 7 structuren. Als regel <b>geen berekende modellen</b>.",
        vs: "Hier: PDB = experimentele structuren. <b>Homology models</b>: berekend, staan in andere databanken (hoofdstuk 9).",
        story: "<p>In 1971 vroegen wetenschappers om één centraal informatiesysteem voor de structuren van macromoleculen. <b>Walter Hamilton</b> richtte daarop in het Brookhaven National Laboratory (VS) de <b>Protein Data Bank</b> op. Ze begon met 7 structuren; vandaag zijn het er honderdduizenden.</p><p>De PDB bevat 3D-structuren van eiwitten, DNA, RNA en hun complexen, allemaal <b>experimenteel</b> bepaald met X-ray, NMR of elektronenmicroscopie. Berekende modellen horen er als regel niet in; die vind je elders (hoofdstuk 9). Elke structuur heeft een <b>PDB ID</b> van vier tekens, zoals 6VXX voor het Spike-eiwit van SARS-CoV-2. Bijna elke oefening begint met „zoek de structuur op”.</p>",
        result: "Eén archief en één code per structuur.",
        confuse: [{ with: "MMDB (Molecular Modeling Database)", diff: "MMDB is NCBI's kopie van de PDB-structuren, met extra informatie erbij." }],
        exam: "The PDB, founded in 1971 by Walter Hamilton at Brookhaven, is the archive of experimentally determined macromolecular structures, each with a four-character PDB ID; it holds no calculated models.",
        page: "../chapter_5/5.01_pdb.html"
      },
      {
        id: "entrez",
        name: "NCBI and Entrez",
        full: "National Center for Biotechnology Information",
        problem: "Waar vind je bij NCBI sequenties, literatuur en structuren samen?",
        short: "<b>NCBI</b> werd opgericht in <b>november 1988</b> als afdeling van de <b>NLM</b> (NIH, Bethesda). <b>Entrez</b> is de zoekmachine over <b>34</b> databanken (PubMed, Nucleotide, Protein, Structure, Conserved Domains…); de <b>E-utilities</b> zijn de API. Honderden miljoenen eiwitsequenties, maar maar ~168 000 structuren.",
        vs: "Hier: Entrez = zoekmachine over 34 NCBI-databanken. <b>E-utilities</b>: de programmeerinterface (API) van Entrez.",
        story: "<p>De National Library of Medicine (<b>NLM</b>) in Bethesda, op de campus van de NIH, is de grootste medische bibliotheek ter wereld. In november 1988 kreeg ze een afdeling voor bio-informatica: het <b>National Center for Biotechnology Information</b>, NCBI. Daar vind je onder meer GenBank (DNA-sequenties) en PubMed (literatuur).</p><p>Alles hangt aan één zoekmachine: <b>Entrez</b>, die in 34 databanken zoekt. Wil je dat je eigen programma vragen stelt, dan gebruik je de <b>E-utilities</b>, de API van Entrez. De tabel van de cursus toont een opvallend contrast: honderden miljoenen eiwitsequenties, maar maar ongeveer 168 000 structuren. Die kloof is de reden waarom structuurvoorspelling (hoofdstuk 9) belangrijk is. De structuurtools van NCBI zitten bij de Structure Group, op ncbi.nlm.nih.gov/Structure.</p>",
        result: "Eén ingang voor veel NCBI-databanken, ook voor programma's.",
        confuse: [{ with: "PDB (Protein Data Bank)", diff: "Entrez zoekt in NCBI's databanken (waaronder Structure/MMDB); de PDB is het wereldarchief van de wwPDB." }],
        exam: "NCBI was established in November 1988 as a division of the NLM; Entrez searches 34 databases and the E-utilities are its programming interface.",
        page: "../chapter_5/5.03_ncbi_structure_tools.html"
      },
      {
        id: "mmdb",
        name: "MMDB (Molecular Modeling Database)",
        full: "Molecular Modeling Database",
        problem: "Wat voegt NCBI toe aan de structuren uit de PDB?",
        short: "<b>MMDB</b> bevat de experimenteel bepaalde structuren van eiwitten, RNA en DNA, <b>afgeleid van de PDB</b>, met <b>value-added features</b>: expliciete <b>chemical graphs</b> (welk atoom aan welk), computationeel gevonden <b>3D domains</b> (om gelijkaardige structuren te zoeken) en links naar literatuur, gelijkaardige sequenties en gebonden chemicaliën.",
        vs: "Hier: MMDB = PDB-structuren plus NCBI-extra's. <b>PDB</b>: het oorspronkelijke wereldarchief.",
        story: "<p>NCBI maakt geen eigen experimenten. Het neemt de structuren van de PDB over en maakt er iets extra van: de <b>Molecular Modeling Database</b>. Die bevat dezelfde experimentele structuren van eiwitten, RNA en DNA, maar met toegevoegde waarde.</p><p>Drie dingen komen erbij. Een expliciete <b>chemical graph</b>: welk atoom met welk verbonden is. Door de computer gevonden <b>3D domains</b>, compacte deelstructuren, die gebruikt worden om gelijkaardige structuren te vinden (dat doet VAST). En links naar de literatuur, naar gelijkaardige sequenties en naar informatie over de chemische stoffen die aan de structuur gebonden zijn.</p>",
        result: "De PDB-structuren, verrijkt en gekoppeld aan de rest van NCBI.",
        confuse: [{ with: "PDB (Protein Data Bank)", diff: "MMDB is afgeleid van de PDB en voegt grafen, domeinen en links toe." }],
        exam: "MMDB holds experimentally determined structures derived from the PDB, with value-added features such as explicit chemical graphs, computationally identified 3D domains and links.",
        page: "../chapter_5/5.03_ncbi_structure_tools.html"
      },
      {
        id: "cdd",
        name: "CDD and PSSMs",
        full: "Conserved Domain Database, position-specific scoring matrix",
        problem: "Waar staan de modellen van geconserveerde domeinen waarmee je een sequentie kan scannen?",
        short: "<b>CDD</b> is een verzameling van <b>meer dan 50 000</b> modellen van geconserveerde domeinen, elk gebouwd uit een goed geannoteerde <b>multiple sequence alignment</b> en bewaard als <b>PSSM</b> (per positie een score voor elk aminozuur; geconserveerde posities scoren hoog). Gekoppeld aan 3D-structuren. Deels <b>NCBI-curated</b>, deels <b>geïmporteerd</b> uit <b>Pfam</b> en <b>SMART</b>.",
        vs: "Hier: CDD = de databank van domeinmodellen. <b>CD-search</b>: de tool die je sequentie tegen CDD zoekt.",
        story: "<p>Veel eiwitten bestaan uit meerdere domeinen, elk met een eigen evolutionaire oorsprong en functie. Een <b>conserved domain</b> herken je aan een patroon dat in veel sequenties terugkomt. De <b>Conserved Domain Database</b> verzamelt modellen van zulke domeinen: meer dan 50 000, gekoppeld aan 3D-structuren en aan andere NCBI-databanken.</p><p>Elk model is een <b>PSSM</b>, een position-specific scoring matrix (ook profiel genoemd). Je neemt een uitlijning van veel versies van het domein, en geeft per positie elk van de 20 aminozuren een score: waar altijd hetzelfde aminozuur staat, krijgt dat een hoge score. Een nieuwe sequentie past goed als ze op de geconserveerde posities het „juiste” aminozuur heeft. CDD heeft twee delen: modellen die NCBI zelf cureert (oude domeinen in families ingedeeld), en modellen die het importeert uit andere domeinbanken zoals <b>Pfam</b> en <b>SMART</b>. Dit is examenvraag 8B.</p>",
        result: "Meer dan 50 000 domeinprofielen om sequenties mee te scannen.",
        confuse: [{ with: "CD-search", diff: "CDD is de databank; CD-search is de zoektocht ermee." }],
        exam: "CDD is a collection of more than 50 000 conserved-domain models stored as PSSMs built from multiple sequence alignments, partly NCBI-curated and partly imported from Pfam and SMART.",
        page: "../chapter_5/5.03_ncbi_structure_tools.html"
      }
    ]
  },
  hangers: [
    // ───────────────────────────── 1 PDB ORGANISATION + SEARCH ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "The PDB in practice: who runs it, how to search it, and what an entry shows",
      qNl: "De PDB in de praktijk: wie ze beheert, hoe je zoekt en wat een entry toont",
      nl: "Een internationale organisatie houdt één archief bij. Op de RCSB-website zoek je met een code, een zin of een combinatie van voorwaarden.",
      items: [
        {
          id: "wwpdb",
          name: "RCSB, wwPDB and its members",
          full: "",
          problem: "Wie beheert de PDB vandaag, en waar kan je structuren indienen?",
          short: "Sinds <b>1998</b> beheert de <b>RCSB</b> (VS) de PDB (rcsb.org). In <b>2003</b> kwam de <b>wwPDB</b>: één internationaal archief. Leden: <b>RCSB PDB</b> (VS), <b>PDBe</b> (Europa), <b>PDBj</b> (Japan), <b>BMRB</b> (NMR, 2006) en <b>EMDB</b> (EM, 2022). <b>Depositors</b>: structuurbiologen (X-ray, NMR, EM). RCSB heeft vier diensten; deposition, validation en biocuration via <b>OneDep</b>.",
          vs: "Hier: wwPDB (2003) = de internationale organisatie, één archief. <b>RCSB</b>: één lid, in de VS, beheert sinds 1998.",
          story: "<p>In 1998 werd de <b>RCSB</b> (Research Collaboratory for Structural Bioinformatics), een Amerikaanse groep instituten, verantwoordelijk voor de PDB. In 2003 werd de <b>wwPDB</b> opgericht: zo is er één PDB-archief voor de hele wereld, beheerd door een internationale organisatie. Haar leden zijn de plekken waar je data kan indienen, laten verwerken en weer verspreiden: RCSB PDB (VS), <b>PDBe</b> (Europa) en <b>PDBj</b> (Japan), later aangevuld met <b>BMRB</b> (NMR-data, 2006) en <b>EMDB</b> (elektronenmicroscopie, 2022).</p><p>Wie dient structuren in? Structuurbiologen die X-ray, NMR of 3D-EM gebruiken: de <b>depositors</b>. Wie gebruikt de website? Onderzoekers, leraren en studenten. De RCSB biedt vier diensten: deposition, validation en biocuration (experts die data met de hand nakijken); archiefbeheer en toegang; data exploration; en outreach en education (zoals PDB-101). In 2021 kreeg de website een volledig nieuw ontwerp, met links naar meer dan 40 externe databanken.</p>",
          result: "Eén archief, beheerd door een internationaal netwerk van vijf leden.",
          uses: ["pdb"],
          confuse: [{ with: "PDB (Protein Data Bank)", diff: "de PDB is het archief; RCSB en wwPDB zijn de organisaties die het beheren." }],
          exam: "The RCSB has managed the PDB since 1998; the wwPDB was founded in 2003 to have one single archive, with members RCSB PDB, PDBe, PDBj, BMRB (2006) and EMDB (2022).",
          page: "../chapter_5/5.01_pdb.html"
        },
        {
          id: "search",
          name: "Basic and advanced search on rcsb.org",
          full: "",
          problem: "Hoe vind je een structuur op de RCSB-website?",
          short: "<b>Basic search</b> (vak bovenaan, <b>Elastic Search</b>): typ een <b>PDB ID</b> → meteen de <b>Structure Summary Page</b>. Een hele zin: tussen <b>dubbele aanhalingstekens</b>, anders <b>false positives</b>. Twijfel: wacht op het <b>drop-down</b>-menu. <b>Advanced search</b>: een query builder die attribute-, sequence-, structure- en chemical search combineert met <b>AND, OR, NOT</b>.",
          vs: "Hier: basic search = één vak, ID of zin. <b>Advanced search</b>: voorwaarden combineren met AND, OR, NOT.",
          story: "<p>Bovenaan elke pagina van rcsb.org staat een zoekvak, met de zoekmachine <b>Elastic Search</b> erachter. Ken je de code, typ dan de vier tekens van het <b>PDB ID</b> en je springt meteen naar de <b>Structure Summary Page</b>. Zoek je een hele zin, zet ze dan tussen dubbele aanhalingstekens. Zonder aanhalingstekens krijg je elke structuur die ergens één van de woorden bevat: veel <b>false positives</b>. Weet je niet goed wat te typen, typ dan een term en wacht op het uitklapmenu met voorstellen per categorie (bv. alle SARS-CoV-2-structuren via Source Organism). Te veel resultaten? Verfijn op attribuut of sorteer op score, datum, ID of resolutie.</p><p>Wil je meer vragen tegelijk stellen, gebruik dan <b>Advanced Search</b>, net onder het zoekvak. Daar bouw je een vraag uit stukken: een attribuut (organisme, methode, resolutie), sequentiegelijkenis, structuurgelijkenis of een chemische stof, en je combineert ze met de booleaanse operatoren AND, OR en NOT, zoals in een programmeertaal.</p>",
          result: "De juiste structuur, of een lijst die je verder filtert.",
          uses: ["pdb"],
          confuse: [{ with: "Entry tabs: Summary, Annotations, Sequence, Experiment", diff: "zoeken brengt je naar een entry; de tabs tonen wat er in die entry zit." }],
          exam: "Typing a four-character PDB ID in the basic search goes straight to the Structure Summary Page; phrases need double quotes; Advanced Search combines search types with AND, OR and NOT.",
          page: "../chapter_5/5.01_pdb.html"
        },
        {
          id: "tabs",
          name: "Entry tabs: Summary, Annotations, Sequence, Experiment",
          full: "",
          problem: "Wat vind je allemaal op de pagina van één PDB-entry?",
          short: "<b>Structure Summary</b>: samenvatting, literatuur, macromoleculen, suikers, liganden; onderaan experiment, validatie, geschiedenis. <b>Annotations</b>: domeinen volgens <b>SCOP</b> en <b>CATH</b>, eiwitfamilie, genproduct. <b>Sequence</b>: de <b>Protein Feature View</b>, elke keten uitgelijnd op <b>UniProtKB</b> met rijen kenmerken. <b>Experiment</b>: data vastgelegd bij indiening met <b>OneDep</b>.",
          vs: "Hier: Annotations-tab = SCOP- en CATH-domeinen. <b>Sequence-tab</b>: uitlijning op UniProtKB met kenmerken.",
          story: "<p>Elke entry, zoals het Spike-eiwit 6VXX, heeft een <b>Structure Summary Page</b> met een korte samenvatting en vakken voor de literatuur, de macromoleculen, de suikerketens en de kleine moleculen (liganden); onderaan staan de experimentele data, de validatie, de geschiedenis van de entry en de financiering. Daarnaast zijn er tabs.</p><p>De tab <b>Annotations</b> toont extra info: de domeinen volgens SCOP en CATH (bak 5), de eiwitfamilie en het genproduct. De tab <b>Sequence</b> toont de <b>Protein Feature View</b>: de sequentie van elke keten uitgelijnd op de referentiesequentie in UniProtKB, met rijen voor secundaire structuur, uitschieters uit het validatierapport, disulfidebruggen, ligandbindingsplaatsen, mutaties, domeinen en meer; je kan inzoomen tot op één aminozuur. De tab <b>Experiment</b> vat de experimentele data samen die bij het indienen werden vastgelegd met <b>OneDep</b>, het ene systeem voor deposition, biocuration en validation.</p>",
          result: "Alle info over één structuur, per onderwerp in een tab.",
          uses: ["pdb"],
          confuse: [{ with: "PDBsum", diff: "de RCSB-tabs tonen de entry op rcsb.org; PDBsum is een aparte databank met tekeningen per entry (EBI)." }],
          exam: "The Annotations tab shows SCOP and CATH domain annotation; the Sequence tab aligns each chain to UniProtKB in the Protein Feature View; the Experiment tab summarises data captured with OneDep.",
          page: "../chapter_5/5.01_pdb.html"
        }
      ]
    },
    // ───────────────────────────── 2 FORMATS ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "File formats: how a structure is written as text (PDB, PDBx/mmCIF, PDBML)",
      qNl: "Bestandsformaten: hoe een structuur als tekst wordt opgeschreven (PDB, PDBx/mmCIF, PDBML)",
      nl: "Een structuurbestand is tekst met elk atoom en zijn x, y, z. Examenvraag 8A toont twee stukjes tekst: je moet het formaat in één oogopslag herkennen.",
      items: [
        {
          id: "pdbformat",
          name: "PDB format",
          full: "Legacy PDB file format",
          problem: "Hoe ziet het klassieke structuurbestand eruit?",
          short: "Een verzameling <b>fixed-format records</b>: elk veld op <b>vaste kolommen</b>. Max <b>80 tekens</b> per lijn; de eerste <b>6 kolommen</b> geven het record (HEADER, SOURCE, REMARK, <b>ATOM</b>). Einde lijn CR LF of LF; Griekse letters voluit (alpha). ATOM: atoomnummer, atoomnaam, residu, keten, residunummer, <b>x, y, z</b>. <b>Frozen</b> sinds versie <b>3.30 (2012)</b>.",
          vs: "Hier: PDB format = vaste kolommen, ATOM-records. <b>PDBx/mmCIF</b>: _category.attribute en loop_-tabellen.",
          story: "<p>Het oudste formaat dateert in de kern nog van de eerste structuren van 1971. Omdat het eenvoudig is en consequent gebruikt werd, is het nog altijd een van de populairste manieren om structuren uit te wisselen. Een PDB-bestand is een verzameling <b>records</b> met een vast formaat: elk gegeven staat op vaste kolomposities op de lijn. Er zijn veel recordtypes, zoals HEADER, SOURCE, REMARK en ATOM.</p><p>De regels: hoogstens 80 tekens per lijn. De eerste zes kolommen bevatten de naam van het record, links uitgelijnd, zodat elke lijn zegt wat ze is. Het einde van een lijn is CR LF (Windows) of alleen LF (Unix), en Griekse letters schrijf je voluit. Het <b>ATOM</b>-record geeft per atoom: nummer, naam, residunaam, kettingletter, residunummer en de x-, y-, z-coördinaten in Å. Voor een programmeur: lees op kolomposities, niet op spaties. De vaste breedtes zijn ook de grens: zeer grote structuren moesten over meerdere entries verdeeld worden. De laatste versie is 3.30 uit 2012; het formaat is nu <b>frozen</b>.</p>",
          result: "Eenvoudige, populaire tekst met vaste kolommen, maar bevroren en beperkt.",
          uses: ["pdb"],
          confuse: [{ with: "PDBx/mmCIF", diff: "PDB format: vaste kolommen en limieten; mmCIF: benoemde items, geen limieten, het officiële formaat." }],
          exam: "The PDB format consists of fixed-format records with at most 80 characters per line and the record name in columns 1–6; it has been frozen since version 3.30 (2012).",
          page: "../chapter_5/5.02_file_formats.html"
        },
        {
          id: "mmcif",
          name: "PDBx/mmCIF",
          full: "Macromolecular Crystallographic Information File",
          problem: "Wat is het officiële bestandsformaat van de PDB vandaag?",
          short: "<b>CIF</b> (Hall, 1991, <b>IUCr</b>, gebaseerd op <b>STAR</b>) → <b>mmCIF</b> voor macromoleculen → <b>PDBx/mmCIF</b>: officieel werkformaat van de wwPDB en standaard archiefformaat sinds <b>2014</b>. <b>Geen limieten</b> (geen split entries); elk item gedefinieerd in de <b>PDBx Exchange Data Dictionary</b>. Syntax: <b>_category.attribute</b>, key–value of <b>loop_</b>-tabel, # commentaar, ; voor meerdere lijnen.",
          vs: "Hier: mmCIF = officieel sinds 2014, geen limieten. <b>PDB format</b>: bevroren sinds 2012, vaste kolommen.",
          story: "<p>Het verhaal begint bij <b>CIF</b>, de Crystallographic Information File, gemaakt door Hall in 1991 voor de <b>IUCr</b> (de internationale unie van kristallografen), om experimenten met kleine moleculen te archiveren. CIF volgt een beperkte versie van <b>STAR</b>, die data organiseert als namen en waarden. <b>mmCIF</b> breidde het uit naar macromoleculen, en <b>PDBx/mmCIF</b> is de versie van de PDB. Het is het officiële werkformaat van de wwPDB en sinds 2014 het standaard archiefformaat; alle verwerking gebeurt erin, en elk item van het oude formaat heeft er een tegenhanger.</p><p>Twee grote voordelen: elk gegeven is precies gedefinieerd in de PDBx Exchange Data Dictionary, en er zijn geen limieten op atomen, residuen of ketens, dus geen opgesplitste entries. De syntax herken je meteen. Elke naam begint met een underscore en bestaat uit categorie, punt, attribuut (zoals table.column in SQL): <b>_audit_conform.dict_name</b>. Een waarde staat ernaast (key–value), of je maakt een tabel met het woord <b>loop_</b>, dan de kolomnamen, dan de rijen. Lijnen met # zijn commentaar, tekst met spaties staat tussen aanhalingstekens, en tekst over meerdere lijnen tussen twee lijnen die met ; beginnen. De coördinaten staan in de categorie <b>ATOM_SITE</b>.</p>",
          result: "Het officiële, onbeperkte formaat met benoemde, gedefinieerde items.",
          uses: ["pdb"],
          confuse: [{ with: "PDBML", diff: "mmCIF schrijft _category.attribute en loop_; PDBML schrijft dezelfde data in XML-tags." }],
          exam: "PDBx/mmCIF has been the standard PDB archive format since 2014; data names are _category.attribute, either as key–value pairs or as loop_ tables, with no limits on atoms or chains.",
          page: "../chapter_5/5.02_file_formats.html"
        },
        {
          id: "pdbml",
          name: "PDBML",
          full: "Protein Data Bank Markup Language",
          problem: "Hoe schrijf je dezelfde structuurdata in XML?",
          short: "<b>PDBML</b> is dezelfde PDB-data in <b>XML</b> (data tussen benoemde tags, zoals HTML), gedefinieerd door het XML-schema van de PDB Exchange Data Dictionary. Eén atoom neemt veel lijnen, dus zijn er drie vormen: <b>fully marked-up</b>, <b>zonder atoomrecords</b>, en met een <b>space-efficient</b> codering van de atoomrecords.",
          vs: "Hier: PDBML = XML-tags zoals &lt;PDBx:atom_site&gt;. <b>PDBx/mmCIF</b>: _category.attribute-namen, geen tags.",
          story: "<p>Wie met XML werkt, kan de PDB-data ook zo krijgen: <b>PDBML</b>, de Protein Data Bank Markup Language. XML zet elke waarde tussen benoemde tags, zoals HTML. De toegelaten tags liggen vast in het XML-schema van de PDB Exchange Data Dictionary; het beschrijft dus dezelfde data als mmCIF.</p><p>Het nadeel zie je meteen: één atoom, met zijn naam, residu en drie coördinaten, neemt al snel tien lijnen. Daarom levert men PDBML in drie vormen (Westbrook en collega's, 2005): volledig opgemaakt (elke waarde in een eigen tag), zonder de atoomrecords (alles behalve de coördinaten), en met een zuiniger codering van de atoomrecords.</p>",
          result: "Dezelfde data in XML, in drie varianten om de grootte te beperken.",
          uses: ["pdb"],
          confuse: [{ with: "PDBx/mmCIF", diff: "PDBML herken je aan &lt;tags&gt;; mmCIF aan _category.attribute en loop_." }],
          exam: "PDBML represents PDB data in XML and is provided fully marked-up, without atom records, or with a more space-efficient encoding of the atom records.",
          page: "../chapter_5/5.02_file_formats.html"
        }
      ]
    },
    // ───────────────────────────── 3 NCBI TOOLS ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "NCBI tools: similar 3D structures (VAST) and conserved domains (CD-search, CDART)",
      qNl: "NCBI-tools: gelijkaardige 3D-structuren (VAST) en geconserveerde domeinen (CD-search, CDART)",
      nl: "De NCBI Structure Group werkt op twee terreinen: structuren en gelijkaardige structuren, en domeinen in sequenties. Examenvraag 8B vraagt CDD en CD-search uit te leggen.",
      items: [
        {
          id: "vast",
          name: "VAST and VAST+",
          full: "Vector Alignment Search Tool",
          problem: "Hoe vind je structuren met een gelijkaardige 3D-vorm, ook als de sequentie niets verraadt?",
          short: "<b>VAST</b> zoekt gelijkaardige 3D-structuren op <b>zuiver geometrische</b> criteria: het vergelijkt vormen, geen sequenties. Zo vind je <b>distant homologs</b> die sequentievergelijking niet herkent. VAST vergelijkt <b>individuele moleculen of 3D-domeinen</b>; <b>VAST+</b> vergelijkt <b>hele complexen</b> (de <b>biological unit</b>). Al vooraf berekend voor heel MMDB; bekijken in <b>iCn3D</b>.",
          vs: "Hier: VAST = één molecule of domein. <b>VAST+</b>: hele complexen, de biologische eenheid.",
          story: "<p>Je hebt een structuur en vraagt je af: welke andere structuren hebben dezelfde vorm? Sequentievergelijking schiet tekort voor verre verwanten, want na lange evolutie lijken hun sequenties niet meer op elkaar, terwijl de vorm vaak bewaard blijft. <b>VAST</b>, de Vector Alignment Search Tool, vergelijkt daarom alleen geometrie. Zo vindt het <b>distant homologs</b>.</p><p>De originele VAST vergelijkt individuele eiwitmoleculen of individuele 3D-domeinen. <b>VAST+</b> gaat een stap verder en vergelijkt hele complexen: het zoekt structuren die lijken op de <b>biological unit</b> van jouw structuur, de groep ketens die in de cel samenwerkt. Het gebruik is eenvoudig: geef een PDB-code in op de pagina „VAST+ Similar Structures” (voorbeeld 4KH1). Omdat VAST al op elk eiwit in MMDB gedraaid heeft, staat het antwoord meteen klaar. Je kan filteren, en elke overeenkomst bekijken als 3D-superpositie in de webapp <b>iCn3D</b>.</p>",
          result: "Een lijst van structuren met dezelfde vorm, ook verre verwanten.",
          uses: ["mmdb"],
          confuse: [{ with: "DALI", diff: "beide vergelijken 3D-structuren; VAST is de NCBI-tool op MMDB, DALI de klassieke webserver met vier soorten vergelijkingen." }],
          exam: "VAST finds similar 3D structures by purely geometric criteria, which reveals distant homologs; VAST+ compares whole macromolecular complexes (the biological unit).",
          page: "../chapter_5/5.03_ncbi_structure_tools.html"
        },
        {
          id: "rpsblast",
          name: "PSI-BLAST vs RPS-BLAST",
          full: "Position-Specific Iterated BLAST, Reverse Position-Specific BLAST",
          problem: "Hoe zoek je met profielen in plaats van met één sequentie?",
          short: "<b>PSI-BLAST</b>: eerst gewone BLAST, dan een <b>PSSM</b> uit de beste hits, en die PSSM is de <b>query</b> voor een nieuwe zoektocht; dat <b>herhaalt</b> zich (iteratief). <b>RPS-BLAST</b>: de PSSMs bestaan al (CDD); jouw <b>ene sequentie</b> is de query, de PSSMs zijn de <b>subject</b>; <b>één keer</b>, geen iteratie. Daarom „reverse”.",
          vs: "Hier: RPS-BLAST = sequentie zoekt in profielen, één ronde. <b>PSI-BLAST</b>: profiel zoekt in sequenties, iteratief.",
          story: "<p>Gewone BLAST vergelijkt één sequentie met een databank van sequenties. <b>PSI-BLAST</b> wil ook verre familie vinden. Het doet eerst een gewone BLAST, maakt een uitlijning van de beste hits en zet die om in een <b>PSSM</b> (een profiel met hoge scores op geconserveerde posities). Dan zoekt het opnieuw, maar nu met dat profiel als vraag (<b>query</b>). Elke ronde levert nieuwe hits, die het profiel verfijnen voor de volgende ronde: het is iteratief.</p><p><b>RPS-BLAST</b> draait dat om. Hier bestaan de profielen al: CDD heeft er meer dan 50 000, één per domein. Jouw ene sequentie is de query, en die wordt vergeleken met alle profielen, die nu het doorzochte materiaal zijn (de <b>subject</b>). Eén ronde volstaat, zonder herhaling. Het woord „reverse” zegt precies dat: de rol van de PSSM is omgedraaid. CD-search gebruikt RPS-BLAST.</p>",
          result: "Twee manieren om profielen te gebruiken: als vraag (PSI) of als databank (RPS).",
          uses: ["cdd"],
          confuse: [{ with: "CD-search", diff: "RPS-BLAST is het algoritme; CD-search is de NCBI-tool die het gebruikt op CDD." }],
          exam: "In PSI-BLAST the PSSM is the query and the search is iterated; in RPS-BLAST, used by CD-search, the single sequence is the query, pre-calculated PSSMs are the subject, and it runs in one pass.",
          page: "../chapter_5/5.03_ncbi_structure_tools.html"
        },
        {
          id: "cdsearch",
          name: "CD-search",
          full: "Conserved Domain search",
          problem: "Welke geconserveerde domeinen zitten er in mijn eiwitsequentie?",
          short: "<b>CD-search</b> zoekt <b>CDD</b> af met een eiwit- (of nucleotide-)sequentie om de <b>conserved domains</b> erin te vinden, met <b>RPS-BLAST</b>. Resultaat: een grafiek met de domeinen als balken (<b>specific hits</b>, <b>superfamilies</b>, binding en active sites), een lijst met naam, accession, interval en <b>E-value</b>, en de uitlijning met geconserveerde residuen in rood.",
          vs: "Hier: CD-search = welke domeinen in mijn eiwit. <b>CDART</b>: welke andere eiwitten dezelfde domeinen in dezelfde volgorde hebben.",
          story: "<p>Je hebt een eiwitsequentie en wil weten uit welke domeinen ze bestaat. Dat is precies de vraag van het praktijkdeel van het voorbeeldexamen: „geef de domeinsamenstelling”. Je plakt de sequentie (of een code zoals NP_004351, het menselijke E-cadherine) in <b>CD-search</b>. Achter de schermen vergelijkt RPS-BLAST je sequentie met alle profielen in CDD.</p><p>Het resultaat heeft drie delen. Bovenaan een grafiek van je sequentie met elk gevonden domein als balk: <b>specific hits</b> (een zekere match met één bepaald domeinmodel), <b>superfamilies</b> (een groep verwante modellen) en ook bindingsplaatsen en actieve plaatsen. Daaronder een lijst; klik op het plusje voor de naam, de accession (met link naar de PSSM), een beschrijving, het interval in je sequentie en de <b>E-value</b> (hoeveel even goede hits je bij toeval zou verwachten; klein = overtuigend). En de uitlijning van dat stuk met het domeinmodel, met geconserveerde residuen in rood.</p>",
          result: "De domeinkaart van je eiwit, met posities en E-values.",
          uses: ["cdd"],
          confuse: [{ with: "CDD and PSSMs", diff: "CD-search is de zoektocht; CDD is de databank waarin gezocht wordt." }],
          exam: "CD-search searches CDD with a protein sequence using RPS-BLAST to find the conserved domains in that protein, showing specific hits, superfamilies, intervals and E-values.",
          page: "../chapter_5/5.03_ncbi_structure_tools.html"
        },
        {
          id: "cdart",
          name: "CDART",
          full: "Conserved Domain Architecture Retrieval Tool",
          problem: "Welke andere eiwitten hebben dezelfde domeinen in dezelfde volgorde?",
          short: "De <b>domain architecture</b> van een eiwit is zijn reeks geconserveerde domeinen in een vaste volgorde. <b>CDART</b> zoekt in de eiwitdatabank naar eiwitten met een <b>gelijkaardige domeinsamenstelling</b>. Elke hit is één unieke architectuur; eiwitten met dezelfde architectuur worden gegroepeerd. Filteren op <b>taxonomische groepen</b> of op domein-superfamilies.",
          vs: "Hier: CDART = andere eiwitten met dezelfde domeinen. <b>CD-search</b>: de domeinen in jouw ene eiwit.",
          story: "<p>Met CD-search weet je welke domeinen in je eiwit zitten, bijvoorbeeld domein A, dan twee keer B, dan C. Die reeks in die volgorde heet de <b>domain architecture</b>. De volgende vraag: welke andere eiwitten zijn op dezelfde manier opgebouwd?</p><p>Dat beantwoordt <b>CDART</b>, de Conserved Domain Architecture Retrieval Tool. Het zoekt in de eiwitdatabank naar eiwitten met een gelijkaardige domeinsamenstelling. Elke hit is één unieke architectuur, en alle sequenties met die architectuur worden samen gegroepeerd. Je kan de resultaten filteren: eiwitten van bepaalde groepen organismen opnemen of uitsluiten, of eiwitten met bepaalde domein-superfamilies. Het voorbeeld van de cursus is NP_081086.</p>",
          result: "Groepen eiwitten die dezelfde domeinarchitectuur delen.",
          uses: ["cdd"],
          confuse: [{ with: "CD-search", diff: "CD-search vindt de domeinen in één eiwit; CDART vindt andere eiwitten met dezelfde opbouw." }],
          exam: "CDART searches the protein database for proteins with a similar domain architecture, grouping sequences per architecture and filtering by taxonomy or superfamily.",
          page: "../chapter_5/5.03_ncbi_structure_tools.html"
        }
      ]
    },
    // ───────────────────────────── 4 PDBSUM + DALI ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "Summarising and comparing structures: PDBsum (picture summary) and DALI (3D comparison)",
      qNl: "Structuren samenvatten en vergelijken: PDBsum (samenvatting in beelden) en DALI (3D-vergelijking)",
      nl: "PDBsum toont per structuur een overzicht in tekeningen. DALI vergelijkt een structuur met andere structuren.",
      items: [
        {
          id: "pdbsum",
          name: "PDBsum (with PROCHECK)",
          full: "",
          problem: "Hoe krijg je in één oogopslag een overzicht van wat er in een structuur zit?",
          short: "<b>PDBsum</b> is een <b>pictorial database</b> met een overzicht per PDB-structuur (<b>Laskowski</b>, <b>EBI</b>). Tabs: Top page, Protein (<b>wiring diagram</b>), DNA/RNA (<b>NUCPLOT</b>), Ligands (<b>LIGPLOT</b>), Prot-prot (interfaces), <b>Clefts</b> (top tien op volume), Links. Bevat <b>PROCHECK</b> (stereochemische kwaliteit, Ramachandran-plot). Eigen model uploaden met <b>Generate</b>.",
          vs: "Hier: LIGPLOT = contacten met een ligand. <b>NUCPLOT</b>: contacten met DNA of RNA.",
          story: "<p><b>PDBsum</b> is een databank van tekeningen: voor elke structuur in de PDB geeft ze een beeldoverzicht. Ze wordt onderhouden door Laskowski en collega's aan het European Bioinformatics Institute (<b>EBI</b>). De info staat in tabs, en je ziet alleen de tabs die voor die entry zin hebben. De Top page vat samen. De tab Protein toont een <b>wiring diagram</b> (een plat schema van strengen, helices en motieven) en een topologiediagram per CATH-domein. DNA/RNA toont <b>NUCPLOT</b>, de contacten met het eiwit. Ligands toont <b>LIGPLOT</b>: een 2D-tekening van de residuen die een ligand raken, met waterstofbruggen als groene streepjes. Prot-prot tekent de raakvlakken tussen eiwitten, Clefts geeft de tien grootste spleten in het oppervlak op volume, en Links verwijst naar andere databanken.</p><p>PDBsum bevat ook <b>PROCHECK</b>, dat de stereochemische kwaliteit nakijkt (zijn bindingslengtes en hoeken normaal?) en onder meer een Ramachandran-plot tekent (hoofdstuk 6). Heb je zelf een model gebouwd, dan upload je het met <b>Generate</b> en krijg je alle analyses.</p>",
          result: "Een overzicht in tekeningen per structuur, met een kwaliteitscontrole erbij.",
          uses: ["pdb"],
          confuse: [{ with: "Entry tabs: Summary, Annotations, Sequence, Experiment", diff: "de RCSB-tabs staan op rcsb.org; PDBsum is een aparte EBI-databank met tekeningen zoals LIGPLOT." }],
          exam: "PDBsum is a pictorial database (Laskowski, EBI) summarising every PDB entry, with LIGPLOT for ligand contacts, the top ten clefts by volume and PROCHECK quality plots.",
          page: "../chapter_5/5.04_pdbsum_dali_scop_cath.html"
        },
        {
          id: "dali",
          name: "DALI",
          full: "Distance Alignment Matrix method",
          problem: "Lijkt mijn nieuwe structuur op iets dat al bekend is?",
          short: "<b>DALI</b> vergelijkt 3D-structuren; dat onthult gelijkenissen die sequentievergelijking niet ziet. Vier soorten: (1) <b>PDB search</b> (<b>heuristic</b>, snel), (2) <b>PDB25 search</b> (<b>exhaustive</b>, op een representatieve subset), (3) <b>pairwise</b> (met een lijst die jij kiest), (4) <b>all against all</b> (similarity matrix, <b>dendrogram</b>, multidimensional scaling).",
          vs: "Hier: PDB search = heuristisch, hele PDB. <b>PDB25 search</b>: exhaustief, op een representatieve subset.",
          story: "<p>Een onderzoeker heeft net een nieuwe structuur opgelost. Lijkt ze op iets dat al bekend is? 3D-structuren vergelijken kan biologisch interessante gelijkenissen tonen die je met sequenties niet ziet. <b>DALI</b> (naar de Distance Alignment Matrix-methode) is daarvoor de klassieker; de webserver draait al ongeveer 25 jaar.</p><p>DALI kent vier soorten vergelijkingen. Een <b>PDB search</b> vergelijkt je structuur met de hele PDB op een heuristische manier: met snelkoppelingen, snel maar niet elke vergelijking volledig. Een <b>PDB25 search</b> vergelijkt exhaustief (alles volledig), maar met een kleinere, representatieve subset. Een <b>pairwise</b> vergelijking doet het met een lijst die jij kiest. En <b>all against all</b> vergelijkt elke structuur in een set met elke andere, en geeft een gelijkenismatrix, een boomdiagram (<b>dendrogram</b>) en een 2D-kaart waar gelijkaardige structuren dicht bij elkaar liggen.</p>",
          result: "Lijsten, matrices en bomen van structuren die op elkaar lijken.",
          uses: ["pdb"],
          confuse: [{ with: "VAST and VAST+", diff: "beide vergelijken 3D-vormen; DALI heeft vier vergelijkingstypes, VAST is de NCBI-tool op MMDB." }],
          exam: "DALI compares 3D structures in four ways: heuristic PDB search, exhaustive PDB25 search, pairwise comparison, and all-against-all with a similarity matrix and dendrogram.",
          page: "../chapter_5/5.04_pdbsum_dali_scop_cath.html"
        }
      ]
    },
    // ───────────────────────────── 5 SCOP + CATH ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "Classifying domains: the SCOP and CATH family trees and their levels",
      qNl: "Domeinen indelen: de stambomen SCOP en CATH en hun niveaus",
      nl: "SCOP en CATH delen alle eiwitdomeinen in in niveaus van algemeen tot specifiek. De volgordes worden graag verwisseld; examenvraag 8C vraagt hoe CATH georganiseerd is.",
      items: [
        {
          id: "scoprules",
          name: "SCOP: evidence for common ancestry",
          full: "Structural Classification of Proteins",
          problem: "Wanneer mag je zeggen dat twee eiwitten van dezelfde voorouder afstammen?",
          short: "<b>SCOP</b> (1995, <b>Murzin</b>), <b>manueel</b> ingedeeld. Regels: sterke <b>sequentiegelijkenis alleen</b> volstaat als bewijs van gemeenschappelijke afstamming; <b>structuur én functie samen</b> volstaan ook; structuur alleen of functie alleen is <b>geen</b> sterk bewijs. Bij verre verwanten is <b>structuur meer bewaard dan sequentie</b>. Ingedeeld worden <b>domeinen</b>, niet hele eiwitten.",
          vs: "Hier: structuur + functie samen = bewijs. <b>Structuur alleen</b>: geen sterk bewijs van verwantschap.",
          story: "<p>In 1995 bouwden Murzin en collega's <b>SCOP</b>, de Structural Classification of Proteins: een indeling van alle eiwitten met gekende structuur volgens hun structurele en evolutionaire verwantschap. Het is handwerk: experts bekijken en vergelijken de structuren, geholpen door automatische tools.</p><p>De basis is een paar regels over bewijs. Eiwitten van dezelfde voorouder dragen daar een „herinnering” aan mee in sequentie, structuur en functie. Sterke sequentiegelijkenis alleen is genoeg bewijs. Sterke structuur- én functiegelijkenis samen ook, zelfs zonder sequentiegelijkenis. Maar alleen structuur, of alleen functie, is geen sterk bewijs. En belangrijk: bij verre verwanten blijft de structuur langer bewaard dan de sequentie; eiwitten die onherkenbaar veranderd zijn in sequentie, houden vaak de architectuur van de oude vouw. SCOP deelt <b>domeinen</b> in: een groot eiwit kan dus op meerdere plaatsen in SCOP staan. De opvolger <b>SCOP2</b> is geen boom meer maar een netwerk van knopen.</p>",
          result: "Duidelijke regels om verwantschap te bewijzen, ook zonder sequentiegelijkenis.",
          uses: ["pdb"],
          confuse: [{ with: "SCOP levels: family, superfamily, fold, class", diff: "deze kaart gaat over het bewijs voor verwantschap; die kaart over de vier niveaus." }],
          exam: "In SCOP, strong sequence similarity alone, or close structural and functional similarity together, is sufficient evidence of common ancestry; structure is more conserved than sequence in distant relatives.",
          page: "../chapter_5/5.04_pdbsum_dali_scop_cath.html"
        },
        {
          id: "scoplevels",
          name: "SCOP levels: family, superfamily, fold, class",
          full: "",
          problem: "In welke niveaus deelt SCOP de domeinen in?",
          short: "Van specifiek naar algemeen: <b>family</b> (duidelijke gemeenschappelijke oorsprong: sequentie-identiteit of zeer gelijke structuur en functie) → <b>superfamily</b> (lage sequentie-identiteit, maar structuur en functie wijzen op verwantschap) → <b>fold</b> (zelfde kern: zelfde elementen, schikking en verbindingen) → <b>class</b> (type secundaire structuur: all α, all β, α/β, α+β).",
          vs: "Hier: SCOP = family → superfamily → fold → class. <b>CATH</b>: class → architecture → topology → homologous superfamily.",
          story: "<p>SCOP heeft vier niveaus. De syllabus somt ze meestal van onder naar boven op. Onderaan de <b>family</b>: domeinen met een duidelijke gemeenschappelijke evolutionaire oorsprong, aangetoond door sequentie-identiteit of door extreem gelijkaardige structuur en functie. Daarboven de <b>superfamily</b>: families met lage sequentie-identiteit, maar met zo'n gelijkaardige structuur en functie dat men gelooft dat ze verwant zijn.</p><p>Daarboven de <b>fold</b>: superfamilies met dezelfde kernstructuur, dus dezelfde secundaire structuurelementen, in dezelfde schikking, met dezelfde verbindingen. Bovenaan de <b>class</b>: folds gegroepeerd volgens het type secundaire structuur, met de vier klassen van Levitt en Chothia uit hoofdstuk 2 (all α, all β, α/β, α+β) en enkele klassen voor atypische eiwitten.</p>",
          result: "Vier niveaus, met class als het meest algemene.",
          uses: ["pdb"],
          confuse: [{ with: "CATH levels", diff: "SCOP heeft geen architecture-niveau; wat SCOP fold noemt, heet in CATH topology." }],
          exam: "SCOP classifies domains into family, superfamily, fold and class; a fold groups superfamilies with the same core: same secondary structure elements, arrangement and connections.",
          page: "../chapter_5/5.04_pdbsum_dali_scop_cath.html"
        },
        {
          id: "cath",
          name: "CATH levels",
          full: "Class, Architecture, Topology, Homologous superfamily",
          problem: "Hoe is de CATH-databank georganiseerd?",
          short: "<b>CATH</b> (1997, <b>Orengo</b>, <b>semi-automated</b>): de naam is de volgorde, van algemeen naar specifiek. <b>C</b>lass: secundaire-structuursamenstelling. <b>A</b>rchitecture: oriëntatie in 3D, <b>zonder rekening te houden met de verbindingen</b>. <b>T</b>opology: oriëntatie <b>plus</b> verbindingen = de <b>fold</b>. <b>H</b>omologous superfamily: bewijs van verwantschap. 5e niveau <b>S</b>: sequentiefamilie, <b>&gt;35%</b> identiteit.",
          vs: "Hier: architecture negeert de verbindingen. <b>Topology</b>: telt de verbindingen mee, dat is de fold.",
          story: "<p><b>CATH</b> verscheen in 1997 (Orengo en collega's), toen er zo'n 5000 structuren bekend waren. Het werkt semi-automatisch, deels met de computer en deels met de hand, en groepeert domeinen zowel op structuur als op evolutionaire verwantschap. De naam is meteen de volgorde van de vier hoofdniveaus, van boven naar onder.</p><p><b>Class</b> is het eenvoudigste: de samenstelling aan secundaire structuur (vooral α, vooral β, of α en β). <b>Architecture</b> kijkt hoe de helices en strengen in de ruimte liggen, ongeacht hoe ze verbonden zijn; voorbeelden zijn TIM barrel, sandwich en roll. <b>Topology</b> voegt de verbindingen toe: nu moet ook de volgorde waarin de keten de elementen bezoekt kloppen, en dat beschrijft de fold. <b>Homologous superfamily</b> is het biologisch belangrijkste niveau: groepen met voldoende bewijs voor evolutionaire verwantschap. Daaronder een vijfde niveau, <b>S</b>: sequentiefamilies met meer dan 35% identiteit. Datasets: CATH-B (dagelijkse snapshot) en CATH+ (met o.a. FunFams). Examenvraag 8C.</p>",
          result: "Een boom van vijf niveaus, met architecture als het niveau dat SCOP mist.",
          uses: ["pdb"],
          confuse: [{ with: "SCOP levels: family, superfamily, fold, class", diff: "CATH heeft een architecture-niveau dat SCOP niet heeft; CATH's topology is SCOP's fold." }],
          exam: "CATH is organised into Class (secondary structure content), Architecture (3D orientation regardless of connectivity), Topology (orientation and connectivity, the fold) and Homologous superfamily, plus an S-level of sequence families with more than 35% identity.",
          page: "../chapter_5/5.04_pdbsum_dali_scop_cath.html"
        }
      ]
    }
  ]
};
