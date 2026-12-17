// Chapter 6 – story data for the "Verhalen" page.
// Sources: chapter_6/6.01–6.02 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 6,
  title: "Structure quality and validation",
  big: "How far can you trust a 3D structure, and how do you find its errors?",
  bigNl: "Hoeveel kan je een 3D-structuur vertrouwen, en hoe vind je haar fouten?",
  intro: "<p>Elke structuur in de PDB is eigenlijk een <b>model</b>: de beste verklaring van gemeten data, met fouten zoals elk experiment. Hoofdstuk 6 geeft je de middelen om te kiezen en te controleren. Eerst de soorten fouten: <b>systematic</b> (juistheid) en <b>random</b> (precisie). Dan vier getallen: <b>resolution</b>, <b>R-factor</b>, <b>Rfree</b> voor de hele structuur en de <b>B-factor</b> per atoom, met duimregels om een goede structuur te kiezen.</p><p>Dan de echte fouten die in de PDB terechtkwamen, van een volledig verkeerde vouw tot een verkeerde zijketen. Om ze te vinden vergelijk je de geometrie met wat „normaal” is: de <b>Ramachandran plot</b> voor de ruggengraat, <b>χ</b>-hoeken en <b>rotamers</b> voor de zijketens. Twee tools doen dat voor je: <b>PROCHECK</b> en <b>ProSa-web</b>. In hoofdstuk 9 gebruik je dezelfde controles om voorspelde modellen te beoordelen.</p>",
  resultLabel: "Wat het betekent",
  hangers: [
    // ───────────────────────────── 1 MODEL + ERRORS ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "A structure is a model: systematic versus random errors",
      qNl: "Een structuur is een model: systematische tegenover toevallige fouten",
      nl: "Geen experiment is foutloos. Daarom lees je „structuur” als „model”, en onderscheid je twee soorten fouten.",
      items: [
        {
          id: "model",
          name: "Structure = model",
          full: "",
          problem: "Waarom moet je een PDB-structuur lezen als een model?",
          short: "Het resultaat van elk experiment is maar een <b>model</b>: de best mogelijke verklaring en voorstelling van de gemeten data. Elk experiment heeft <b>fouten</b>. Een model kan nauwkeurig of slecht zijn, afhankelijk van de datakwaliteit en het experiment. Geven onafhankelijke experimenten bijna hetzelfde model, dan zijn ze waarschijnlijk allebei goed.",
          vs: "Hier: een structuur is een model van data, met fouten. <b>Het echte molecule</b>: wat het model probeert te benaderen.",
          story: "<p>We zeggen „de structuur van eiwit X”, alsof het een foto is. De cursus vraagt je om „structuur” te lezen als „<b>model</b>”. Het resultaat van om het even welk experiment is maar een model dat de gemeten data zo goed mogelijk probeert te verklaren en voor te stellen. En geen enkel experiment is vrij van fouten, hoe zorgvuldig ook.</p><p>Een model kan dus een nauwkeurig, betekenisvol beeld van het molecule zijn, of een slecht. Welk van de twee hangt af van de kwaliteit van de data en van hoe het experiment gedaan werd. Een goed teken: als onafhankelijke experimenten bijna hetzelfde model geven, zijn ze waarschijnlijk allebei juist. De boodschap van het hoofdstuk: niet alle structuren zijn even goed. Wees voorzichtig met biologische conclusies, en filter bij het maken van een dataset de structuren weg die je zouden kunnen misleiden.</p>",
          result: "Een kritische blik: elke structuur is een model met fouten.",
          confuse: [{ with: "Systematic vs random error", diff: "deze kaart zegt dat er fouten zijn; die kaart zegt welke soorten." }],
          exam: "Every experimentally determined structure is a model that aims to best explain the measured data, and every experiment is subject to errors.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "errortypes",
          name: "Systematic vs random error",
          full: "",
          problem: "Welke twee soorten fouten maakt elk experiment?",
          short: "<b>Systematic error</b> gaat over <b>accuracy</b> (juistheid): hoe goed het model overeenkomt met de echte structuur, bv. een <b>interpretatiefout</b> bij het passen van het molecule in de elektronendichtheid. <b>Random error</b> gaat over <b>precision</b> (precisie): hoe reproduceerbaar metingen zijn, zoals 23.5 ± 0.5. Meer precisie = kleinere toevallige fout en kleinere totale fout.",
          vs: "Hier: systematisch = juistheid (fout ten opzichte van de echte structuur). <b>Random error</b>: precisie (spreiding van herhaalde metingen).",
          story: "<p>De cursus onderscheidt twee soorten fouten. Een <b>systematic error</b> gaat over <b>accuracy</b>, juistheid: hoe goed komt het model overeen met de echte structuur van het molecule? Een typisch voorbeeld bij X-ray is een interpretatiefout: de kristallograaf moet het molecule in de wolk van elektronendichtheid passen, en kan dat verkeerd doen. Dan zit het model er telkens op dezelfde manier naast.</p><p>Een <b>random error</b> gaat over <b>precision</b>, precisie: hoe precies kan één meting gebeuren, en hoeveel geven herhaalde metingen hetzelfde resultaat? Denk aan de kleine spreiding op een gemeten getal, zoals 23.5 ± 0.5. Meer precisie betekent een kleinere toevallige fout, en dus ook een kleinere totale fout. Denk aan een schietschijf: precies maar niet juist is een strak groepje naast het midden; juist maar niet precies is een wijde spreiding rond het midden.</p>",
          result: "Juistheid en precisie zijn twee verschillende dingen.",
          confuse: [{ with: "Decimals are not precision", diff: "veel decimalen in een bestand zeggen niets over de precisie; die moet je afleiden uit kwaliteitsgetallen." }],
          exam: "Systematic errors concern accuracy, how well the model corresponds to the real structure (e.g. an interpretation error); random errors concern precision, the reproducibility of measurements.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "decimals",
          name: "Decimals are not precision",
          full: "",
          problem: "Betekenen drie decimalen in een PDB-bestand dat de positie zo precies gekend is?",
          short: "Een ATOM-lijn geeft x, y, z met <b>3 decimalen</b> en de B-factor met 2. Dat betekent <b>niet</b> dat de positie tot 0.001 Å gekend is: na een aantal decimalen wordt een waarde onbetrouwbaar. De betrouwbaarheid lees je in de <b>globale kwaliteitsparameters</b> in de header (<b>REMARK</b>-lijnen) en in de B-factoren.",
          vs: "Hier: decimalen zijn gewoon het formaat. <b>Quality parameters</b> (REMARK, B-factor): zeggen echt hoe betrouwbaar het is.",
          story: "<p>Open een PDB-bestand en kijk naar een atoom van een leucine. De x-, y- en z-coördinaten staan er met drie decimalen, en in de laatste kolom staat de B-factor met twee decimalen. Het is verleidelijk te denken dat de positie dus tot op 0.001 Å gekend is.</p><p>Dat is een valkuil. Geen meting is oneindig precies; na een bepaald aantal decimalen wordt een waarde onbetrouwbaar. Het bestandsformaat drukt gewoon zoveel cijfers af. Wil je weten hoe betrouwbaar de getallen zijn, kijk dan naar de globale kwaliteitsparameters in de header van het bestand, de <b>REMARK</b>-lijnen (resolutie, R-factor), en naar de B-factor van elk atoom.</p>",
          result: "Lees betrouwbaarheid uit de kwaliteitsgetallen, niet uit het aantal decimalen.",
          confuse: [{ with: "Systematic vs random error", diff: "decimalen tonen geen precisie; precisie is een eigenschap van de meting." }],
          exam: "Coordinates in a PDB file have three decimals, but that does not mean positions are known to 0.001 Å; reliability must be judged from the global quality parameters and B-factors.",
          page: "../chapter_6/6.01_structure_quality.html"
        }
      ]
    },
    // ───────────────────────────── 2 QUALITY NUMBERS ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "Quality numbers: resolution, R-factor, Rfree and B-factor, and how to choose a structure",
      qNl: "Kwaliteitsgetallen: resolutie, R-factor, Rfree en B-factor, en hoe je een structuur kiest",
      nl: "Drie getallen beoordelen de hele structuur, één beoordeelt elk atoom. Examenvraag 9 vraagt de R-factor, Rfree en de B-factor uit te leggen.",
      items: [
        {
          id: "resq",
          name: "Resolution",
          full: "",
          problem: "Hoeveel detail zie je in de elektronendichtheid van een structuur?",
          short: "De <b>resolution</b> meet hoeveel detail je ziet in de berekende <b>electron density</b>, in <b>Å</b>. <b>Kleiner getal = beter</b>: bij 1.2 Å zie je afzonderlijke atomen, bij 3.0 Å veel minder. Voorbeeld: Tyr100 van concanavaline A in 1JBC (1.2 Å) tegenover 1CON (2.0 Å).",
          vs: "Hier: 1.2 Å is beter dan 3.0 Å. <b>R-factor</b>: ook lager is beter, maar meet hoe goed model en data overeenkomen.",
          story: "<p>De <b>resolution</b> zegt hoeveel detail je kan zien in de elektronendichtheid die uit het experiment berekend werd. Ze wordt gegeven in ångström, en net als bij een foto: hoe kleiner het getal, hoe scherper. Bij 1.2 Å komen afzonderlijke atomen in beeld; bij 3.0 Å zie je veel minder.</p><p>De cursus toont het met hetzelfde residu, tyrosine 100 van concanavaline A (een plantaardig eiwit), in drie PDB-entries. Bij 2.0 Å (1CON) zie je een ring op een steeltje; bij 1.2 Å (1JBC) onderscheid je de afzonderlijke atomen.</p>",
          result: "Een maat voor de scherpte: klein getal, veel detail.",
          confuse: [{ with: "R-factor", diff: "resolutie is de scherpte van de data; de R-factor is hoe goed het model bij de data past." }],
          exam: "Resolution measures the amount of detail visible in the computed electron density; it is given in Å and a smaller number is better.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "rfactor",
          name: "R-factor",
          full: "",
          problem: "Verklaart het model de gemeten diffractiedata goed?",
          short: "Uit het model bereken je het diffractiepatroon dat het zou geven, en je vergelijkt dat met de <b>observed reflections</b>. Het verschil is de <b>R-factor</b>. <b>Lager = betere overeenkomst</b>. Goed verfijnd: <b>R &lt; 0.25</b>; een volledig willekeurige structuur geeft al <b>0.40–0.60</b>. Zwakte: R kan tijdens refinement makkelijk <b>gemanipuleerd</b> worden.",
          vs: "Hier: R-factor = op alle data waarop verfijnd werd, te manipuleren. <b>Rfree</b>: op een verborgen testset, eerlijker.",
          story: "<p>Je hebt de gemeten vlekjes van het experiment en een atoommodel. Klopt het model met de data? Uit het model kan je berekenen welk diffractiepatroon het zou geven. Dat berekende patroon zet je naast de waargenomen reflecties, en het verschil vat je samen in één getal: de <b>R-factor</b>. Hoe lager, hoe beter de overeenkomst.</p><p>Een goed verfijnde structuur zit onder 0.25. Ter vergelijking: een volledig willekeurige structuur geeft al 0.40 tot 0.60. Maar de R-factor alleen is wat onbetrouwbaar. Tijdens de <b>refinement</b> blijf je het model aanpassen tot het bij precies deze data past, en dan zakt het getal ook als het model niet echt beter wordt. Zo kan R, bewust of per ongeluk, gemanipuleerd worden. Daarom bestaat Rfree.</p>",
          result: "Eén getal voor de overeenkomst tussen model en data, maar niet waterdicht.",
          confuse: [{ with: "Brünger's free R-factor (Rfree)", diff: "R gebruikt de data waarop verfijnd werd; Rfree gebruikt 5–10% die nooit gebruikt werd." }],
          exam: "The R-factor measures the agreement between the crystallographic model and the experimental diffraction data; a well-refined structure has R < 0.25, while a random structure gives 0.40–0.60.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "rfree",
          name: "Brünger's free R-factor (Rfree)",
          full: "",
          problem: "Hoe controleer je eerlijk of het model past, zonder dat de verfijning valsspeelt?",
          short: "<b>Rfree</b> wordt berekend zoals R, maar op andere data. Vóór de verfijning zet je <b>5–10%</b> van de reflecties opzij: de <b>test set</b>. Je verfijnt alleen met de overige <b>90–95%</b>, de <b>working set</b>. Rfree bereken je alleen op de test set, die het model nooit „zag”: een <b>onafhankelijke</b> controle, minder vatbaar voor manipulatie.",
          vs: "Hier: test set = 5–10%, alleen voor Rfree. <b>Working set</b>: 90–95%, gebruikt voor refinement en de gewone R.",
          story: "<p>Denk aan een student die oefent op het examen van vorig jaar. Hij kan de antwoorden van buiten leren en 100% halen. Of hij de leerstof echt begrijpt, zie je pas op nieuwe vragen die hij nooit zag. De gewone R-factor is de score op het geoefende examen; <b>Rfree</b> is de score op de onbekende vragen.</p><p>Zo werkt het, volgens Brünger. Vóór de verfijning zet je een klein deel van de gemeten reflecties opzij, 5 tot 10%: de <b>test set</b>. Het model wordt alleen verfijnd tegen de overige 90 tot 95%, de <b>working set</b>. De test set wordt nooit gebruikt tijdens de verfijning. Rfree bereken je op dezelfde manier als R, maar alleen met de test set. Omdat het model die data nooit gezien heeft, is dat een onafhankelijke meting van hoe goed het past. (In machine learning heet dit een training set en een test set.)</p>",
          result: "Een eerlijke, onafhankelijke controle van de pasvorm.",
          confuse: [{ with: "R-factor", diff: "Rfree meet hetzelfde als R, maar op data die niet voor de verfijning gebruikt werden." }],
          exam: "Brünger's free R-factor is calculated like R but only on a test set of 5–10% of the reflections excluded from refinement, which is done on the 90–95% working set.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "bfactor",
          name: "B-factor",
          full: "",
          problem: "Hoe zeker is de positie van elk afzonderlijk atoom?",
          short: "De <b>B-factor</b> staat <b>per atoom</b> in de laatste kolom van elke ATOM-lijn. Het is een maat voor de <b>positional error</b>: hoe onzeker de positie van dat atoom is. Grootste B = grootste onzekerheid. Duimregel: <b>B &gt; 40</b> is onbetrouwbaar; laat die atomen weg als je precisie nodig hebt.",
          vs: "Hier: B-factor = per atoom, hoger is onzekerder. <b>pLDDT</b> (AlphaFold): zelfde kolom, maar hoger is beter.",
          story: "<p>Resolutie, R en Rfree beoordelen de hele structuur. De <b>B-factor</b> zegt iets over elk afzonderlijk atoom. Je vindt hem in de laatste kolom van elke ATOM-lijn, en hij is een directere manier om de precisie van de coördinaten te beoordelen.</p><p>De B-factor meet de <b>positional error</b>: hoe onzeker de positie van dat atoom is. Atomen met de grootste B-waarden hebben de grootste onzekerheid. Een duimregel: atomen met B boven 40 beschouw je als onbetrouwbaar. Heeft je analyse hoge precisie nodig, laat dan de atomen met de grootste B-factoren weg. Een vooruitblik naar hoofdstuk 9: AlphaFold zet zijn betrouwbaarheidsscore pLDDT in dezelfde kolom, maar daar is hoger net beter.</p>",
          result: "Per atoom een getal voor de onzekerheid; boven 40 niet vertrouwen.",
          confuse: [{ with: "Resolution", diff: "resolutie geldt voor de hele structuur; de B-factor voor één atoom." }],
          exam: "B-factors, given per atom in the last column, measure positional error; atoms with B above 40 are considered unreliable.",
          page: "../chapter_6/6.01_structure_quality.html"
        },
        {
          id: "thumb",
          name: "Rules of thumb and NMR structures",
          full: "",
          problem: "Hoe kies je een goede structuur, en hoe beoordeel je een NMR-structuur?",
          short: "Voor X-ray-structuren drie duimregels: resolutie <b>2.0 Å of beter</b>, <b>R-factor 0.2 of minder</b>, en de <b>meest recente</b>. NMR-structuren werden vroeger uitgesloten, maar geven nu waardevolle info. Hun header heeft <b>geen standaard kwaliteitsinfo</b> (geen resolutie of R). Lees dan het artikel en gebruik <b>stereochemische controles</b> zoals <b>PROCHECK-NMR</b> (ook op PDBsum).",
          vs: "Hier: X-ray kies je op resolutie en R. <b>NMR</b>: geen resolutie of R in de header, dus stereochemische controles.",
          story: "<p>Je moet een structuur kiezen om mee verder te werken. Voor X-ray-structuren geeft de cursus drie duimregels: een resolutie van 2.0 Å of beter (dus 2.0 of een kleiner getal), een R-factor van 0.2 of minder, en het jaar van de bepaling: neem bij voorkeur de meest recente.</p><p>En NMR-structuren? Vroeger was de regel simpel: sluit ze allemaal uit, want ze waren doorgaans van lagere kwaliteit. Vandaag geven ze waardevolle informatie die X-ray niet kan geven, en voor veel unieke eiwitten is NMR de enige methode. Het probleem: de header van een NMR-bestand bevat geen standaard kwaliteitsinfo, dus geen resolutie en geen R-factor. Lees dan het oorspronkelijke artikel en vertrouw vooral op stereochemische controles (bak 4 en 5), zoals een PROCHECK-NMR-analyse, die je ook op PDBsum vindt (bv. 2K2G).</p>",
          result: "Een snelle keuze voor X-ray; voor NMR een geometriecontrole.",
          confuse: [{ with: "NMR conformers and RMSD", diff: "in hoofdstuk 4 meet RMSD de spreiding van de conformeren; hier zie je dat de NMR-header geen resolutie of R heeft." }],
          exam: "Rules of thumb for X-ray structures are resolution 2.0 Å or better, R-factor 0.2 or less, and the most recent structure; NMR headers lack standard quality information, so use stereochemical checks such as PROCHECK-NMR.",
          page: "../chapter_6/6.01_structure_quality.html"
        }
      ]
    },
    // ───────────────────────────── 3 DEPOSITED ERRORS ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "Errors in deposited structures: retractions and the four error types",
      qNl: "Fouten in ingediende structuren: intrekkingen en de vier soorten fouten",
      nl: "Er kwamen echte fouten in de PDB terecht. De meeste modellen zijn wel in essentie juist, en foute modellen werden meestal vervangen.",
      items: [
        {
          id: "retraction",
          name: "Retractions and the versioned archive",
          full: "",
          problem: "Wat gebeurt er als een gepubliceerde structuur fout blijkt?",
          short: "Er zijn ernstige fouten in X-ray- en NMR-structuren gedocumenteerd. De <b>retraction</b> van <b>Chang et al. (2006)</b> maakte veel ophef: <b>drie Science-artikels</b> en <b>vijf PDB-entries</b> ingetrokken. Veel foute modellen worden door de auteurs ingetrokken of door betere versies vervangen. Sinds <b>oktober 2017</b> bewaart een <b>versioned FTP archive</b> ook oudere versies (geschiedenis op de pagina, bv. 9PAP).",
          vs: "Hier: Chang et al. 2006, 3 artikels en 5 entries ingetrokken. <b>Versioned archive</b>: sinds 2017 blijven oude versies beschikbaar.",
          story: "<p>Een structuur indienen (<b>deposit</b>) betekent ze naar de PDB sturen. Niet alles wat ingediend werd, was juist: er zijn een aantal ernstige fouten in X-ray- en NMR-structuren gedocumenteerd. Het bekendste geval is de <b>retraction</b> (intrekking) door Chang en collega's in 2006: drie artikels in Science en vijf PDB-entries werden ingetrokken. Dat zorgde voor veel ophef.</p><p>Veel foute modellen worden door de oorspronkelijke auteurs ingetrokken of vervangen door een verbeterde versie. Oude versies verdwijnen niet zomaar: sinds oktober 2017 worden de nieuwste én de eerdere versies van elke entry verspreid via een FTP-archief met versies. Voor een entry zoals 9PAP vind je de geschiedenis op de samenvattingspagina.</p>",
          result: "Foute modellen worden ingetrokken of vervangen, en hun geschiedenis blijft zichtbaar.",
          confuse: [{ with: "Four error types", diff: "deze kaart gaat over wat er gebeurt met een fout model; die kaart over welke soorten fouten er zijn." }],
          exam: "The retraction by Chang et al. (2006) withdrew three Science papers and five PDB entries; since October 2017 latest and earlier versions of entries are kept in a versioned archive.",
          page: "../chapter_6/6.02_structure_validation.html"
        },
        {
          id: "fourerrors",
          name: "Four error types",
          full: "",
          problem: "Welke soorten fouten zitten er in modellen, van ernstig tot minder ernstig?",
          short: "Van meest naar minst ernstig: (1) <b>completely wrong model</b>: verkeerde vouw (<b>1PHY → 2PHY</b>); (2) <b>incorrect chain connectivity</b>: elementen juist geplaatst, maar verkeerd verbonden (<b>1PTE → 3PTE</b>); (3) <b>frame-shift error</b>: residu in de dichtheid van het volgende, tot een compenserende fout; (4) verkeerde <b>main-chain of side-chain conformation</b>.",
          vs: "Hier: verkeerde connectiviteit = elementen juist, verbindingen fout (1PTE). <b>Completely wrong model</b>: hele vouw fout (1PHY).",
          story: "<p>De cursus rangschikt de fouten van ernstig naar minder ernstig. De ergste is een <b>completely wrong model</b>: de keten volgt het verkeerde pad door de elektronendichtheid, en het model krijgt een totaal verkeerde vouw. Voorbeeld: photoactive yellow protein, fout model 1PHY, verbeterd als 2PHY. De tweede is een <b>incorrect chain connectivity</b>: de helices en strengen staan op de juiste plek, maar ze zijn verkeerd met elkaar verbonden. Voorbeeld: D-alanyl-D-alanine peptidase, fout 1PTE, verbeterd 3PTE.</p><p>Minder ernstig, maar soms toch een groot stuk fout, is een <b>frame-shift error</b>: een residu wordt in de dichtheid van het volgende residu gezet, en alles daarna schuift één plaats op, zoals knopen in de verkeerde knoopsgaten, tot een compenserende fout (bv. twee residuen in de dichtheid van één). De minst ernstige is een verkeerde vorm van de ruggengraat of een zijketen; afhankelijk van waar die zit (in de actieve plaats bijvoorbeeld) kan ook dat de biologische interpretatie veranderen. Goed nieuws: de meeste PDB-modellen zijn in essentie juist.</p>",
          result: "Vier fouttypes, van een verkeerde vouw tot een verkeerde zijketen.",
          confuse: [{ with: "Systematic vs random error", diff: "deze vier zijn concrete (systematische) fouten in modellen; daarnaast blijven er altijd toevallige meetfouten." }],
          exam: "From most to least serious: a completely wrong model (1PHY→2PHY), incorrect chain connectivity (1PTE→3PTE), frame-shift errors, and incorrect main-chain or side-chain conformations.",
          page: "../chapter_6/6.02_structure_validation.html"
        }
      ]
    },
    // ───────────────────────────── 4 GEOMETRY ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "Geometry checks: is the backbone (Ramachandran) and side-chain (rotamer) shape normal?",
      qNl: "Geometriecontroles: is de vorm van ruggengraat (Ramachandran) en zijketens (rotameren) normaal?",
      nl: "Je vergelijkt de geometrie van een model met wat „normaal” is. Die norm komt zelf uit structuren met hoge resolutie.",
      items: [
        {
          id: "ramaval",
          name: "Ramachandran plot as a quality check",
          full: "",
          problem: "Hoe zie je aan de ruggengraathoeken of er iets mis is met een model?",
          short: "<b>Stereochemistry</b> = de ruimtelijke schikking van atomen. De sterkste controle is de <b>Ramachandran plot</b>: per residu een punt op (<b>φ, ψ</b>). Punten clusteren in <b>favourable regions</b>; <b>disallowed regions</b> zijn onmogelijk door <b>steric hindrance</b>. Veel punten in verboden zones = misschien fout. <b>Glycine</b> mag erbuiten; <b>proline</b> zit in een smal gebied.",
          vs: "Hier: glycine mag buiten de gewone zones liggen. <b>Proline</b>: net beperkter, alleen een smal gebied.",
          story: "<p>Een krachtige manier om een model te controleren is de geometrie vergelijken met wat „normaal” is in goede structuren. Die norm komt zelf uit structuren met hoge resolutie. Voor eiwitten is de bekendste en krachtigste controle de <b>Ramachandran plot</b> (Ramachandran en collega's, 1963), die je al uit hoofdstuk 2 kent.</p><p>Voor elk residu zet je een punt op (φ, ψ): φ horizontaal, ψ verticaal, van −180° tot +180°. De punten clusteren in bepaalde gunstige gebieden. Andere gebieden zijn „disallowed”: daar botsen atomen (<b>steric hindrance</b>), zodat die combinatie moeilijk of onmogelijk is. Liggen veel punten in verboden gebieden, dan is er misschien iets mis met het model. Twee uitzonderingen: <b>glycine</b>, zonder zijketen, heeft veel meer vrijheid en mag buiten de gewone gebieden liggen zonder dat het een fout is; <b>proline</b> is door zijn ring beperkter en zit in een smal gebied.</p>",
          result: "Een snelle visuele test van de ruggengraat.",
          confuse: [{ with: "Chi angles and rotamers", diff: "de Ramachandran plot controleert de ruggengraat (φ, ψ); χ-plots controleren de zijketens." }],
          exam: "In a Ramachandran plot points cluster in favourable regions, and many points in disallowed regions (steric hindrance) suggest errors; glycine has more freedom, proline a narrow range.",
          page: "../chapter_6/6.02_structure_validation.html"
        },
        {
          id: "rotamer",
          name: "Chi angles (χ) and rotamers",
          full: "",
          problem: "Hoe controleer je of de zijketens een normale vorm hebben?",
          short: "Zijketens hebben eigen torsiehoeken, <b>chi (χ)</b>, genummerd vanaf de ruggengraat: χ1, χ2, χ3… <b>χ1</b> wordt bepaald door de atomen <b>N – Cα – Cβ – Aγ</b>. Zijketens hebben voorkeursvormen: <b>rotamers</b>. Net als bij Ramachandran toont een <b>χ1–χ2 plot</b> clusters in gunstige gebieden; punten erbuiten kunnen op problemen wijzen.",
          vs: "Hier: χ = zijketenhoeken, χ1 = N–Cα–Cβ–Aγ. <b>φ en ψ</b>: de ruggengraathoeken.",
          story: "<p>De ruggengraat heeft φ en ψ; de zijketen heeft haar eigen torsiehoeken, de <b>chi</b>-hoeken, geschreven χ. Ze worden genummerd vanaf de ruggengraat naar buiten: χ1, χ2, χ3 enzovoort. χ1 is de draaiing rond de binding Cα–Cβ, bepaald door de vier atomen N – Cα – Cβ – Aγ. Cβ is het eerste koolstofatoom van de zijketen, Aγ het volgende atoom, welk element het ook is.</p><p>Ook zijketens hebben voorkeursvormen: een paar favoriete draaistanden, de <b>rotamers</b> (rotational isomers). Net zoals bij de Ramachandran plot kan je χ1 tegen χ2 uitzetten; de punten clusteren in gunstige gebieden, en punten erbuiten kunnen op problemen in het model wijzen. Glutamaat heeft bijvoorbeeld drie χ-hoeken.</p>",
          result: "Een controle van de zijketens, naast die van de ruggengraat.",
          confuse: [{ with: "Ramachandran plot as a quality check", diff: "χ-hoeken zijn zijketenhoeken; φ en ψ zijn ruggengraathoeken." }],
          exam: "Side-chain torsion angles are called χ; χ1 is defined by N–Cα–Cβ–Aγ, and the preferred side-chain conformations are called rotamers.",
          page: "../chapter_6/6.02_structure_validation.html"
        }
      ]
    },
    // ───────────────────────────── 5 TOOLS ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "Validation tools: PROCHECK (stereochemistry plots) and ProSa-web (energy and z-score)",
      qNl: "Validatietools: PROCHECK (stereochemische plots) en ProSa-web (energie en z-score)",
      nl: "Twee tools doen de controles voor je. PROCHECK kijkt naar geometrie, ProSa-web naar energie.",
      items: [
        {
          id: "procheck",
          name: "PROCHECK",
          full: "",
          problem: "Welke tool berekent de stereochemische kwaliteit van een eiwitmodel?",
          short: "<b>PROCHECK</b> (Laskowski et al., 1993) berekent <b>stereochemische parameters</b> en meldt afwijkingen van standaardwaarden uit structuren met hoge resolutie. Het maakt een <b>Ramachandran plot</b> (hele eiwit en per aminozuurtype), <b>χ1–χ2 plots</b>, bindingslengtes en meer; slechte residuen worden gelabeld. Bevat <b>PROCHECK-NMR</b>. Makkelijkst: upload naar <b>PDBsum</b> met <b>Generate</b>.",
          vs: "Hier: PROCHECK = geometrie (hoeken, bindingslengtes). <b>ProSa-web</b>: energie, z-score en energieplot.",
          story: "<p><b>PROCHECK</b> werd gemaakt door Laskowski en collega's in 1993. Het berekent de stereochemische parameters van een eiwitmodel en maakt plots om de kwaliteit te beoordelen. Het meldt waar het model significant afwijkt van de standaardwaarden, die afkomstig zijn uit een set eiwitstructuren met hoge resolutie.</p><p>Je krijgt een Ramachandran plot voor het hele eiwit en per aminozuurtype, χ1–χ2-plots per aminozuurtype, bindingslengtes en meer. Residuen in ongunstige vormen worden gelabeld, en schaduw toont de gunstige gebieden. Voor NMR-structuren is er <b>PROCHECK-NMR</b>. Je kan het gratis installeren, maar het makkelijkst is: upload je structuur naar PDBsum met de optie <b>Generate</b> in het menu links, en je krijgt alle PDBsum-analyses, PROCHECK-plots inbegrepen.</p>",
          result: "Plots die tonen welke residuen een ongewone geometrie hebben.",
          confuse: [{ with: "ProSa-web", diff: "PROCHECK kijkt naar geometrie; ProSa-web naar energie en een z-score." }],
          exam: "PROCHECK calculates stereochemical parameters and produces Ramachandran and χ1–χ2 plots; it includes PROCHECK-NMR and is easiest to run via PDBsum's Generate option.",
          page: "../chapter_6/6.02_structure_validation.html"
        },
        {
          id: "prosa",
          name: "ProSa-web",
          full: "Protein Structure analysis",
          problem: "Hoe zie je met energieberekeningen waar een model problemen heeft?",
          short: "<b>ProSa-web</b> (Wiederstein en Sippl, 2007): upload een PDB-bestand of geef een PDB-code plus <b>chain identifier</b>. Drie uitkomsten: de <b>z-score</b> (globale kwaliteit, vergeleken met alle experimentele PDB-ketens), de <b>energy plot</b> (lokale kwaliteit per positie, gemiddeld over <b>40-residue</b>-stukken; <b>positief = probleem</b>) en een <b>3D-view</b> (Cα-spoor van <b>blauw naar rood</b>, rood = slechtst).",
          vs: "Hier: z-score = globale kwaliteit. <b>Energy plot</b>: lokale kwaliteit per positie, positieve waarden zijn verdacht.",
          story: "<p><b>ProSa-web</b> is een interactieve webapplicatie (Wiederstein en Sippl, 2007) die scores en energieplots toont om mogelijke problemen aan te wijzen. Je uploadt een PDB-bestand, of je geeft een PDB-code en de letter van de keten (de <b>chain identifier</b>).</p><p>Je krijgt drie dingen. De <b>z-score</b> geeft de globale kwaliteit: hoeveel wijkt de totale energie af? Hij verschijnt als een punt tussen de z-scores van alle experimenteel bepaalde eiwitketens in de PDB; een model ver buiten die wolk is verdacht. De <b>energy plot</b> geeft de lokale kwaliteit: de energie per positie in de sequentie, uitgevlakt door telkens over 40 residuen te middelen. Positieve waarden wijzen op problematische of foute stukken. En een <b>3D-view</b> (Jmol) toont het Cα-spoor, gekleurd van blauw naar rood volgens stijgende residu-energie: rood is het meest verdacht.</p>",
          result: "Een globaal cijfer en een kaart van de verdachte stukken.",
          confuse: [{ with: "PROCHECK", diff: "ProSa-web gebruikt energie; PROCHECK gebruikt geometrie." }],
          exam: "ProSa-web gives a z-score for overall quality compared with all experimental PDB chains, an energy plot averaged over 40-residue windows where positive values indicate problems, and a 3D view coloured blue to red.",
          page: "../chapter_6/6.02_structure_validation.html"
        }
      ]
    }
  ]
};
