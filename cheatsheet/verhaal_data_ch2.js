// Chapter 2 (with the two-page chapter 1 as box 1) – story data for the "Verhalen" page.
// Sources: chapter_1/1.01 and chapter_2/2.01–2.04 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 2,
  title: "Introduction and protein structure",
  big: "What does a protein look like in 3D, from one chain of amino acids to a complex of several chains?",
  bigNl: "Hoe ziet een eiwit eruit in 3D, van één keten aminozuren tot een complex van meerdere ketens?",
  intro: "<p>Hoofdstuk 1 zegt waar de cursus over gaat: <b>structural bioinformatics</b> gebruikt algoritmen en methodes op de 3D-vorm van moleculen (eiwitten, DNA, RNA, liganden). Hoofdstuk 2 bouwt dan een eiwit op, laag per laag. Eerst de <b>primary structure</b>: de volgorde van de aminozuren, met twee draaihoeken per aminozuur (<b>phi</b> en <b>psi</b>). Dan de <b>secondary structure</b>: kleine vaste vormen zoals de <b>α helix</b> en de <b>β strand</b>. Dan de <b>tertiary structure</b>: hoe die stukjes samen één bol vormen, met herkenbare patronen (<b>topologies</b>). Dan de krachten die die bol bijeenhouden, en ten slotte de <b>quaternary structure</b>: meerdere ketens samen.</p><p>De grote regel over alles heen: <b>structure leads to function</b>. De vorm bepaalt wat een eiwit kan doen. Die regel komt terug in hoofdstuk 7 (functie uit structuur) en in hoofdstuk 9 (vorm voorspellen uit de volgorde).</p>",
  resultLabel: "Wat het betekent",
  hangers: [
    // ───────────────────────────── 1 CHAPTER 1 ─────────────────────────────
    {
      id: "h1", n: 1, color: "#4a5568",
      q: "Chapter 1 – Structural bioinformatics: what the field is and which molecules it studies",
      qNl: "Hoofdstuk 1 – Structurele bio-informatica: wat het vak is en welke moleculen het bestudeert",
      nl: "Hoofdstuk 1 is maar twee bladzijden; daarom staat het hier als één kleine bak. Het zegt wat bio-informatica is en op welke schaal deze cursus werkt.",
      items: [
        {
          id: "bioinf",
          name: "Bioinformatics: wet lab vs dry lab",
          full: "",
          problem: "Wat bedoelen we eigenlijk met bio-informatica?",
          short: "In het <b>wet lab</b> (echt labo) zien veel wetenschappers bio-informatica als het gebruiken van <b>tools</b>, bv. voor sequentieanalyse. Het <b>dry lab</b> (de computer) zegt meer: bio-informatica is het <b>ontwikkelen en toepassen van algoritmen en methodes</b> om biologische data om te zetten in <b>kennis</b> van biologische systemen. Die kennis leidt vaak tot nieuwe experimenten.",
          vs: "Hier: de definitie van het dry lab, algoritmen maken en toepassen. <b>Wet lab</b>: bio-informatica is enkel tools gebruiken.",
          story: "<p>Stel je twee collega's voor. De ene werkt in het <b>wet lab</b> (natte labo), met proefbuisjes en cellen. Voor haar is bio-informatica een knop: je plakt een sequentie in een programma en krijgt een antwoord. De andere werkt in het <b>dry lab</b> (droge labo): de computer. Hij ziet het breder. Voor hem is bio-informatica het <b>ontwikkelen en toepassen</b> van <b>algorithms</b> (vaste recepten van stappen voor een computer) en methodes, om biologische data om te zetten in kennis over levende systemen.</p><p>Die kennis blijft niet op de computer: ze leidt vaak tot nieuwe experimenten in het wet lab. De cursus gebruikt de definitie van het dry lab.</p>",
          result: "Bio-informatica is meer dan tools gebruiken: je maakt en past methodes toe, en de kennis stuurt nieuwe experimenten.",
          confuse: [{ with: "Three parts of bioinformatics", diff: "de definitie zegt wat bio-informatica doet; de drie delen zeggen waaruit het vak bestaat (methodes, toepassingen, data)." }],
          exam: "In the dry-lab view, bioinformatics is the development and application of algorithms and methods to convert biological data into knowledge of biological systems.",
          page: "../chapter_1/1.01_what_is_structural_bioinformatics.html"
        },
        {
          id: "threeparts",
          name: "Three parts of bioinformatics",
          full: "",
          problem: "Waar past structurele bio-informatica binnen de hele bio-informatica?",
          short: "Bio-informatica heeft drie delen: (1) <b>theory and methods</b> (algoritmen, <b>machine learning</b>, <b>ontologies</b>), (2) <b>applications</b> (sequentieanalyse, genoomassemblage, structuurvoorspelling) en (3) <b>types of data</b> (sequenties, microarrays, massaspectrometrie). <b>Structural bioinformatics</b> = deel 1 en 2 toegepast op <b>structurele</b> informatie (deel 3).",
          vs: "Hier: delen 1 en 2 (methodes, toepassingen). <b>Data</b> (deel 3): wat je erin stopt, hier 3D-structuren.",
          story: "<p>Denk aan een keuken. Deel 1, <b>theory and methods</b>, zijn de kooktechnieken: algoritmen, <b>machine learning</b> (de computer leert patronen uit voorbeelden) en <b>ontologies</b> (een vaste, afgesproken woordenlijst met de verbanden tussen de woorden). Deel 2, <b>applications</b>, zijn de gerechten: sequentieanalyse, een genoom in elkaar puzzelen, een structuur voorspellen. Deel 3, <b>types of data</b>, zijn de ingrediënten: sequenties, microarray-data, resultaten van massaspectrometrie.</p><p>Structurele bio-informatica neemt de technieken en de gerechten (1 en 2) en past ze toe op één soort ingrediënt: de 3D-structuur van biologische moleculen.</p>",
          result: "Structurele bio-informatica = methodes + toepassingen op structurele data.",
          confuse: [{ with: "Bioinformatics: wet lab vs dry lab", diff: "die kaart geeft de definitie; deze kaart verdeelt het vak in drie delen." }],
          exam: "Structural bioinformatics applies theory and methods (1) and applications (2) to biological structural information (3).",
          page: "../chapter_1/1.01_what_is_structural_bioinformatics.html"
        },
        {
          id: "scale",
          name: "Size scale: the course focuses on molecules",
          full: "",
          problem: "Structuur bestaat op veel schalen; welke bestudeert deze cursus?",
          short: "Biologische structuur gaat van <b>molecule</b> → <b>complex</b> → <b>organelle</b> → cel → organisme. Alles behandelen kan niet. De cursus kijkt naar <b>moleculen</b>: vooral eiwitten, DNA, RNA, <b>ligands</b> (moleculen die aan een groter molecule binden) en <b>complexes</b> daarvan. Cellen en organismen vallen erbuiten.",
          vs: "Hier: moleculen en hun complexen. <b>Organelles, cells, organisms</b>: grotere schalen, niet in deze cursus.",
          story: "<p>Je kan inzoomen zoals op een kaart. Helemaal uitgezoomd zie je een organisme, dan een cel, dan een <b>organelle</b> (een „orgaantje” in de cel, zoals de kern), dan een <b>complex</b> (een paar moleculen die aan elkaar zitten), en helemaal ingezoomd één molecule. Op elke schaal is er structuur, maar alles tegelijk past niet in één vak.</p><p>Deze cursus zoomt dus maximaal in: eiwitten, DNA, RNA, <b>ligands</b> (kleine moleculen die aan een groter molecule binden; hoofdstuk 8) en complexen van al deze stukken.</p>",
          result: "Alle hoofdstukken gaan over de vorm van moleculen en hun complexen.",
          confuse: [],
          exam: "The course focuses on the molecular scale: proteins, DNA, RNA, ligands and complexes of these.",
          page: "../chapter_1/1.01_what_is_structural_bioinformatics.html"
        }
      ]
    },
    // ───────────────────────────── 2 PRIMARY ─────────────────────────────
    {
      id: "h2", n: 2, color: "#1f6f8b",
      q: "Primary structure: the chain of amino acids and its two turning angles",
      qNl: "Primaire structuur: de keten van aminozuren en zijn twee draaihoeken",
      nl: "De volgorde van de aminozuren bepaalt uiteindelijk de 3D-vorm. Hier leer je de bouwstenen, de binding ertussen en de twee hoeken die kunnen draaien.",
      items: [
        {
          id: "pillar",
          name: "Structure → function, and the four levels",
          full: "",
          problem: "Waarom bestuderen we de 3D-vorm van eiwitten?",
          short: "De pijler van eiwitonderzoek: <b>protein structure leads to protein function</b>. Eerste 3D-structuur van een <b>globular protein</b>: <b>myoglobin</b> door <b>Kendrew</b> (1958), dan <b>hemoglobin</b> door <b>Perutz</b> (1959); Nobelprijs Chemie 1962. Vier niveaus: <b>primary, secondary, tertiary, quaternary</b>. Die hiërarchie beschrijft een structuur, ze verklaart <b>niet</b> de fysica van het vouwen.",
          vs: "Hier: Kendrew, myoglobine, 1958. <b>Perutz</b>: hemoglobine, 1959. Samen Nobelprijs in 1962.",
          story: "<p>Eiwitten doen bijna al het werk in een cel. Als <b>enzymes</b> versnellen ze chemische reacties. Dat kan alleen omdat bepaalde chemische groepen op precies de juiste plek in de ruimte zitten. Daarom zegt de cursus: <b>structure leads to function</b>; wie wil weten wat een eiwit doet, moet zijn vorm kennen.</p><p>In 1958 zag <b>John Kendrew</b> als eerste de 3D-vorm van een <b>globular protein</b> (een eiwit opgevouwen tot een compacte bol): <b>myoglobin</b>, dat zuurstof opslaat in spieren. Men schrok van hoe onregelmatig het eruitzag. In 1959 volgde <b>Max Perutz</b> met <b>hemoglobin</b>, de zuurstofdrager in het bloed. In 1962 kregen ze samen de Nobelprijs Chemie. Later deelde men elke structuur op in vier niveaus. Let op: dat is een handige manier om te beschrijven, geen verklaring van waarom een eiwit vouwt.</p>",
          result: "De vorm is de sleutel tot de functie; de vier niveaus zijn een beschrijving.",
          confuse: [{ with: "Protein fold vs protein folding", diff: "de vier niveaus beschrijven het resultaat; ze zeggen niets over het proces of de krachten van het vouwen." }],
          exam: "Protein structure leads to protein function; the four-level hierarchy describes a structure but not the physical laws of folding.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "aa",
          name: "Amino acid and the chain idea",
          full: "",
          problem: "Waaruit is een eiwit opgebouwd, en hoe wist men dat?",
          short: "Een eiwit is een <b>linear polymer</b> van aminozuren; die volgorde is de <b>primary structure</b> en bepaalt de 3D-vorm. Elk aminozuur: een <b>Cα</b> met aminogroep, carboxylgroep, H en zijketen <b>R</b> (alleen R verschilt). Vóór 1902 dacht men aan <b>colloids</b>; <b>Fischer en Hofmeister</b> (1902) stelden de keten voor. <b>Sanger</b> (1952): hetzelfde eiwit heeft altijd dezelfde volgorde.",
          vs: "Hier: Fischer en Hofmeister, 1902, de keten. <b>Sanger</b>: 1952, vaste volgorde en alleen L-aminozuren.",
          story: "<p>Lang dacht men dat eiwitten geen echte structuur hadden: losse klonten van kleine moleculen, <b>colloids</b>. In 1902 stelden <b>Fischer en Hofmeister</b> iets anders voor: een eiwit is een <b>linear polymer</b>, een lange keten zonder vertakkingen, van aminozuren. Pas eind jaren 1920, na meer dan twintig jaar discussie, werd dat aanvaard. In 1940 kende men alle 20 aminozuren, en in 1952 toonde <b>Fred Sanger</b> dat hetzelfde eiwit altijd exact dezelfde volgorde heeft.</p><p>Elk aminozuur heeft dezelfde kern: een centraal koolstofatoom, de <b>Cα</b>, met vier bindingen: een aminogroep (NH₂), een carboxylgroep (COOH), een H en een zijketen <b>R</b>. R is een plaatshouder: „hier komt de zijketen”. Alleen R verschilt tussen aminozuren en geeft elk zijn eigenschappen. De volgorde van de aminozuren heet de <b>primary structure</b>.</p>",
          result: "De volgorde (primary structure) bepaalt uiteindelijk hoe de keten vouwt.",
          confuse: [{ with: "20 amino acids and their classes", diff: "deze kaart gaat over de gemeenschappelijke kern en de geschiedenis; de andere over wat de zijketens verschillend maakt." }],
          exam: "A protein is a linear polymer of amino acids; Fischer and Hofmeister proposed the chain in 1902, and Sanger showed in 1952 that a protein always has the same sequence.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "classes",
          name: "20 amino acids and their classes",
          full: "",
          problem: "Welke aminozuren zijn er, en hoe sorteer je ze volgens hun zijketen?",
          short: "Figuur 2.4: <b>hydrophobic</b> GAVLIMPFW · <b>polar</b> STCYNQ · <b>charged +</b> KRH · <b>charged −</b> DE. Lastige codes: F Phe, W Trp, Y Tyr, N Asn, Q Gln, K Lys, R Arg, D Asp, E Glu. <b>Standard</b>: alle organismen delen ze. Nr. 21 <b>selenocysteine</b> (U), nr. 22 <b>pyrrolysine</b> (O).",
          vs: "Hier: Y = tyrosine, polair; W = tryptofaan, hydrofoob. <b>Andere boeken</b>: plaatsen Trp, Tyr of His soms anders; volg Figuur 2.4.",
          story: "<p>De 20 aminozuren verschillen alleen in hun zijketen, en die bepaalt hoe ze zich gedragen in water. <b>Hydrophobic</b> (waterafstotend) zijketens zijn vooral C en H, zoals olie: G A V L I M P F W. <b>Polar</b> zijketens hebben een O–H, S–H of N–H en maken waterstofbruggen met water, zonder volle lading: S T C Y N Q. <b>Charged</b> zijketens dragen een volle lading: positief K R H, negatief D E. Binnen die klassen zijn er subklassen: <b>aromatic</b> (met een platte ring) en <b>aliphatic</b> (zonder ring), groot en klein.</p><p>Elf codes zijn gewoon de eerste letter. De rest moet je leren: F Phe („Fenylalanine”), W Trp („tWo rings”), Y Tyr, N Asn, Q Gln, K Lys, R Arg, D Asp, E Glu. Ze heten <b>standard</b> omdat alle organismen ze delen. Er zijn er nog twee: <b>selenocysteine</b> (Sec, U, met selenium) is nummer 21, <b>pyrrolysine</b> (Pyl, O, alleen in bepaalde methaanmakende bacteriën) is nummer 22.</p>",
          result: "Met de klasse van een aminozuur weet je waar het in een gevouwen eiwit graag zit (binnen of buiten).",
          confuse: [{ with: "Posttranslational modifications", diff: "de 20 (en nr. 21, 22) worden ingebouwd tijdens de synthese; een PTM verandert een aminozuur pas na de vertaling." }],
          exam: "In this course the classes follow Figure 2.4: hydrophobic G A V L I M P F W, polar S T C Y N Q, positively charged K R H, negatively charged D E.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "ptm",
          name: "Posttranslational modifications",
          full: "PTM",
          problem: "Hoe krijgt een eiwit extra chemie bovenop de 20 standaardaminozuren?",
          short: "Een <b>posttranslational modification</b> (PTM) verandert een aminozuur <b>na</b> de vertaling. Drie voorbeelden: <b>glycosylation</b> (suikergroepen), <b>phosphorylation</b> (fosfaatgroep op Ser, Thr, Tyr of His) en <b>methylation</b> (methylgroep op Lys of Arg). Voorbeeld in collageen: hydroxyproline.",
          vs: "Hier: fosforylatie op Ser, Thr, Tyr, His. <b>Methylation</b>: op Lys of Arg.",
          story: "<p>De ribosomen bouwen een eiwit uit de 20 standaardaminozuren. Maar daarna kan de cel er nog dingen aan vastmaken. Zo'n verandering na de vertaling heet een <b>posttranslational modification</b> (PTM). De cursus noemt er drie. Bij <b>glycosylation</b> hangt de cel er suikergroepen aan. Bij <b>phosphorylation</b> komt er een fosfaatgroep op een serine, threonine, tyrosine of histidine. Bij <b>methylation</b> komt er een methylgroep (–CH₃) op een lysine of arginine.</p><p>Zulke veranderingen breiden de chemie van de 20 bouwstenen uit en kunnen soms cruciaal zijn voor de vorm, zoals de hydroxyproline in collageen (bak 6).</p>",
          result: "Een eiwit kan na de synthese nog extra groepen krijgen die vorm en functie veranderen.",
          confuse: [{ with: "20 amino acids and their classes", diff: "selenocysteine en pyrrolysine worden tijdens de synthese ingebouwd; een PTM gebeurt erna." }],
          exam: "Phosphorylation adds a phosphate to Ser, Thr, Tyr or His; methylation adds a methyl group to Lys or Arg.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "progly",
          name: "Proline, glycine and L- vs D-forms",
          full: "",
          problem: "Welke twee aminozuren gedragen zich anders, en in welke spiegelvorm zitten aminozuren in eiwitten?",
          short: "<b>Proline</b>: zijketen bindt terug aan zijn eigen N → ring, een <b>imino acid</b>; maakt de keten <b>stijf</b>. <b>Glycine</b>: zijketen is een H → <b>achiral</b>, zeer flexibel. De andere 19 zijn <b>chiral</b> (L- en D-vorm, spiegelbeelden). Eiwitten uit de genetische code: alleen <b>L-amino acids</b>; D-vormen komen uit <b>enzymatic synthesis</b>.",
          vs: "Hier: proline, een ring, stijf. <b>Glycine</b>: enkel een H, achiraal en het meest flexibel.",
          story: "<p>Twee aminozuren vallen uit de rij. Bij <b>proline</b> buigt de zijketen terug en bindt aan zijn eigen stikstof. Zo ontstaat een gesloten ring (<b>cyclic</b>), en strikt genomen heet proline dan een <b>imino acid</b> (een N met maar één H). Die ring maakt de keten op die plek stijf: ze kan daar niet vrij draaien, en dat beïnvloedt de vorm van het hele eiwit.</p><p>Bij <b>glycine</b> is de zijketen gewoon een H. Dan draagt de Cα twee H's, en daardoor is glycine <b>achiral</b>. Bij de andere 19 draagt de Cα vier verschillende groepen: zo'n koolstof is <b>chiral</b> („handig”, zoals je linker- en rechterhand: spiegelbeelden die niet op elkaar passen). Dat geeft een <b>L-form</b> en een <b>D-form</b>. Eiwitten gemaakt via de genetische code bevatten alleen <b>L-amino acids</b> (Sanger, 1952). D-aminozuren zijn zeldzame uitzonderingen, gemaakt door een enzym in plaats van het ribosoom.</p>",
          result: "Proline beperkt de vouwing, glycine laat veel toe; eiwitten gebruiken alleen de L-vorm.",
          confuse: [{ with: "Ramachandran plot", diff: "daar zie je het gevolg: glycine bereikt ook de witte zones, proline zit in een smal gebied." }],
          exam: "Proline is a cyclic imino acid that limits flexibility; glycine has an H side chain and is achiral; proteins made from the genetic code contain only L-amino acids.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "peptide",
          name: "Peptide bond, backbone and the two ends",
          full: "",
          problem: "Hoe worden aminozuren aan elkaar gekoppeld, en hoe heten de delen van de keten?",
          short: "De carboxylgroep van het ene aminozuur reageert met de aminogroep van het volgende: er komt water (H₂O) vrij en er ontstaat een C–N <b>peptide bond</b>. Een aminozuur in de keten heet een <b>residue</b>. De <b>backbone</b> is N–Cα–C, N–Cα–C… De keten loopt van de <b>N-terminus</b> (vrije aminogroep) naar de <b>C-terminus</b> (vrije carboxylgroep).",
          vs: "Hier: N-terminus, het begin, vrije aminogroep. <b>C-terminus</b>: het einde, vrije carboxylgroep.",
          story: "<p>Twee aminozuren koppelen zo: de carboxylgroep (COOH) van het eerste geeft een OH af, de aminogroep (NH₂) van het tweede een H. Samen vertrekken die als een watermolecule, en de nieuwe C–N-binding heet de <b>peptide bond</b>. Twee of meer aminozuren zo verbonden zijn een <b>peptide</b>, een lange keten een <b>polypeptide</b>. Een aminozuur in de keten heet een <b>residue</b> (rest), omdat het atomen kwijt is aan het water.</p><p>De herhaalde atomen N–Cα–C vormen de <b>backbone</b> (ruggengraat); de zijketens hangen aan de Cα's. Een keten heeft een richting: het begin met de vrije aminogroep is de <b>N-terminus</b>, het einde met de vrije carboxylgroep de <b>C-terminus</b>. Die richting komt terug bij parallelle en antiparallelle sheets.</p>",
          result: "Een gerichte keten (N → C) met een vaste ruggengraat en zijketens die eraan hangen.",
          confuse: [{ with: "Phi and psi", diff: "de peptidebinding zelf is vlak en draait niet; phi en psi zijn de draaibare bindingen aan de Cα." }],
          exam: "A peptide bond forms between the carboxyl group of one amino acid and the amino group of the next, releasing water; the chain runs from N-terminus to C-terminus.",
          page: "../chapter_2/2.01_primary_structure.html"
        },
        {
          id: "phipsi",
          name: "Phi (φ) and psi (ψ)",
          full: "Dihedral (torsion) angles of the backbone",
          problem: "Welke bindingen kunnen draaien, zodat de keten een 3D-vorm krijgt?",
          short: "De <b>peptide bond</b> is <b>planar</b> en draait niet: de keten is een rij vlakke plaatjes, verbonden aan de Cα's. Alleen de bindingen aan Cα draaien: <b>φ (phi)</b> rond <b>N–Cα</b>, <b>ψ (psi)</b> rond <b>Cα–C</b> (<b>dihedral angles</b>). <b>Steric hindrance</b> verbiedt sommige combinaties. φ en ψ van elk residu bepalen de 3D-structuur.",
          vs: "Hier: φ rond N–Cα (N-kant). <b>ψ</b>: rond Cα–C (C-kant). Phi komt vóór psi, zoals N vóór C.",
          story: "<p>Neem de keten N–Cα–C–N–Cα–C. Welke bindingen kunnen draaien als een as? De <b>peptide bond</b> niet: die is <b>planar</b>, vlak. De C=O, de C–N, de N–H en de twee Cα's ernaast liggen allemaal in één plaatje. De keten is dus een rij vlakke plaatjes, aan elkaar gehaakt in de Cα's, zoals bladzijden aan scharnieren.</p><p>Alleen de twee bindingen aan elke Cα kunnen draaien. De draaihoek rond <b>N–Cα</b> heet <b>φ (phi)</b>, die rond <b>Cα–C</b> heet <b>ψ (psi)</b>. Het zijn <b>dihedral angles</b> of torsiehoeken: je kijkt langs de binding en meet hoeveel de voorkant gedraaid is ten opzichte van de achterkant, van −180° tot +180°. Niet elke combinatie kan: soms botsen zijketens tegen elkaar (<b>steric hindrance</b>). Zo blijft maar een beperkt aantal vormen over, en de φ- en ψ-waarden van elk residu bepalen samen de 3D-vorm. Dit beeld is precies examenvraag 1 van het voorbeeldexamen.</p>",
          result: "Twee hoeken per residu bepalen de vorm van de hele keten.",
          confuse: [{ with: "Ramachandran plot", diff: "φ en ψ zijn de hoeken zelf; de Ramachandran plot zet ze tegen elkaar uit en toont welke combinaties mogen." }],
          exam: "The peptide bond is planar; only the bonds at Cα rotate: φ around N–Cα and ψ around Cα–C, and these angles determine the 3D structure.",
          page: "../chapter_2/2.01_primary_structure.html"
        }
      ]
    },
    // ───────────────────────────── 3 SECONDARY ─────────────────────────────
    {
      id: "h3", n: 3, color: "#b03a2e",
      q: "Secondary structure: the local shapes (helices, strands, loops) and which angles are allowed",
      qNl: "Secundaire structuur: de lokale vormen (helices, strengen, lussen) en welke hoeken mogen",
      nl: "Korte stukken keten vouwen in een paar vaste vormen, bijeengehouden door waterstofbruggen tussen ruggengraatatomen. Daartussen liggen onregelmatige lussen.",
      items: [
        {
          id: "rama",
          name: "Ramachandran plot",
          full: "",
          problem: "Welke combinaties van φ en ψ kan een eiwit echt gebruiken?",
          short: "Grafiek van <b>ψ</b> (y) tegen <b>φ</b> (x), één punt per residu (<b>Ramachandran</b>, 1963). <b>Witte</b> zones zijn <b>sterically not allowed</b>: atomen zouden dichter komen dan de som van hun <b>van der Waals radii</b>; dat geldt voor alle aminozuren behalve <b>glycine</b>. In de <b>donkere</b> zones liggen de bekende secundaire structuren.",
          vs: "Hier: wit = verboden (atomen botsen), behalve voor glycine. <b>Donkere zones</b>: toegelaten, daar liggen helices en strengen.",
          story: "<p>Elk residu heeft twee hoeken, φ en ψ. In 1963 bedacht <b>G.N. Ramachandran</b> een eenvoudige tekening: zet φ horizontaal en ψ verticaal, en teken elk residu als een puntje. Elk atoom heeft een „persoonlijke ruimte”, zijn <b>van der Waals radius</b>. Voor sommige hoekcombinaties zouden twee atomen dichter bij elkaar komen dan de som van die stralen: ze botsen. Die combinaties zijn <b>sterically not allowed</b> en blijven wit in de plot. Dat geldt voor alle aminozuren behalve <b>glycine</b>, dat met zijn H als zijketen ook veel witte plekken bereikt.</p><p>De donkere zones zijn toegelaten, en daar vallen de residuen van helices en strengen. In hoofdstuk 6 gebruik je dezelfde plot als kwaliteitscontrole: een model met veel punten in het wit is verdacht.</p>",
          result: "Je ziet in één beeld welke vormen mogelijk zijn; later gebruik je het als controle.",
          confuse: [{ with: "Phi (φ) and psi (ψ)", diff: "φ en ψ zijn de hoeken; de plot toont welke combinaties toegelaten zijn." }],
          exam: "A Ramachandran plot shows ψ against φ; white regions are sterically forbidden because atoms would be closer than the sum of their van der Waals radii, except for glycine.",
          page: "../chapter_2/2.02_secondary_structure.html"
        },
        {
          id: "ahelix",
          name: "α helix",
          full: "Alpha helix",
          problem: "Wat is de meest voorkomende spiraalvorm van een eiwitketen?",
          short: "De <b>α helix</b> is <b>right-handed</b>, met <b>3.6 residues per turn</b>. Waterstofbrug van de <b>C=O</b> van residu <b>i</b> naar de <b>N–H</b> van residu <b>i+4</b>. Alle waterstofbruggen zijn benut (<b>saturated</b>), behalve aan de uiteinden. De zijketens wijzen naar buiten. Bijna alle helices in eiwitten zijn rechtsdraaiend; linksdraaiend is moeilijk door sterische beperkingen.",
          vs: "Hier: α, 3.6 per draai, i → i+4, meest voorkomend. <b>3₁₀ en π helix</b>: 3 en 4.4 per draai, i+3 en i+5, zeldzamer.",
          story: "<p>Een eerste manier om een stuk keten vast te leggen: draai de ruggengraat in een spiraal, een <b>helix</b>. Dat kan rechts- of linksom. Bijna alle helices in eiwitten draaien rechts (<b>right-handed</b>), zoals een gewone schroef; linksdraaiend lukt moeilijk omdat atomen dan in de weg zitten.</p><p>De bekendste is de <b>α helix</b>. Eén volle draai bevat <b>3.6 residues</b>. De vorm wordt vastgehouden door waterstofbruggen: de zuurstof van de <b>C=O</b> van residu i trekt aan de H van de <b>N–H</b> van residu <b>i+4</b>. In de spiraal liggen die precies boven elkaar. Alle mogelijke bruggen worden gebruikt (<b>saturated</b>), behalve een paar aan elk uiteinde waar een partner ontbreekt. De zijketens steken naar buiten.</p>",
          result: "Een compacte, stevige spiraal: de meest voorkomende secundaire structuur.",
          confuse: [{ with: "3₁₀ helix and π helix", diff: "α: 3.6 per draai, i+4, meest voorkomend; 3₁₀: 3, i+3; π: 4.4, i+5, zeldzaam." }],
          exam: "The α helix is right-handed with 3.6 residues per turn and hydrogen bonds from the C=O of residue i to the N–H of residue i+4.",
          page: "../chapter_2/2.02_secondary_structure.html"
        },
        {
          id: "otherhelix",
          name: "3₁₀ helix and π helix",
          full: "",
          problem: "Welke andere helices bestaan er, en hoe vaak komen ze voor?",
          short: "<b>3₁₀ helix</b>: <b>3</b> residues per draai, waterstofbrug <b>i → i+3</b>, strakker dan α, veel minder vaak. <b>π helix</b>: <b>4.4</b> residues per draai, <b>i → i+5</b>, wijder, <b>rare</b> (minst voorkomend). Ze zijn zeldzamer omdat hun geometrie minder gunstig is. Truc: grotere sprong = meer residues per draai.",
          vs: "Hier: 3₁₀ = 3 per draai, i+3; π = 4.4 per draai, i+5. <b>α helix</b>: 3.6 per draai, i+4, de gewone.",
          story: "<p>Naast de α helix zijn er nog twee helices, maar ze komen veel minder voor omdat hun geometrie minder gunstig is. De <b>3₁₀ helix</b> („drie-tien”) is strakker gedraaid: <b>3 residues</b> per draai, en elke C=O maakt een waterstofbrug met de N–H van het residu <b>3 plaatsen</b> verder (i → i+3). De <b>π helix</b> is wijder: <b>4.4 residues</b> per draai, met de brug naar het residu <b>5 plaatsen</b> verder (i → i+5). De cursus noemt hem zeldzaam.</p><p>Onthoud het als een reeks: hoe groter de sprong van de waterstofbrug, hoe meer residues in één draai. De middelste, α, is de gewone. Dit is examenvraag 2 van het voorbeeldexamen: welke helices, uitleg, en welke het meest en het minst voorkomt.</p>",
          result: "Drie helices: α het vaakst, 3₁₀ minder, π het minst.",
          confuse: [{ with: "α helix", diff: "de getallen 3 / 3.6 / 4.4 en i+3 / i+4 / i+5 worden in foute opties graag verwisseld." }],
          exam: "The 3₁₀ helix has 3 residues per turn (i→i+3) and the rare π helix 4.4 residues per turn (i→i+5); both are less common than the α helix.",
          page: "../chapter_2/2.02_secondary_structure.html"
        },
        {
          id: "bsheet",
          name: "β strand and β sheet",
          full: "Beta strand, (pleated) beta sheet",
          problem: "Wat is de tweede grote vorm, naast de helix?",
          short: "Een <b>β strand</b> is kort (<b>5–8 residues</b>) en bijna helemaal uitgerekt (zigzag). Strengen naast elkaar, verbonden door waterstofbruggen, vormen een geplooid <b>β sheet</b>. Zijketens wijzen <b>afwisselend</b> naar beide kanten. <b>Parallel</b>: buren in dezelfde richting (N → C). <b>Antiparallel</b>: tegengestelde richting. <b>Mixed</b>: veel minder vaak.",
          vs: "Hier: parallel = buurstrengen in dezelfde richting. <b>Antiparallel</b>: buurstrengen in tegengestelde richting.",
          story: "<p>De tweede manier om een stuk keten vast te leggen is het omgekeerde van een spiraal: rek het uit. Een <b>β strand</b> is kort, 5 tot 8 residues, en bijna volledig uitgestrekt, als een zigzag. Eén streng alleen is niet stabiel, maar leg je strengen naast elkaar, dan maken ze waterstofbruggen met elkaar. Zo ontstaat een <b>β sheet</b>, geplooid zoals de plooien van een rok (<b>pleated</b>). De zijketens steken afwisselend naar boven en naar onder.</p><p>Elke streng heeft een richting, van N- naar C-terminus; je tekent ze als pijlen. Lopen de buren dezelfde kant op, dan is het sheet <b>parallel</b>; lopen ze om beurten tegengesteld, dan <b>antiparallel</b>. Een <b>mixed</b> sheet heeft beide soorten paren en is veel zeldzamer.</p>",
          result: "Een vlak, geplooid blad van strengen, parallel of antiparallel.",
          confuse: [{ with: "Twist and β bulge", diff: "deze kaart beschrijft het sheet zelf; twist en bulge zijn kleine afwijkingen van het perfecte sheet." }],
          exam: "A β strand is 5–8 residues and almost fully extended; strands hydrogen-bond side by side into a pleated sheet that is parallel, antiparallel or (rarely) mixed.",
          page: "../chapter_2/2.02_secondary_structure.html"
        },
        {
          id: "twist",
          name: "Twist and β bulge",
          full: "",
          problem: "Waarom zijn echte strengen zelden perfect recht?",
          short: "Strengen hebben bijna altijd een <b>twist</b>, meestal <b>right-handed</b>, omdat (φ, ψ) = (−135°, 135°) energetisch beter is dan volledig uitgerekt (−180°, 180°). Een <b>β bulge</b> is een lokale verstoring van de waterstofbruggen: een bobbeltje in het sheet (Richardson et al., 1978).",
          vs: "Hier: twist = de hele streng draait licht (rechtsom). <b>β bulge</b>: één lokaal bobbeltje door verstoorde waterstofbruggen.",
          story: "<p>In een tekening staan strengen kaarsrecht, maar in echte eiwitten bijna nooit. Ze zijn licht gedraaid, een <b>twist</b>, en die draai is meestal rechtsdraaiend. De reden zit in de hoeken: de combinatie φ = −135°, ψ = 135° heeft een lagere energie dan de volledig uitgerekte −180°, 180°. Het eiwit kiest de gunstigste.</p><p>Soms is het patroon van waterstofbruggen ook lokaal verstoord. Dan ontstaat een klein bobbeltje in het sheet: een <b>β bulge</b>, voor het eerst beschreven door Richardson en collega's in 1978.</p>",
          result: "Echte sheets zijn licht gedraaid en kunnen kleine bobbels hebben.",
          confuse: [],
          exam: "β strands generally have a right-handed twist because (−135°, 135°) is energetically more favourable than (−180°, 180°); a β bulge is a local disruption of the strand's hydrogen bonds.",
          page: "../chapter_2/2.02_secondary_structure.html"
        },
        {
          id: "loops",
          name: "Loops and coils",
          full: "",
          problem: "Wat ligt er tussen de helices en strengen?",
          short: "<b>Loops</b> of <b>coils</b> zijn onregelmatige stukken tussen regelmatige structuren, meestal aan het <b>oppervlak</b>; er kan een <b>active site</b> in liggen. Types: <b>hairpin loop</b> 4–5 residues (tussen antiparallelle strengen), <b>omega (Ω) loop</b> 6–16, <b>extended loop</b> meer dan 16, <b>random coil</b> = wanordelijk, geen stabiele vorm.",
          vs: "Hier: hairpin = 4–5 residues, omega = 6–16. <b>Random coil</b>: geen vaste lengte, gewoon geen stabiele vorm.",
          story: "<p>Helices en sheets maken het grootste deel van de secundaire structuur uit. Maar ertussen moet de keten van richting veranderen. Die onregelmatige stukken heten <b>loops</b> of <b>coils</b> (lussen, kluwens). Ze liggen meestal aan het oppervlak van het eiwit en vormen de overgang tussen regelmatige stukken. Onregelmatig betekent niet onbelangrijk: de <b>active site</b> van een enzym, de plek waar de chemie gebeurt, kan in een lus liggen.</p><p>Omdat ze onregelmatig zijn, zijn ze moeilijk te classificeren. Een paar types hebben toch een naam. Een <b>hairpin loop</b> van 4 tot 5 residues verbindt vaak twee antiparallelle strengen: dat is het minimum om van de ene naar de andere te keren. Een <b>omega loop</b> (6–16) heeft de vorm van de letter Ω. Langer dan 16 heet een <b>extended loop</b>. Een <b>random coil</b> is wanordelijk en vormt geen stabiele structuur.</p>",
          result: "Onregelmatige verbindingsstukken aan het oppervlak, soms met de actieve plaats.",
          confuse: [{ with: "β hairpin", diff: "de hairpin loop is alleen de korte bocht; de β hairpin is het hele motief van twee strengen plus die bocht." }],
          exam: "Loops lie mostly at the surface; a hairpin loop has 4–5 residues, an omega loop 6–16, an extended loop more than 16, and a random coil is disordered.",
          page: "../chapter_2/2.02_secondary_structure.html"
        }
      ]
    },
    // ───────────────────────────── 4 TERTIARY ─────────────────────────────
    {
      id: "h4", n: 4, color: "#6c3483",
      q: "Tertiary structure: the 3D fold of one chain, its domains and motifs",
      qNl: "Tertiaire structuur: de 3D-vouw van één keten, met domeinen en motieven",
      nl: "Helices, strengen en lussen pakken samen tot de vorm van de hele keten. Sommige stukken vouwen zelfstandig (domeinen), andere zijn kleine terugkerende combinaties (motieven).",
      items: [
        {
          id: "tertiary",
          name: "Tertiary structure (Mirsky & Pauling)",
          full: "",
          problem: "Hoe ziet de hele keten eruit in 3D, en wie beschreef dat eerst?",
          short: "<b>Tertiary structure</b> = de globale 3D-vorm van één polypeptideketen. <b>Mirsky en Pauling</b> (1936): één ononderbroken keten, gevouwen in één unieke vorm, vastgehouden door <b>hydrogen bonds</b>. Op dit niveau spelen de <b>side chains</b> een veel actievere rol (zijketen met zijketen); de ruggengraat bouwt vooral de secundaire structuur. Sommige eiwitten blijven ongeordend tot een bepaalde interactie.",
          vs: "Hier: tertiair = zijketens werken samen, hele keten. <b>Secondary structure</b>: ruggengraat-waterstofbruggen, lokaal stuk.",
          story: "<p>Je hebt nu helices, strengen en lussen. Hoe liggen die ten opzichte van elkaar? Dat is de <b>tertiary structure</b>: de globale 3D-vorm van één polypeptideketen. Al in 1936 beschreven <b>Alfred Mirsky en Linus Pauling</b> de kern ervan: een natief eiwit is één keten die ononderbroken door de molecule loopt, gevouwen in één uniek bepaalde vorm, vastgehouden door <b>hydrogen bonds</b>. Opvallend: ze voorspelden die rol van waterstofbruggen nog vóór de ketentheorie bewezen was.</p><p>Wie doet hier het werk? Bij secundaire structuur zijn het de ruggengraatatomen. Op het tertiaire niveau nemen de <b>side chains</b> het over: ze trekken aan elkaar en duwen elkaar weg. De meeste eiwitten vouwen altijd tot dezelfde vorm, want die is nodig voor hun functie. Sommige eiwitten blijven echter ongeordend tot ze een partner tegenkomen (hoofdstuk 9, disordered proteins).</p>",
          result: "Eén unieke 3D-vorm per keten, gestuurd door interacties tussen zijketens.",
          confuse: [{ with: "Protein fold vs protein folding", diff: "tertiary structure is het niveau; fold is het eindresultaat en folding het proces ernaartoe." }],
          exam: "Tertiary structure is the global 3D structure of one polypeptide chain; at this level side-chain interactions play a much more active role than in secondary structure.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "foldfolding",
          name: "Protein fold vs protein folding",
          full: "",
          problem: "Twee bijna gelijke woorden: wat is het verschil?",
          short: "<b>Protein fold</b> = het <b>resultaat</b>: de uiteindelijke 3D tertiaire structuur (een zelfstandig naamwoord, „de vouw”). <b>Protein folding</b> = het <b>proces</b> waarbij de lineaire keten in die vorm vouwt.",
          vs: "Hier: fold = het eindresultaat. <b>Folding</b>: het proces om daar te geraken.",
          story: "<p>Twee woorden die bijna gelijk klinken, maar iets anders betekenen. Denk aan origami. Het gevouwen kraanvogeltje op tafel is de <b>fold</b>: het resultaat, de uiteindelijke tertiaire structuur. Het vouwen zelf, stap na stap, van een plat blad tot een vogel, is de <b>folding</b>: het proces.</p><p>Bij een eiwit is het „platte blad” de lineaire keten aminozuren, en de fold is de 3D-vorm waarin die terechtkomt. Als een examenvraag „fold” zegt, bedoelt ze de vorm; „folding” is de beweging ernaartoe.</p>",
          result: "Fold = vorm (zelfstandig naamwoord), folding = proces (werkwoord).",
          confuse: [],
          exam: "The protein fold is the final 3D tertiary structure; protein folding is the process of folding the linear chain into it.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "domain",
          name: "Domain",
          full: "",
          problem: "Hoe noem je een deel van een eiwit dat op zichzelf vouwt?",
          short: "Een <b>domain</b> is een <b>compact</b>, <b>structurally independent</b> stuk van een eiwit: het behoudt zijn vorm ook als je het uit het eiwit knipt. Hetzelfde domein kan voorkomen in eiwitten die verder verschillen. Een domein heeft vaak een eigen functie (hoofdstuk 5, conserved domains).",
          vs: "Hier: een domein vouwt zelfstandig en is groter. <b>Motif</b>: 2–3 secundaire structuren, niet per se zelfstandig.",
          story: "<p>Grote eiwitten bestaan vaak uit meerdere blokken. Zo'n blok heet een <b>domain</b>: een compact stuk van de keten dat <b>structurally independent</b> is. Knip je het uit het eiwit, dan houdt het nog steeds zijn typische vorm. Denk aan een Lego-blok dat in verschillende bouwwerken past.</p><p>Daarom kom je hetzelfde domein tegen in eiwitten die verder heel anders zijn. Een domein heeft vaak een eigen taak. In hoofdstuk 5 zoek je zulke terugkerende domeinen op met CDD en CD-search.</p>",
          result: "Een zelfstandig vouwend blok dat in veel eiwitten terugkomt.",
          confuse: [{ with: "Motif (supersecondary structure)", diff: "een domein is groter en vouwt zelfstandig; een motief is 2–3 elementen en hoeft niet zelfstandig te zijn." }],
          exam: "A domain is a compact, structurally independent section of a protein that can occur in otherwise different proteins.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "motif",
          name: "Motif (supersecondary structure)",
          full: "",
          problem: "Hoe noem je een klein, terugkerend patroon van twee of drie helices of strengen?",
          short: "Een <b>motif</b> of <b>supersecondary structure</b> is een kleine substructuur van <b>twee of drie</b> secundaire structuren samen, die in veel verschillende eiwitten terugkomt. Het is <b>niet per se structureel zelfstandig</b>. Vaak heeft het een belangrijke functie en is het dan de <b>minimal functional unit</b>. De grens met tertiair is wat subjectief.",
          vs: "Hier: motief = 2–3 elementen, minimale functionele eenheid. <b>Domain</b>: groter, compact en vouwt zelfstandig.",
          story: "<p>Men zag dat twee of drie secundaire structuren vaak op dezelfde manier samen liggen, in heel veel verschillende eiwitten. Zo'n combinatie kreeg een eigen naam: <b>supersecondary structure</b>, of kortweg <b>motif</b>. Voorbeelden zijn de helix-turn-helix en de β-α-β (bak 5).</p><p>Een motief is maar een stukje van de hele vorm en hoeft niet op zichzelf stabiel te zijn. Maar het heeft vaak een belangrijke functie; dan is het de kleinste eenheid die die functie nog kan uitvoeren, de <b>minimal functional unit</b>. Omdat het maar een deel van de tertiaire structuur is, is de grens tussen „supersecundair” en „tertiair” een beetje een kwestie van mening.</p>",
          result: "Kleine, herbruikbare patronen die vaak een eigen taak hebben.",
          confuse: [{ with: "Domain", diff: "een motief is kleiner en niet per se zelfstandig; een domein vouwt op zichzelf." }],
          exam: "A motif or supersecondary structure is two or three secondary structure elements together, not necessarily structurally independent, often the minimal functional unit.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        }
      ]
    },
    // ───────────────────────────── 5 TOPOLOGIES ─────────────────────────────
    {
      id: "h5", n: 5, color: "#1e8449",
      q: "Topologies: named arrangements of helices and strands you must recognise in a cartoon",
      qNl: "Topologieën: benoemde schikkingen van helices en strengen die je op een tekening herkent",
      nl: "Een cartoon toont helices als cilinders en strengen als pijlen. Sommige schikkingen komen zo vaak terug dat ze een naam hebben: alleen helices (α), alleen strengen (β) of beide (α/β).",
      items: [
        {
          id: "hth",
          name: "Helix-turn-helix (HTH)",
          full: "",
          problem: "Welk klein α-motief kan DNA binden?",
          short: "Twee <b>α helices</b> verbonden door een korte <b>turn</b> van enkele aminozuren. Een belangrijk motief dat <b>DNA kan binden</b>. Niet verwarren met het <b>helix-loop-helix (bHLH)</b> domein.",
          vs: "Hier: helix-turn-helix, een motief dat DNA bindt. <b>Helix-loop-helix (bHLH)</b>: een ander domein, niet hetzelfde.",
          story: "<p>Het eenvoudigste α-motief: neem twee α helices en verbind ze met een korte bocht, een <b>turn</b> van maar een paar aminozuren. Dat is de <b>helix-turn-helix</b> (HTH). Klein, maar belangrijk: dit motief kan <b>DNA binden</b>.</p><p>Let op de naamval: er bestaat ook een <b>helix-loop-helix</b> (bHLH) domein. Ander woord in het midden (loop in plaats van turn), andere structuur. De cursus waarschuwt expliciet om ze niet te verwarren.</p>",
          result: "Een klein motief van twee helices dat aan DNA kan binden.",
          confuse: [{ with: "Four-helix bundle", diff: "HTH heeft twee helices en een korte turn; de bundel heeft vier helices en drie lussen." }],
          exam: "The helix-turn-helix motif is two α helices joined by a short turn and can bind DNA; it should not be confused with the helix-loop-helix (bHLH) domain.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "fourhelix",
          name: "Four-helix bundle",
          full: "",
          problem: "Hoe ziet een eiwit uit enkel helices eruit dat vaak terugkomt?",
          short: "Vier <b>α helices</b>, meestal uit <b>één keten</b>, verbonden door <b>drie loops</b> (op-neer-op-neer). Tussen de helices zitten vooral <b>hydrofobe</b> residues; de polaire zijketens wijzen naar buiten, naar het oppervlak. Eén van de drie vormen van examenvraag 14.",
          vs: "Hier: alleen helices, vier naast elkaar. <b>β barrel</b>: alleen strengen, gesloten tot een buis.",
          story: "<p>Leg vier α helices naast elkaar als vier potloden in een bosje, en verbind ze met drie lussen zodat de keten op-neer-op-neer loopt. Dat is de <b>four-helix bundle</b>. Meestal komen alle vier de helices uit één en dezelfde keten.</p><p>Waarom blijft dat bosje samen? Aan de binnenkant, waar de helices elkaar raken, zitten vooral hydrofobe residues, weg van het water. De polaire zijketens wijzen naar buiten. Op een cartoon herken je het aan: alleen cilinders, vier, zij aan zij.</p>",
          result: "Een stabiel bosje van vier helices met een vettige binnenkant.",
          confuse: [{ with: "Helix-turn-helix (HTH)", diff: "HTH is twee helices met een turn; de bundel is vier helices met drie lussen." }],
          exam: "A four-helix bundle consists of four α helices, usually from one chain, connected by three loops, with mainly hydrophobic residues between the helices.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "bhairpin",
          name: "β hairpin and Greek key",
          full: "",
          problem: "Wat zijn de eenvoudigste vaste schikkingen van strengen?",
          short: "<b>β hairpin</b>: twee <b>antiparallelle</b> strengen verbonden door een hairpin loop; die korte lus vraagt ongewone hoeken, dus één residu is meestal <b>glycine of proline</b>. <b>Greek key</b>: drie op-en-neer strengen verbonden door hairpins, dan een langere verbinding naar een <b>4e streng die naast de eerste</b> ligt.",
          vs: "Hier: hairpin = 2 strengen, één korte bocht. <b>Greek key</b>: 4 strengen, de 4e komt naast de 1e te liggen.",
          story: "<p>Neem een streng, maak een scherpe bocht en laat de keten in tegengestelde richting teruglopen: twee antiparallelle strengen met een <b>hairpin loop</b> ertussen. Dat is de <b>β hairpin</b>. De bocht is zo kort dat ze ongewone φ/ψ-hoeken nodig heeft. Daarom zit er meestal een <b>glycine</b> (flexibel) of een <b>proline</b> (bocht door zijn ring) in.</p><p>Een uitgebreidere versie is de <b>Greek key</b>, genoemd naar het Griekse sleutelpatroon op vazen. Drie strengen gaan op en neer, verbonden door hairpins. Dan maakt de keten een langere omweg en legt de <b>vierde streng naast de eerste</b>.</p>",
          result: "Eenvoudige bouwstenen voor sheets, met een herkenbaar patroon.",
          confuse: [{ with: "Loops and coils", diff: "de hairpin loop is alleen de bocht van 4–5 residues; de β hairpin is de twee strengen plus die bocht." }],
          exam: "A β hairpin is two antiparallel strands joined by a hairpin loop, usually with a glycine or proline; in a Greek key the fourth strand lies next to the first.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "sandbarrel",
          name: "β sandwich and β barrel",
          full: "",
          problem: "Hoe kunnen β sheets een grotere 3D-vorm maken?",
          short: "<b>β sandwich</b>: strengen vormen <b>twee β sheets bovenop elkaar</b>; typisch voor <b>immunoglobulins</b> (antistoffen). <b>β barrel</b>: één groot sheet <b>gesloten tot een vat</b>, strengen meestal antiparallel; in <b>porins</b> en andere transmembraaneiwitten. Kern vooral hydrofoob, polaire residues buiten.",
          vs: "Hier: sandwich = twee platte sheets op elkaar, immunoglobulinen. <b>β barrel</b>: één sheet rond gesloten, porines.",
          story: "<p>Je kan sheets op twee manieren groter maken. Leg twee sheets plat op elkaar, als twee sneden brood: dat is een <b>β sandwich</b>. Het is typisch voor <b>immunoglobulins</b>, de antistoffen van ons afweersysteem (de immunoglobulin fold).</p><p>Of rol één groot sheet op en sluit het, zodat de laatste streng weer tegen de eerste ligt: een <b>β barrel</b>, een vat. De strengen zijn meestal antiparallel. Je vindt zo'n vat in <b>porins</b>: eiwitten die een gat (porie) door een membraan maken. Volgens de cursus is de kern vooral hydrofoob en zitten polaire residues vooral buiten. Op een cartoon: alleen pijlen, naast elkaar, gesloten tot een buis. Dit is een van de drie vormen van examenvraag 14.</p>",
          result: "Twee grote β-vormen: platte sandwich of gesloten vat.",
          confuse: [{ with: "Four-helix bundle", diff: "de barrel heeft alleen strengen; de bundel alleen helices." }],
          exam: "A β sandwich is two β sheets packed on top of each other (immunoglobulins); a β barrel is a large β sheet closed into a barrel, found in porins.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "bab",
          name: "β-α-β motif and Rossmann fold",
          full: "",
          problem: "Hoe combineer je strengen en helices tot een gemengde vorm?",
          short: "<b>β-α-β motif</b>: streng – helix – streng, <b>altijd right-handed</b>. α/β-topologieën bestaan meestal uit herhalingen ervan. <b>Rossmann fold</b>: een β-α-β-eenheid waarin de <b>strengen parallel</b> zijn aan elkaar, de <b>helices parallel</b> aan elkaar, en de helices <b>antiparallel aan de strengen</b>.",
          vs: "Hier: Rossmann = strengen onderling parallel. <b>β hairpin</b>: twee strengen antiparallel.",
          story: "<p>Wil je twee <b>parallelle</b> strengen naast elkaar leggen, dan moet de keten na de eerste streng terug naar het begin. Dat doet ze via een helix die er bovenop ligt: streng, helix, streng. Dat is het <b>β-α-β motif</b>, en de cursus zegt dat het <b>altijd rechtsdraaiend</b> is. De meeste α/β-topologieën zijn herhalingen van dit motief.</p><p>Een beroemd voorbeeld is de <b>Rossmann fold</b> (in de syllabus „Rossman”). Daar liggen de strengen parallel aan elkaar, de helices parallel aan elkaar, en de helices antiparallel aan de strengen: ze lopen telkens terug.</p>",
          result: "De basis van gemengde α/β-eiwitten: parallelle strengen verbonden door helices.",
          confuse: [{ with: "Horseshoe", diff: "ook α/β, maar het sheet is gebogen tot een hoefijzer met de helices aan de buitenkant." }],
          exam: "The β-α-β motif is always right-handed; in the Rossmann fold the strands are parallel, the helices are parallel, and the helices are antiparallel to the strands.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        },
        {
          id: "horseshoe",
          name: "Horseshoe",
          full: "",
          problem: "Hoe ziet de gebogen α/β-vorm van examenvraag 14 eruit?",
          short: "Voorbeeld: <b>placental ribonuclease inhibitor</b> (Kobe en Deisenhofer, 1993): een β sheet van <b>17 strengen</b> gebogen tot een <b>hoefijzer</b>, met <b>16 α helices</b> tegen de <b>buitenkant</b>. Op een cartoon: een gebogen „U” met strengen binnen en helices buiten.",
          vs: "Hier: strengen binnen in de boog, helices buiten. <b>β barrel</b>: alleen strengen, helemaal gesloten.",
          story: "<p>Stel je een sheet voor dat zo lang is dat het buigt, maar niet sluit. Het voorbeeld van de cursus is de <b>placental ribonuclease inhibitor</b>, opgehelderd door Kobe en Deisenhofer in 1993 (in de syllabus „Diesenhofer”). Het sheet heeft <b>17 strengen</b> en is gebogen tot een <b>hoefijzer</b>. Tegen de buitenkant van de boog liggen <b>16 α helices</b>.</p><p>Herkennen op een cartoon: een gebogen U-vorm, met pijlen aan de binnenkant en cilinders aan de buitenkant. Samen met de β barrel en de four-helix bundle is dit een van de drie vormen die examenvraag 14 liet benoemen.</p>",
          result: "Een open, gebogen α/β-vorm: strengen binnen, helices buiten.",
          confuse: [{ with: "β sandwich and β barrel", diff: "het hoefijzer is open en heeft ook helices; het vat is gesloten en heeft alleen strengen." }],
          exam: "In the horseshoe fold of placental ribonuclease inhibitor, a 17-stranded β sheet is bent into a horseshoe with 16 α helices on the outer surface.",
          page: "../chapter_2/2.03_tertiary_structure_topologies.html"
        }
      ]
    },
    // ───────────────────────────── 6 FORCES ─────────────────────────────
    {
      id: "h6", n: 6, color: "#a04000",
      q: "Stabilising forces: what holds the fold together, plus modifications and metals",
      qNl: "Stabiliserende krachten: wat de vouw bijeenhoudt, plus modificaties en metalen",
      nl: "Vier interacties houden de tertiaire structuur samen (examenvraag 4). Daarnaast kunnen modificaties, suikers, vetten en metalen de vorm mee bepalen.",
      items: [
        {
          id: "hydrophobic",
          name: "Hydrophobic effect",
          full: "",
          problem: "Waarom zitten bepaalde aminozuren binnenin en andere aan de buitenkant?",
          short: "Hydrofobe zijketens worden in de <b>core</b> gepakt, weg van het water; geladen en polaire residues vormen het <b>oppervlak</b>. De ruggengraat is polair: in de kern moeten zijn waterstofbrugroepen <b>saturated</b> zijn. Helices en sheets doen dat met hun regelmatige bruggen; daarom zijn ze zo belangrijk voor de kern. Opgesloten water kan bij de structuur horen.",
          vs: "Hier: hydrofoob effect = olie binnen, water buiten (niet covalent). <b>Disulfide bond</b>: de enige covalente binding.",
          story: "<p>De meeste eiwitten leven in water. Hydrofobe zijketens (G A V L I M P F W) houden daar niet van, zoals olie in soep. Dus vouwt het eiwit zo dat die zijketens binnenin samenkomen, in de <b>core</b>, en de geladen en polaire zijketens buiten liggen, in contact met water en ionen. Dat is het <b>hydrophobic effect</b>.</p><p>Er is een probleem: de ruggengraat zelf is polair, met zijn N–H en C=O. Om toch in de vettige kern te passen, moeten die groepen allemaal gebonden zijn (<b>saturated</b>). Helices en sheets doen precies dat met hun vaste patroon van waterstofbruggen; daarom zijn ze zo belangrijk voor de kern. Een polaire zijketen kan ook binnen zitten als ze een brugpartner heeft. Soms zitten er watermoleculen opgesloten in een holte; die horen dan bij de structuur.</p>",
          result: "Een vettige kern met een waterminnend oppervlak.",
          confuse: [{ with: "Hydrogen bonds", diff: "het hydrofoob effect is het wegduiken van water; waterstofbruggen zijn de bruggetjes die de polaire groepen in de kern neutraliseren." }],
          exam: "Through the hydrophobic effect, hydrophobic side chains are packed into the core and polar and charged residues form the surface; helices and sheets saturate the polar backbone groups inside the core.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "hbond",
          name: "Hydrogen bonds",
          full: "",
          problem: "Welke zwakke bruggetjes houden zowel secundaire als tertiaire structuur samen?",
          short: "Een <b>hydrogen bond</b> is een zwakke aantrekking tussen een H op N of O en een andere O of N. Ze stabiliseren de <b>secondary structure</b> en (zoals Mirsky en Pauling zagen) ook de <b>tertiary structure</b>: tussen begraven polaire residues, met de ruggengraat en met opgesloten watermoleculen. Eén van de vier antwoorden op examenvraag 4.",
          vs: "Hier: waterstofbrug = H tussen N/O en O/N, zwak. <b>Salt bridge</b>: een + en een − residu samen.",
          story: "<p>Een <b>hydrogen bond</b> (waterstofbrug) is een zwakke aantrekking: een H die op een N of O zit, wordt aangetrokken door een andere O of N in de buurt. Eén brug is zwak, maar duizenden samen houden veel vast.</p><p>In helices en sheets verbinden ze ruggengraatatomen. Mirsky en Pauling zagen al in 1936 dat ze ook de hele tertiaire structuur mee vasthouden: tussen polaire zijketens die binnenin begraven zitten, tussen zijketens en de ruggengraat, en met watermoleculen die in een holte opgesloten zitten.</p>",
          result: "Veel zwakke bruggen samen stabiliseren zowel lokale als globale vorm.",
          confuse: [{ with: "Salt bridge (ion pair)", diff: "een waterstofbrug heeft geen volle ladingen nodig; een zoutbrug koppelt een positief en een negatief geladen residu." }],
          exam: "Hydrogen bonds stabilise secondary structure and also tertiary structure, between buried polar residues, the backbone and trapped water molecules.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "saltbridge",
          name: "Salt bridge (ion pair)",
          full: "",
          problem: "Hoe kan een geladen residu toch in de vettige kern zitten?",
          short: "Een geladen residu kan in de hydrofobe kern zitten als het gekoppeld is aan een residu met <b>tegengestelde lading</b> (bv. Lys⁺ naast Asp⁻), zodat de netto lading <b>nul</b> is. Dat heet een <b>salt bridge</b> of <b>ion pair</b>, voorgesteld door <b>Eyring en Stearn</b> (1939).",
          vs: "Hier: zoutbrug = + en − samen, netto nul, niet covalent. <b>Disulfide bond</b>: covalente S–S tussen twee cysteïnes.",
          story: "<p>Een volle lading in de vettige kern is normaal een slecht idee. Maar het kan wel, op één voorwaarde: het geladen residu brengt een partner met de tegengestelde lading mee. Een positieve lysine naast een negatief aspartaat bijvoorbeeld. Samen is de netto lading nul, en het paar trekt elkaar sterk aan.</p><p>Zo'n paar heet een <b>salt bridge</b> (zoutbrug) of <b>ion pair</b>. Het idee werd in 1939 voorgesteld door Eyring en Stearn.</p>",
          result: "Twee tegengestelde ladingen die elkaar neutraliseren en vasthouden.",
          confuse: [{ with: "Disulfide bond", diff: "een zoutbrug is een aantrekking tussen ladingen; een disulfidebrug is een echte covalente binding." }],
          exam: "A salt bridge or ion pair pairs two residues of opposite charge so that the net charge is zero, allowing charged residues in the hydrophobic core (Eyring and Stearn, 1939).",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "disulfide",
          name: "Disulfide bond",
          full: "Disulfide bridge",
          problem: "Welke sterke, covalente kruisverbinding kan een eiwit maken?",
          short: "Van de 20 aminozuren maakt alleen <b>cysteine</b> een <b>covalente</b> kruisverbinding. Zijn zijketen eindigt op een <b>thiol</b> (–SH). Twee thiolen: –SH + HS– → <b>–S–S–</b>, de <b>disulfide bond</b>. Dat stabiliseert de vouw extra. Maar de meeste cysteïnes zitten <b>niet</b> in een disulfidebrug.",
          vs: "Hier: disulfide = covalent, alleen cysteïne. <b>Other three</b> (hydrofoob, H-brug, zoutbrug): zwakker, niet covalent.",
          story: "<p>De andere drie krachten zijn zwakke aantrekkingen. Er is er maar één die een echte <b>covalent bond</b> legt, een sterke binding waarbij atomen elektronen delen. Van de 20 aminozuren kan alleen <b>cysteine</b> dat. Zijn zijketen eindigt op een <b>thiol</b>-groep, –SH.</p><p>Komen twee cysteïnes dicht bij elkaar, dan kunnen hun zwavels aan elkaar binden: –SH + HS– wordt –S–S–. Dat is een <b>disulfide bond</b> of zwavelbrug, en die houdt de vouw extra stevig vast. Een valkuil: de meeste cysteïnes in eiwitten zitten niet in zo'n brug. Samen met het hydrofoob effect, waterstofbruggen en zoutbruggen is dit het antwoord op examenvraag 4.</p>",
          result: "Een sterke, covalente brug tussen twee cysteïnes.",
          confuse: [{ with: "Salt bridge (ion pair)", diff: "disulfide is covalent tussen twee cysteïnes; een zoutbrug is een niet-covalent paar van tegengestelde ladingen." }],
          exam: "The disulfide bond is the only covalent cross-link: two cysteine thiol groups form –S–S–; most cysteines are not in a disulfide bond.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "collagen",
          name: "Collagen and hydroxyproline",
          full: "",
          problem: "Hoe helpt een modificatie de vorm van een structureel eiwit?",
          short: "<b>Collagen</b> (bindweefsel) is een <b>triple helix</b>: drie ketens in elkaar gedraaid, elk een herhaling van <b>glycine – proline – hydroxyproline</b>. <b>Hydroxyproline</b> (proline + –OH) helpt de stabiliteit. Het enzym <b>prolyl hydroxylase</b> maakt het na de vertaling en gebruikt <b>vitamin C</b> als <b>coenzyme</b>.",
          vs: "Hier: collageen = drie ketens, Gly–Pro–Hyp, vitamine C nodig. <b>Zinc finger</b>: zink op Cys/His, bindt DNA.",
          story: "<p>Modificaties kunnen soms cruciaal zijn voor de vorm. Het voorbeeld is <b>collagen</b>, het hoofdbestanddeel van bindweefsel in pezen, huid en bot. Collageen bestaat uit drie ketens die in elkaar gedraaid zijn tot een <b>triple helix</b>. Elke keten is een herhaling van glycine – proline – <b>hydroxyproline</b>.</p><p>Hydroxyproline is een proline met een extra –OH, en die helpt het weefsel stabiel te houden. De cel bouwt het niet rechtstreeks in: het enzym <b>prolyl hydroxylase</b> zet de OH op proline na de vertaling (een PTM). Dat enzym heeft <b>vitamin C</b> nodig als <b>coenzyme</b>, een klein hulpmolecule zonder welk het niet werkt.</p>",
          result: "Een gemodificeerd aminozuur maakt een stevige drievoudige helix mogelijk.",
          confuse: [{ with: "α helix", diff: "de triple helix van collageen bestaat uit drie ketens samen; een α helix is een spiraal van één stukje keten." }],
          exam: "Collagen is a triple helix of Gly–Pro–hydroxyproline repeats; prolyl hydroxylase makes hydroxyproline and uses vitamin C as coenzyme.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "metals",
          name: "Sugars, lipids, metals and the zinc finger",
          full: "",
          problem: "Wat kunnen niet-eiwitmoleculen doen voor de vorm en de functie van een eiwit?",
          short: "<b>Carbohydrates</b> (suikers) en <b>lipids</b> (vetten) kunnen covalent aan residues hangen. Suikers: vaak op <b>extracellulaire</b> eiwitten (<b>localization</b>). Vetten: <b>verankeren in het membraan</b>. <b>Metals</b> zijn <b>cofactors</b> bij katalyse of nodig om te vouwen. De <b>zinc finger</b> vormt alleen met <b>zink</b> op cysteïnes (of Cys en His) en bindt <b>DNA</b>.",
          vs: "Hier: lipiden = anker in het membraan. <b>Carbohydrates</b>: vooral bij eiwitten buiten de cel, rol in lokalisatie.",
          story: "<p>Eiwitten werken niet altijd alleen. Er kunnen <b>carbohydrates</b> (suikers) en <b>lipids</b> (vetten) covalent aan bepaalde residues vasthangen. Suikermodificaties zie je veel bij eiwitten buiten de cel; volgens de cursus spelen ze mogelijk een rol in waar het eiwit terechtkomt (<b>localization</b>). Vetmodificaties werken als een anker dat het eiwit in het celmembraan vasthoudt.</p><p>Eiwitten kunnen ook kleine moleculen zoals <b>metal</b>-atomen binden. Veel enzymen gebruiken ze als <b>cofactors</b> bij hun chemie; andere hebben ze nodig om juist te vouwen. Het voorbeeld is de <b>zinc finger</b>: een motief waarmee sommige eiwitten aan DNA binden, dat alleen ontstaat als een zinkion bindt aan bepaalde cysteïnes, of cysteïnes en histidines.</p>",
          result: "Extra moleculen bepalen mee waar een eiwit zit, hoe het vouwt en wat het kan.",
          confuse: [{ with: "Helix-turn-helix (HTH)", diff: "beide binden DNA, maar de zinc finger heeft een zinkion nodig om te vormen; HTH is twee helices met een turn." }],
          exam: "Lipid modifications can anchor a protein in the membrane, and the zinc finger motif only forms when zinc binds certain cysteines, or cysteines and histidines.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        }
      ]
    },
    // ───────────────────────────── 7 CLASSES + QUATERNARY ─────────────────────────────
    {
      id: "h7", n: 7, color: "#2e4053",
      q: "Classification and quaternary structure: protein classes, and several chains together",
      qNl: "Indeling en quaternaire structuur: groepen, structuurklassen en meerdere ketens samen",
      nl: "Eiwitten kun je indelen volgens hun algemene eigenschappen of volgens hun secundaire structuur. En veel eiwitten bestaan uit meer dan één keten.",
      items: [
        {
          id: "groups",
          name: "Globular, membrane and fibrous proteins",
          full: "",
          problem: "In welke drie grote groepen deel je eiwitten in volgens hun algemene eigenschappen?",
          short: "Drie globale groepen: <b>globular proteins</b> (compacte bol, oplosbaar; bv. <b>myoglobin</b>, 1A6M), <b>membrane proteins</b> (in een membraan; bv. <b>rhodopsin</b>, 1AT9) en <b>fibrous proteins</b> (lange vezels, structureel; bv. <b>collagen</b>, 1QSU).",
          vs: "Hier: indeling op algemene biochemische eigenschappen. <b>Levitt & Chothia</b>: indeling op secundaire structuur.",
          story: "<p>De eenvoudigste indeling kijkt naar de algemene eigenschappen van een eiwit. <b>Globular proteins</b> zijn opgevouwen tot een compacte bol die in water oplost, zoals <b>myoglobin</b>. <b>Membrane proteins</b> zitten in een membraan, zoals <b>rhodopsin</b>, de lichtsensor in je oog. <b>Fibrous proteins</b> vormen lange vezels en hebben een structurele rol, zoals <b>collagen</b>.</p><p>De cursus geeft bij elk voorbeeld de PDB-code: 1A6M, 1AT9 en 1QSU (een PDB-code is de naam van vier tekens van een structuur in de Protein Data Bank, hoofdstuk 5).</p>",
          result: "Drie grote families met elk een typisch voorbeeld.",
          confuse: [{ with: "Levitt and Chothia classes", diff: "deze drie groepen kijken naar algemene eigenschappen; Levitt en Chothia kijken naar helices en sheets." }],
          exam: "The three global groups are globular proteins (myoglobin), membrane proteins (rhodopsin) and fibrous proteins (collagen).",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "levitt",
          name: "Levitt and Chothia classes",
          full: "all α, all β, α/β, α+β",
          problem: "Hoe deel je eiwitten in volgens hun secundaire structuur?",
          short: "<b>Levitt en Chothia</b> (1976) maakten vier klassen volgens de overheersende secundaire structuur: <b>all α</b> (bijna alleen helices), <b>all β</b> (bijna alleen sheets), <b>α/β</b> (gemengd, vaak parallelle strengen verbonden door helices) en <b>α+β</b> (helices en sheets als <b>aparte</b> delen).",
          vs: "Hier: α/β = gemengd, om beurten (slash). <b>α+β</b>: helices en sheets naast elkaar, apart (plus).",
          story: "<p>In 1976 deelden <b>Levitt en Chothia</b> (in de syllabus „Chotia”) eiwitten als een van de eersten in volgens hun structuur. Ze keken welke secundaire structuur de overhand heeft en kwamen tot vier klassen. <b>All α</b> bevat bijna alleen helices; <b>all β</b> bijna alleen sheets.</p><p>De twee gemengde klassen zijn een valkuil. <b>α/β</b>, met een schuine streep, betekent echt gemengd: helix, streng, helix, streng, vaak parallelle strengen die verbonden zijn door helices (zoals de β-α-β van bak 5). <b>α+β</b>, met een plus, betekent dat helices en sheets allebei voorkomen maar in aparte stukken, niet door elkaar. Deze klassen komen terug in hoofdstuk 5, bij SCOP en CATH.</p>",
          result: "Vier structuurklassen die later de basis zijn van SCOP en CATH.",
          confuse: [{ with: "Globular, membrane and fibrous proteins", diff: "die indeling kijkt naar algemene eigenschappen; deze naar de secundaire structuur." }],
          exam: "Levitt and Chothia (1976) defined four classes: all α, all β, α/β (mixed, often parallel strands connected by helices) and α+β (helices and sheets in separate parts).",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        },
        {
          id: "quaternary",
          name: "Quaternary structure",
          full: "",
          problem: "Hoe noem je de vorm van een eiwit dat uit meerdere ketens bestaat?",
          short: "Veel eiwitten bestaan uit twee of meer apart gevouwen ketens: <b>multimeric proteins</b>, met een <b>quaternary structure</b>. De ketens heten <b>subunits</b> of <b>protomers</b>. <b>Homomeric</b>: identieke subunits (bv. een homodimeer). <b>Heteromeric</b>: verschillende. Dezelfde soort interacties houden ze samen; het contactvlak bevat apolaire residues, waterstofbruggen of disulfidebruggen.",
          vs: "Hier: homomeer = identieke subunits. <b>Heteromeric</b>: verschillende subunits.",
          story: "<p>Tertiaire structuur beschrijft één keten. Maar veel eiwitten werken niet als één enkele keten (een <b>monomer</b>). Ze bestaan uit twee of meer ketens die elk apart vouwen en dan samenkomen: <b>multimeric proteins</b>. De schikking van die ketens is de <b>quaternary structure</b>, en elke keten heet een <b>subunit</b> of <b>protomer</b>.</p><p>Zijn de subunits identiek, dan is het eiwit <b>homomeric</b>; twee identieke ketens heet een homodimeer. Zijn ze verschillend, dan is het <b>heteromeric</b>. Wat houdt ze samen? Dezelfde krachten als binnen één keten. Het contactvlak tussen subunits bestaat uit residues met apolaire zijketens, residues die waterstofbruggen maken, of disulfidebruggen. Hoofdstuk 8 bouwt hierop verder met eiwit-eiwitinteracties.</p>",
          result: "Meerdere gevouwen ketens vormen samen één werkend complex.",
          confuse: [{ with: "Domain", diff: "domeinen zijn stukken van één keten; subunits zijn aparte ketens." }],
          exam: "Multimeric proteins consist of two or more independently folded subunits (protomers) and have a quaternary structure; homomeric proteins have identical subunits, heteromeric proteins different ones.",
          page: "../chapter_2/2.04_interactions_and_quaternary.html"
        }
      ]
    }
  ]
};
