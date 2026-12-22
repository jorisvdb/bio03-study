// Chapter 8 – story data for the "Verhalen" page: the interaction databases (box T) apart from the methods.
// Sources: chapter_8/8.01–8.03 study pages (fact-checked against the syllabus).
window.VH = {
  ch: 8,
  title: "Protein interactions",
  big: "Where does a protein touch its partner, who is that partner, how do they fit together, and what does the whole network look like?",
  bigNl: "Waar raakt een eiwit zijn partner, wie is die partner, hoe passen ze in elkaar, en hoe ziet het hele netwerk eruit?",
  intro: "<p>Eiwitten werken zelden alleen. Bovenaan staan de <b>databanken</b> waar interacties verzameld worden: <b>STRING</b>, de lijst uit Tabel 8.1 en het <b>IMEx</b>-consortium. In het open-boekdeel van het voorbeeldexamen noem je er een als bron.</p><p>Dan het verhaal in vier stappen. Eerst wat een <b>multiple sequence alignment</b> verraadt: drie soorten residuen (examenvraag 10). Dan <b>waar</b> eiwitten elkaar raken: op structuur, op sequentie of hybride. Dan <b>met wie</b>: in het lab met <b>yeast two-hybrid</b> en massaspectrometrie, op de computer met genomen en uitlijningen. Dan <b>hoe</b> ze in elkaar passen: <b>docking</b>. Ten slotte zoom je uit naar het <b>netwerk</b> van alle interacties: hubs, bottlenecks, modules en bestandsformaten.</p>",
  resultLabel: "Wat je krijgt",
  mapLabel: "De methodes: elke bak beantwoordt één vraag, met de databanken hierboven",
  usesLabel: "Gebruikt",
  // ───────────────────────────── T DATABASES ─────────────────────────────
  tools: {
    id: "tools", n: "T", color: "#4a5568",
    q: "Interaction databases: where known and predicted interactions are collected",
    qNl: "Interactiedatabanken: waar gekende en voorspelde interacties verzameld worden",
    nl: "Experimenteel bevestigde interacties zijn het betrouwbaarst; voorspelde interacties zorgen voor meer dekking.",
    items: [
      {
        id: "string",
        name: "STRING",
        full: "Search Tool for the Retrieval of Interacting Genes/Proteins",
        problem: "Waar vind je gekende én voorspelde partners van een eiwit samen?",
        short: "<b>STRING</b>, de Search Tool for the Retrieval of Interacting Genes/Proteins, verzamelt interacties en bevat ook de <b>resultaten van de voorspellingsmethodes</b> uit bak 3 (genen naast elkaar, genfusie, fylogenetische profielen, gelijke bomen, gecorreleerde mutaties).",
        vs: "Hier: STRING = ook voorspelde interacties. <b>IntAct</b>: de moleculaire interactiedatabank van het EBI.",
        story: "<p><b>STRING</b> staat voor Search Tool for the Retrieval of Interacting Genes/Proteins. Het is een van de populaire databanken in Tabel 8.1 die je online kan doorzoeken.</p><p>Bijzonder aan STRING: het bevat ook de resultaten van computermethodes om partners te voorspellen (bak 3). Je ziet er dus niet alleen interacties die in het lab gemeten werden, maar ook interacties die afgeleid werden uit genomen en uitlijningen.</p>",
        result: "Gemeten en voorspelde partners op één plek.",
        confuse: [{ with: "Partners from genomes and sequences", diff: "die kaart beschrijft de voorspellingsmethodes; STRING bewaart hun resultaten." }],
        exam: "STRING (Search Tool for the Retrieval of Interacting Genes/Proteins) also holds results of computational partner-prediction methods.",
        page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
      },
      {
        id: "table81",
        name: "Interaction databases of Table 8.1",
        full: "",
        problem: "Welke databanken noem je als bron voor de interactiepartners van een eiwit?",
        short: "Tabel 8.1 (Miryala et al., 2018): <b>NCBI Gene</b> (genoverzicht, met interacties uit BIND, BioGRID, EcoCyc, HIV-1 en HPRD), <b>STRING</b>, <b>MINT</b> (Molecular INTeraction database), <b>iRefIndex</b> (interaction reference index), <b>IntAct</b> (EBI) en <b>Reactome</b> (manueel gecureerde kennisbank van <b>pathways</b>).",
        vs: "Hier: Reactome = manueel gecureerde pathways. <b>NCBI Gene</b>: geninfo, met interacties uit externe bronnen.",
        story: "<p>Verschillende populaire opslagplaatsen verzamelen gegevens over eiwit- en geninteracties en laten je ze online doorzoeken. De cursus noemt er zes (Miryala en collega's, 2018).</p><p><b>NCBI Gene</b> geeft informatie per gen en bevat ook interacties uit externe bronnen: BIND, BioGRID, EcoCyc, HIV-1-eiwitinteracties en HPRD. <b>STRING</b> bevat ook voorspellingen. <b>MINT</b> is de Molecular INTeraction database, <b>iRefIndex</b> een interaction reference index, <b>IntAct</b> de moleculaire interactiedatabank van het EBI, en <b>Reactome</b> een door mensen nagekeken kennisbank van biologische <b>pathways</b> (ketens van moleculen die een signaal of product doorgeven). In het open-boekdeel van het voorbeeldexamen moest je vier partners geven met hun bron: een van deze.</p>",
        result: "Zes namen om als bron te gebruiken.",
        confuse: [{ with: "IMEx and PSICQUIC", diff: "Tabel 8.1 noemt losse databanken; IMEx is een samenwerkingsverband en PSICQUIC een dienst die er veel tegelijk bevraagt." }],
        exam: "Popular interaction repositories include NCBI Gene, STRING, MINT, iRefIndex, IntAct (EBI) and Reactome, a manually curated pathway knowledgebase.",
        page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
      },
      {
        id: "imex",
        name: "IMEx and PSICQUIC",
        full: "International Molecular Exchange Consortium; Proteomics Standard Initiative Common Query Interface",
        problem: "Hoe krijg je hoogwaardige interactiedata uit veel databanken tegelijk?",
        short: "<b>IMEx</b> is een consortium waarin grote databanken samenwerken voor gestandaardiseerde annotatie: een <b>non-redundant</b> verzameling <b>manueel gecureerde</b> interacties uit literatuur en directe indieningen. Gebruikt: <b>IntAct</b>, <b>BioGRID</b>, <b>MatrixDB</b>, <b>InnateDB</b>. <b>PSICQUIC</b> is een webdienst die <b>veel databanken tegelijk</b> bevraagt. Veel databanken combineren curatie met <b>text mining</b>.",
        vs: "Hier: IMEx = samenwerking, gecureerd, zonder dubbels. <b>PSICQUIC</b>: één vraag naar veel databanken tegelijk.",
        story: "<p>Er zijn grote publieke verzamelingen van interactiedata. Ze bevatten experimenteel bevestigde interacties (het betrouwbaarst) en door de computer voorspelde interacties (die veel dekking toevoegen). In <b>IMEx</b>, het International Molecular Exchange Consortium, werken verschillende grote databanken samen voor gestandaardiseerde annotatie van hoge kwaliteit. IMEx levert een verzameling zonder dubbels van met de hand nagekeken interacties uit de literatuur en uit directe indieningen.</p><p>Veelgebruikte databanken zijn IntAct, BioGRID, MatrixDB en InnateDB, elk met een andere biologische focus. Omdat de data over veel plaatsen verspreid is, bestaat <b>PSICQUIC</b> (Proteomics Standard Initiative Common Query Interface): een webdienst om veel interactiedatabanken tegelijk te bevragen. Veel databanken combineren handwerk met <b>text mining</b>, computers die de wetenschappelijke literatuur lezen, om meer artikels te dekken.</p>",
        result: "Betrouwbare, samengevoegde interactiedata en één ingang om ze te bevragen.",
        confuse: [{ with: "Interaction databases of Table 8.1", diff: "IMEx en PSICQUIC staan in 8.6.5 over netwerken; Tabel 8.1 staat in 8.3." }],
        exam: "IMEx provides a non-redundant set of manually curated interaction data, and PSICQUIC is a web service to query many interaction databases simultaneously.",
        page: "../chapter_8/8.03_ppi_networks.html"
      }
    ]
  },
  hangers: [
    // ───────────────────────────── 1 MSA ─────────────────────────────
    {
      id: "h1", n: 1, color: "#1f6f8b",
      q: "Evolution in an alignment: which three kinds of residues carry information?",
      qNl: "Evolutie in een uitlijning: welke drie soorten residuen dragen informatie?",
      nl: "Interacties bestudeer je op twee vragen: waar raken ze elkaar, en wie zijn de partners. Een uitlijning van een familie verraadt veel, zonder 3D-structuur. Examenvraag 10.",
      items: [
        {
          id: "twoq",
          name: "Two questions and the lab methods",
          full: "",
          problem: "Welke twee vragen stel je over eiwitinteracties, en hoe beantwoordt het lab ze?",
          short: "Genen en eiwitten zitten in netwerken of <b>pathways</b>. De studie heeft twee kanten: (1) welke <b>residuen of regio's</b> doen mee aan de interactie, en (2) wie zijn de <b>partners</b>. Eerst in het lab: <b>binding studies</b> (chromatografie van complexen, <b>Co-IP</b>, <b>cross-linking</b>) en <b>indirect genetic methods</b> (<b>gene suppression</b>, <b>systematic mutagenesis</b>).",
          vs: "Hier: binding studies = trek het eiwit eruit en kijk wat meekomt. <b>Genetic methods</b>: zet een gen uit of muteer, en kijk wat verdwijnt.",
          story: "<p>Hoe meer we over de cel leren, hoe meer we zien dat genen en eiwitten deel zijn van complexe netwerken of <b>pathways</b>, niet losse dingen. Weten welke eiwitten met elkaar interageren is een belangrijke eerste stap om hun functie in die netwerken te begrijpen.</p><p>De studie heeft twee kanten: voorspellen welke residuen of regio's bij de interactie betrokken zijn (waar raken ze elkaar?, bak 2), en voorspellen welke eiwitten partners zijn (wie?, bak 3). Beide vragen worden meestal eerst in het lab beantwoord. Met <b>binding studies</b>: complexen isoleren met chromatografie, co-immunoprecipitatie (<b>Co-IP</b>) of cross-linking. Of met indirecte genetische methodes: een gen onderdrukken, of residuen één voor één muteren (systematische mutagenese), en kijken of de interactie of functie verdwijnt. Daarnaast ontstonden bio-informatische technieken, gebaseerd op de grote hoeveelheid sequentie- en genoominformatie.</p>",
          result: "Twee vragen (waar en met wie) en de labmethodes die ze eerst beantwoorden.",
          confuse: [{ with: "Yeast two-hybrid and mass spectrometry", diff: "Y2H en massaspectrometrie zijn de labmethodes voor partners in 8.4; Co-IP en cross-linking staan in 8.1." }],
          exam: "Interaction studies predict the residues or regions involved and the interaction partners; lab methods are binding studies (chromatography, Co-IP, cross-linking) and indirect genetic methods (gene suppression, systematic mutagenesis).",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "conserved",
          name: "Conserved positions",
          full: "",
          problem: "Wat betekent een kolom in de uitlijning die nooit verandert?",
          short: "Een <b>MSA</b> zet verwante sequenties onder elkaar, zodat overeenkomende posities in één kolom staan: een rijke bron van evolutionaire informatie. Een <b>conserved position</b> heeft (bijna) overal hetzelfde residu: geen verandering toegelaten. De meest gebruikte info. Belangrijk voor de <b>structuur</b> (meestal de <b>structurele kern</b>) of de <b>functie</b> (meestal de <b>active site</b>).",
          vs: "Hier: conserved = één kolom, overal hetzelfde. <b>Tree determinant</b>: één kolom, constant per subfamilie, verschillend ertussen.",
          story: "<p>Je hebt de sequenties van veel eiwitten uit dezelfde familie, bijvoorbeeld hetzelfde enzym in honderd soorten. Een <b>multiple sequence alignment</b> zet ze onder elkaar, één per rij, zo verschoven dat posities die met elkaar overeenkomen in dezelfde kolom staan. Een kolom is dus „dezelfde positie” in elk eiwit. De cursus noemt een MSA een rijke bron van evolutionaire informatie.</p><p>De eerste soort informatie: een <b>conserved position</b>, een kolom met (bijna) overal hetzelfde residu. Tijdens de evolutie werd daar geen verandering toegelaten. Dat is de meest gebruikte informatie. Zulke residuen zijn belangrijk voor de structuur (meestal in de structurele kern) of voor de functie (meestal in de actieve plaats, waar het enzym zijn chemie doet).</p>",
          result: "Kolommen die wijzen op de kern of de actieve plaats.",
          confuse: [{ with: "Tree determinants", diff: "een geconserveerde kolom is overal gelijk; een tree determinant alleen binnen elke subfamilie." }],
          exam: "Conserved positions in an MSA show no change during evolution and are important for structure (structural core) or function (active site).",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "treedet",
          name: "Tree determinants",
          full: "",
          problem: "Wat betekent een kolom die per tak van de stamboom anders, maar binnen de tak gelijk is?",
          short: "Een <b>tree determinant</b> is een subtielere, familieafhankelijke conservatie: het residu is <b>geconserveerd binnen elke subfamilie</b>, maar <b>verschilt tussen subfamilies</b>. Subfamilies zijn duidelijke takken van de <b>phylogenetic tree</b> uit de MSA. Zulke posities maken subfamilies verschillend, bv. in welke partner ze binden.",
          vs: "Hier: tree determinant = één kolom, constant per tak. <b>Correlated mutation</b>: twee kolommen die samen veranderen.",
          story: "<p>Uit de MSA kan je een stamboom van de sequenties maken, een <b>phylogenetic tree</b>. Die heeft duidelijke takken: de subfamilies.</p><p>Een <b>tree determinant</b> is een kolom met een subtielere conservatie, die afhangt van de familie. Binnen elke subfamilie staat er altijd hetzelfde residu, maar tussen subfamilies verschilt het: bijvoorbeeld altijd E in subfamilie 1 en altijd Q in subfamilie 2. Zulke posities maken het verschil tussen subfamilies, bijvoorbeeld welke partner ze binden. Daarom wijzen ze vaak naar het contactvlak (bak 2).</p>",
          result: "Kolommen die subfamilies onderscheiden, vaak in het contactvlak.",
          confuse: [{ with: "Conserved positions", diff: "conserved is overal gelijk; een tree determinant is per subfamilie gelijk maar verschilt ertussen." }],
          exam: "A tree determinant is a residue conserved within each subfamily (a branch of the phylogenetic tree) but different between subfamilies.",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "correlated",
          name: "Correlated mutations",
          full: "",
          problem: "Wat betekenen twee kolommen die altijd samen veranderen?",
          short: "<b>Correlated mutations</b> (<b>co-evolution</b>): twee posities, of paren, met een duidelijk patroon van <b>covariatie</b>. Uitleg: <b>compensatory mutations</b>; een mutatie wordt gecompenseerd door een mutatie van een <b>structureel naburig</b> residu, om het eiwit stabiel te houden. Voorbeeld: V→I gecompenseerd door F→L. Ze liggen dus waarschijnlijk naast elkaar in 3D of in een complex.",
          vs: "Hier: twee kolommen die samen veranderen. <b>Conserved position</b>: één kolom die nooit verandert.",
          story: "<p>De derde soort informatie gaat over paren. Twee residuen zitten naast elkaar in het gevouwen eiwit, bijvoorbeeld een valine (V) en een fenylalanine (F). In één afstammingslijn wordt de valine een isoleucine (I); later wordt de fenylalanine een leucine (L). <em>(Achtergrond, niet te kennen.)</em> Isoleucine is iets groter dan valine en past minder goed naast de grote F; leucine is kleiner dan fenylalanine, zodat het paar weer past.</p><p>In de MSA zie je dan in sommige sequenties V…F en in andere I…L: de twee kolommen veranderen samen. Het evolutiemodel noemt dat <b>compensatory mutations</b>: een mutatie wordt gecompenseerd door een mutatie van een structureel naburig residu, om binnen de grenzen van stabiliteit te blijven. <b>Correlated mutations</b> worden gebruikt om structuren en complexen te voorspellen. Onthoud de drie voor vraag 10: conserved positions, tree determinants, correlated mutations.</p>",
          result: "Paren van posities die waarschijnlijk naburen zijn in 3D.",
          confuse: [{ with: "Tree determinants", diff: "een tree determinant is één kolom; gecorreleerde mutaties zijn twee kolommen die samen veranderen." }],
          exam: "Correlated mutations are pairs of positions that covary, explained as compensatory mutations of structurally neighbouring residues (e.g. V→I compensated by F→L).",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        }
      ]
    },
    // ───────────────────────────── 2 INTERFACES ─────────────────────────────
    {
      id: "h2", n: 2, color: "#b03a2e",
      q: "Where do two proteins touch? Structure-based, sequence-based and hybrid prediction",
      qNl: "Waar raken twee eiwitten elkaar? Voorspellen op structuur, op sequentie of hybride",
      nl: "Je zoekt welk stuk van het oppervlak de partner raakt. De cursus beschrijft drie aanpakken.",
      items: [
        {
          id: "structint",
          name: "Structure-based interface prediction",
          full: "",
          problem: "Waarom is het zo moeilijk om het contactvlak uit de structuren alleen te voorspellen?",
          short: "Ken je de 3D-structuren van beide partners, dan probeer je ze op de computer in elkaar te passen: <b>docking</b>. Veel werk, vooral voor geneesmiddelen, maar voor eiwit-eiwitinteracties zijn de resultaten <b>verre van optimaal</b>. Het basisprobleem: <b>interaction surfaces</b> hebben weinig eigenschappen die ze onderscheiden van de rest van het oppervlak. <b>CAPRI</b> test docking blind.",
          vs: "Hier: structure-based = docking van twee structuren, moeilijk. <b>Sequence-based</b>: tree determinants en gecorreleerde mutaties.",
          story: "<p>De eerste aanpak: als je de 3D-structuren van beide partners kent, kan je ze op de computer in elkaar proberen te passen. Dat is het <b>docking</b>-probleem (bak 4). Er is veel moeite in gestoken, vooral om nieuwe geneesmiddelen te ontwerpen, maar voor eiwit-eiwitinteracties zijn de resultaten verre van optimaal.</p><p>Het basisprobleem: contactvlakken hebben weinig eigenschappen die ze onderscheiden van de rest van het eiwitoppervlak. Statistisch zijn ze moeilijk van andere oppervlakken te onderscheiden. Het gemeenschapsexperiment <b>CAPRI</b>, dat docking-methodes blind vergelijkt, staat in hoofdstuk 9.</p>",
          result: "Mogelijke complexen, maar met beperkte betrouwbaarheid.",
          confuse: [{ with: "Hybrid methods", diff: "zuiver structuurgebaseerd werkt slecht; hybride methodes filteren de docking-resultaten met sequentie-info." }],
          exam: "Structure-based prediction of protein-protein interfaces is far from optimal because interaction surfaces have few properties that distinguish them from the rest of the surface.",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "seqint",
          name: "Sequence-based: Ran–Rcc1 and DnaK",
          full: "",
          problem: "Hoe wijzen de uitlijningen het contactvlak aan, zonder structuur?",
          short: "<b>Tree determinants</b> wijzen naar het contactvlak: ze tussen twee subfamilies uitwisselen <b>keert de specificiteit om</b> (ras-familie van <b>small GTPases</b>). In het complex <b>Ran–Rcc1</b> liggen veel tree determinants in het contactvlak, voorspeld vóór de structuur gekend was. <b>Correlated mutations</b> tussen twee eiwitten: voorspelkracht relatief zwak, maar voldoende; zo werd de domeininteractie in <b>DnaK</b> voorspeld.",
          vs: "Hier: Ran–Rcc1 = tree determinants in het contactvlak. <b>DnaK</b>: domeininteractie uit gecorreleerde mutaties.",
          story: "<p>De tweede aanpak gebruikt alleen sequenties. Tree determinants wijzen naar het contactvlak: wie tree-determinant-residuen tussen twee subfamilies uitwisselt, keert de specificiteit van de interactie om; de subfamilie bindt dan de andere partner. Dat werd getoond in twee studies op eiwitten van de ras-familie van kleine GTPasen (enzymen die de energiemolecule GTP met water knippen). In het complex tussen <b>Ran</b> en zijn partner <b>Rcc1</b> liggen veel tree determinants uit de MSA's in het contactvlak; ze werden voorspeld voor de structuur van het complex gekend was.</p><p>Ook <b>correlated mutations</b> tussen twee eiwitten helpen: verandert een positie in eiwit A samen met een positie in eiwit B, dan raken ze elkaar misschien. Hun voorspelkracht is relatief zwak, maar kan volstaan om de residuen van het contactvlak te vinden. Zo werd in het chaperone-eiwit <b>DnaK</b> de interactie tussen domeinen voorspeld zonder structuurinformatie (Pazos et al., 1997).</p>",
          result: "Het contactvlak aangewezen uit sequenties alleen.",
          uses: ["string"],
          confuse: [{ with: "Co-evolution methods compared", diff: "deze kaart geeft de voorbeelden; die kaart de vergelijking van methodes uit 2017." }],
          exam: "Many tree-determinant residues of the Ran–Rcc1 complex lie in its interaction surface and were predicted from sequence before the structure was known; correlated mutations predicted the DnaK domain interaction.",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "coevomethods",
          name: "Co-evolution methods compared",
          full: "",
          problem: "Welke co-evolutiemethodes werken het best, en waar falen ze?",
          short: "De Oliveira et al. (2017) vergeleken <b>8 co-evolutiemethodes</b> op <b>3500</b> eiwitten. Hoogste gemiddelde precisie: <b>MetaPSICOV2</b>, <b>CCMPred</b> en <b>GREMLIN</b>. Alle methodes doen het slechter voor eiwitten van de SCOP-klassen <b>all-α</b> en <b>membrane</b>. Paren over twee ketens met hoge GREMLIN-score maken bijna altijd contact in experimentele complexen.",
          vs: "Hier: best = MetaPSICOV2, CCMPred, GREMLIN. <b>Zwak</b>: all-α- en membraaneiwitten.",
          story: "<p>Welke methode om co-evolutie te vinden werkt het best? De Oliveira en collega's vergeleken in 2017 acht methodes op een set van 3500 eiwitten. <b>MetaPSICOV2</b>, <b>CCMPred</b> en <b>GREMLIN</b> hadden de hoogste gemiddelde precisie.</p><p>Alle methodes doen het in het algemeen slechter voor eiwitten van de SCOP-klassen all-α en membrane (de structurele indeling uit hoofdstuk 5). En een bemoedigend resultaat: residuparen over twee ketens met een hoge GREMLIN-score maken bijna altijd echt contact over het contactvlak in experimenteel bepaalde complexen.</p>",
          result: "Een rangorde van methodes en hun zwakke plekken.",
          confuse: [{ with: "Sequence-based: Ran–Rcc1 and DnaK", diff: "die kaart geeft voorbeelden; deze de vergelijking van methodes." }],
          exam: "Of 8 co-evolution methods tested on 3500 proteins, MetaPSICOV2, CCMPred and GREMLIN had the highest average precision; all are worse for all-α and membrane proteins.",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        },
        {
          id: "hybrid",
          name: "Hybrid methods",
          full: "",
          problem: "Hoe combineer je structuur en sequentie om het contactvlak te vinden?",
          short: "<b>Hybrid methods</b> gebruiken structuur én sequentie. (1) Docking (of de twee structuren verschuiven en draaien) geeft veel mogelijke complexen; <b>correlated mutations</b> <b>filteren</b> die tot het meest waarschijnlijke. (2) <b>Artificial neural networks</b>, getraind op eiwitten met gekende contactvlakken, voorspellen of een oppervlak meedoet; nauwkeurigheid <b>&gt;70%</b> (Fariselli et al., 2002).",
          vs: "Hier: hybride = docking gefilterd met sequentie-info. <b>Structure-based alleen</b>: docking zonder filter, verre van optimaal.",
          story: "<p>De derde aanpak combineert structuur- en sequentie-informatie. De eerste manier: ken je de structuren van de afzonderlijke eiwitten, dan levert een docking-programma (of gewoon de twee moleculen verschuiven en draaien en alle mogelijke contacten oplijsten) een grote set mogelijke complexen. De gecorreleerde mutaties filteren die set om het echte, meest waarschijnlijke complex te vinden.</p><p>De tweede manier: een <b>neural network</b>, een computermodel dat patronen leert uit voorbeelden. Je traint het eerst met eiwitten waarvan het contactvlak gekend is. Daarna geef je het de oppervlakken en sequentieprofielen van eiwitten met gekende structuur maar onbekend contactvlak, en het voorspelt of een oppervlak meedoet aan de interactie. Nauwkeurigheid: meer dan 70% (Fariselli en collega's, 2002).</p>",
          result: "Betere voorspellingen door beide soorten informatie te combineren.",
          confuse: [{ with: "Structure-based interface prediction", diff: "hybride methodes voegen sequentie-info toe aan de docking-resultaten." }],
          exam: "Hybrid methods filter docking results with correlated mutations, or use neural networks trained on known interfaces, which reach more than 70% accuracy.",
          page: "../chapter_8/8.01_evolution_and_interacting_regions.html"
        }
      ]
    },
    // ───────────────────────────── 3 PARTNERS ─────────────────────────────
    {
      id: "h3", n: 3, color: "#6c3483",
      q: "Who is the partner? Yeast two-hybrid in the lab, genomes and sequences on the computer",
      qNl: "Wie is de partner? Yeast two-hybrid in het lab, genomen en sequenties op de computer",
      nl: "Sinds eind jaren 1980 vindt het lab partners met yeast two-hybrid. Parallel ontstonden computermethodes op genomen en sequenties.",
      items: [
        {
          id: "y2h",
          name: "Yeast two-hybrid and mass spectrometry",
          full: "",
          problem: "Hoe test je in het lab of twee eiwitten aan elkaar binden?",
          short: "<b>Yeast two-hybrid</b> vindt <b>binary interactions</b>. Een transcriptiefactor heeft een <b>DNA-binding domain</b> en een <b>activation domain</b>. Eiwit X (<b>bait</b>) hangt aan het eerste, Y (<b>prey</b>) aan het tweede. Binden X en Y, dan ontstaat weer een werkende transcriptiefactor: de <b>reporter gene</b> gaat aan. <b>Mass spectrometry</b> bepaalt het hele <b>interactome</b>.",
          vs: "Hier: bait = aan het DNA-binding domain. <b>Prey</b>: aan het activation domain.",
          story: "<p>Een <b>transcription factor</b> is een eiwit dat een gen aanzet. In Y2H bestaat hij uit twee delen die normaal samen zitten: een <b>DNA-binding domain</b>, dat op het DNA vlak voor het gen kleeft, en een <b>activation domain</b>, dat het gen echt aanzet. Alleen als beide dicht bij elkaar zitten, gaat het gen aan. Wil je testen of eiwit X en eiwit Y binden, dan koppel je X (het aas, <b>bait</b>) aan het DNA-bindende domein en Y (de prooi, <b>prey</b>) aan het activerende domein, en je zet beide in een gistcel.</p><p>Binden X en Y, dan wordt de prooi naast het aas gehouden, en samen vormen de twee helften weer een werkende transcriptiefactor. Het <b>reporter gene</b> (een gen waarvan je de activiteit makkelijk ziet) gaat aan: het signaal dat de eiwitten binden. Geen binding: het activerende domein drijft weg, geen signaal. Andere proteoomtechnieken, zoals <b>mass spectrometry</b> (eiwitten herkennen door hun stukken heel precies te wegen), bepalen het volledige <b>interactome</b>, bijvoorbeeld na co-immunoprecipitatie (shotgun mass spectrometry).</p>",
          result: "Een labtest per paar, en een methode voor alle interacties tegelijk.",
          confuse: [{ with: "Two questions and the lab methods", diff: "Co-IP en cross-linking zijn binding studies uit 8.1; Y2H is de klassieke methode voor partners in 8.4." }],
          exam: "In yeast two-hybrid the bait is fused to a DNA-binding domain and the prey to an activation domain; their interaction reconstitutes a transcription factor that activates a reporter gene.",
          page: "../chapter_8/8.02_partners_and_docking.html"
        },
        {
          id: "genomeseq",
          name: "Partners from genomes and sequences",
          full: "",
          problem: "Hoe voorspel je op de computer welke eiwitten partners zijn?",
          short: "Op <b>genomen</b>: <b>conservation of gene neighbouring</b> (genen die in veel soorten naast elkaar blijven), <b>gene fusion</b> (twee genen in de ene soort, één versmolten gen in de andere), <b>phylogenetic profiling</b> (zelfde patroon aanwezig/afwezig over soorten). Op <b>sequenties</b> (MSA's): <b>similar phylogenetic trees</b> en <b>correlated mutations</b> tussen twee MSA's. Resultaten deels in <b>STRING</b>.",
          vs: "Hier: genoom = waar en of genen voorkomen. <b>Sequentie</b>: kijkt in de uitgelijnde sequenties (bomen, gecorreleerde mutaties).",
          story: "<p>Parallel met het lab ontwikkelde men computermethodes, op genomen of op sequenties. Op <b>genomen</b>, de volledige gensets van veel soorten, zijn er drie. <b>Conservation of gene neighbouring</b>: twee genen die in de genomen van veel soorten naast elkaar blijven, werken waarschijnlijk samen. <b>Gene fusion</b>: in sommige organismen worden de twee partners door twee aparte genen gecodeerd, in andere door één versmolten gen. <b>Phylogenetic profiling</b>: zoek genparen met dezelfde verdeling over soorten; schrijf elk gen als een rij van 1 (aanwezig) en 0 (afwezig), en twee genen met dezelfde rij horen waarschijnlijk samen.</p><p>Op <b>sequenties</b> gebruiken twee methodes MSA's. Interagerende eiwitten hebben vaak gelijkaardige stambomen. <em>(Achtergrond, niet te kennen.)</em> Ze evolueerden samen. En als veel posities in eiwit A samen veranderen met posities in eiwit B (gecorreleerde mutaties tussen twee MSA's), wijst dat op interactie. Resultaten van sommige van deze methodes staan in STRING.</p>",
          result: "Kandidaatpartners uit genomen en uitlijningen.",
          uses: ["string"],
          confuse: [{ with: "Correlated mutations", diff: "binnen één eiwit wijzen ze naar naburige residuen; tussen twee MSA's naar partners." }],
          exam: "Genome-based partner prediction uses conservation of gene neighbouring, gene fusion and phylogenetic profiling; sequence-based methods use similar phylogenetic trees and correlated mutations between two MSAs.",
          page: "../chapter_8/8.02_partners_and_docking.html"
        }
      ]
    },
    // ───────────────────────────── 4 DOCKING ─────────────────────────────
    {
      id: "h4", n: 4, color: "#1e8449",
      q: "How do two molecules fit together? Docking: search and score, rigid or flexible, software",
      qNl: "Hoe passen twee moleculen in elkaar? Docking: zoeken plus scoren, rigide of flexibel, programma's en servers",
      nl: "Docking is centraal bij het ontwerpen van geneesmiddelen. De ClusPro-server wordt in de workshop gebruikt.",
      items: [
        {
          id: "dockidea",
          name: "Docking: lock-and-key, ligand, search and score",
          full: "",
          problem: "Wat is docking, en waaruit bestaat het?",
          short: "<b>Lock-and-key</b> (Emil Fischer, <b>1894</b>): het substraat past precies in de bindingsplaats. Een <b>ligand</b> (Latijn ligare, binden) bindt <b>niet-covalent</b> aan een groter <b>target</b> of <b>receptor</b>; samen een <b>complex</b>. Specifieke binding = <b>complementarity</b> in vorm en elektrostatica. Docking heeft twee delen: een <b>search strategy</b> en een <b>scoring function</b>.",
          vs: "Hier: search strategy = veel posities en oriëntaties proberen. <b>Scoring function</b>: elke poging een score geven en rangschikken.",
          story: "<p>Bij het ontwerpen van geneesmiddelen worden computers steeds meer gebruikt. In <b>structure-based drug design</b> gebruik je de vorm van een bindingsplaats om het ligand zo te optimaliseren dat het best past. Het oude beeld is het <b>lock-and-key</b>-idee van Emil Fischer (1894): het substraat moet precies in de bindingsplaats passen, zoals een sleutel in een slot.</p><p>Een <b>ligand</b> (van het Latijnse ligare, binden) is een molecule van om het even welke grootte dat aan een ander molecule bindt via niet-covalente interacties (waterstofbruggen, van-der-Waals-contacten, ionische aantrekking). Het tweede, meestal grotere molecule is het <b>target</b> of de <b>receptor</b>; samen vormen ze een <b>complex</b>. Specifieke binding vraagt <b>complementarity</b>: passen in vorm en in lading. Docking verkent die complementariteit en bestaat uit twee delen: een <b>search strategy</b> die veel posities en oriëntaties van het ligand op de receptor probeert, en een <b>scoring function</b> die elke poging een score geeft en ze rangschikt.</p>",
          result: "Een gerangschikte lijst van mogelijke complexen.",
          confuse: [{ with: "Rigid-body vs flexible docking", diff: "deze kaart geeft de twee onderdelen; die kaart of de moleculen van vorm mogen veranderen." }],
          exam: "A ligand binds non-covalently to a usually bigger target or receptor; docking consists of a search strategy and a scoring function, exploring shape and electrostatic complementarity.",
          page: "../chapter_8/8.02_partners_and_docking.html"
        },
        {
          id: "rigidflex",
          name: "Rigid-body vs flexible docking",
          full: "",
          problem: "Mogen de moleculen tijdens docking van vorm veranderen?",
          short: "<b>Rigid-body docking</b>: ligand en receptor veranderen niet van vorm; <b>snelst</b>, maar beperkte specificiteit en nauwkeurigheid; voor een eerste <b>screening</b>, bv. van een databank kleine moleculen. <b>Flexible docking</b>: meerdere <b>conformations</b> van ligand, receptor of beide; meer rekenwerk. Vier soorten zoekalgoritmes: <b>shape matching</b>, <b>systematic search</b>, <b>conformational ensemble</b>, <b>fragment-based</b>.",
          vs: "Hier: rigide = snel, voor screening. <b>Flexibel</b>: meerdere vormen toegelaten, duurder.",
          story: "<p>Bij <b>rigid-body docking</b> kunnen ligand noch receptor van vorm veranderen. Dat is het snelst, maar de specificiteit en nauwkeurigheid zijn beperkt. Het wordt gebruikt voor een eerste screening, bijvoorbeeld van een databank van kleine moleculen.</p><p>Bij <b>flexible docking</b> zijn meerdere vormen (conformaties) van het ligand, de receptor of beide toegelaten, tegen een hogere rekenkost. De cursus noemt vier soorten zoekalgoritmes: shape matching, systematische zoekalgoritmes, conformational ensemble-methodes en fragment-based methodes.</p>",
          result: "Een keuze tussen snelheid en nauwkeurigheid.",
          confuse: [{ with: "Docking: lock-and-key, ligand, search and score", diff: "die kaart geeft de onderdelen; deze of vorm mag veranderen." }],
          exam: "Rigid-body docking keeps both molecules fixed and is fastest, used for initial screening; flexible docking allows several conformations at greater computational cost.",
          page: "../chapter_8/8.02_partners_and_docking.html"
        },
        {
          id: "dockprog",
          name: "Docking programs and servers",
          full: "",
          problem: "Welke docking-programma's en -servers moet je kennen?",
          short: "Eiwit-ligandprogramma's op aantal citaties: <b>AutoDock</b>, <b>GOLD</b>, <b>DOCK</b>, <b>FlexX</b>. AutoDock = <b>AutoGrid</b> (berekent vooraf grids van het target) + AutoDock (dockt op die grids); AutoDock 4 is <b>open-source</b>; <b>AutoDock Vina</b> berekent het grid intern. GOLD en FlexX zijn <b>commercieel</b>. Servers: <b>ClusPro</b> (hoog in CAPRI, workshop), <b>PyDockWeb</b>, <b>ZDOCK</b>.",
          vs: "Hier: programma's (AutoDock, GOLD, DOCK, FlexX) installeer je. <b>Servers</b> (ClusPro, PyDockWeb, ZDOCK): op het web.",
          story: "<p>De meest geciteerde programma's voor eiwit-ligand-docking (Sousa et al., 2013) zijn AutoDock, GOLD, DOCK en FlexX. <b>AutoDock</b> bestaat uit twee programma's: <b>AutoGrid</b> berekent vooraf grids, een 3D-raster van waarden dat het target beschrijft, en AutoDock dockt het ligand op die grids. AutoDock 4 is open-source. De nieuwste versie, <b>AutoDock Vina</b>, vraagt geen keuze van atoomtypes en geen vooraf berekend grid: ze berekent het intern. GOLD en FlexX zijn commerciële pakketten.</p><p>Docking-servers werken via een website: je uploadt de structuren van de eiwitten als aparte .pdb-bestanden, en de server voorspelt mogelijke interacties als een aantal kandidaatcomplexen. <b>ClusPro</b> wordt veel gebruikt en scoorde hoog in eerdere CAPRI-rondes; het wordt in de workshop gebruikt. Andere servers zijn PyDockWeb en ZDOCK. Ook AlphaFold 3 kan interacties nauwkeurig voorspellen (hoofdstuk 9).</p>",
          result: "Namen van programma's en servers, met wat ze kosten en doen.",
          confuse: [{ with: "Rigid-body vs flexible docking", diff: "die kaart gaat over de methode; deze over de software." }],
          exam: "AutoGrid pre-calculates grids and AutoDock docks onto them (AutoDock 4 is open-source, Vina computes the grid internally); GOLD and FlexX are commercial; ClusPro, PyDockWeb and ZDOCK are docking servers.",
          page: "../chapter_8/8.02_partners_and_docking.html"
        }
      ]
    },
    // ───────────────────────────── 5 NETWORKS ─────────────────────────────
    {
      id: "h5", n: 5, color: "#a04000",
      q: "The whole network: interaction types, graphs, hubs, bottlenecks, modules and file formats",
      qNl: "Het hele netwerk: soorten interacties, grafen, hubs, bottlenecks, modules en bestandsformaten",
      nl: "Je zoomt uit van één paar naar alle interacties van de cel. De plaats van een eiwit in het netwerk zegt hoe belangrijk het is.",
      items: [
        {
          id: "ppidef",
          name: "PPI and guilty by association",
          full: "Protein-protein interaction",
          problem: "Wat is een eiwit-eiwitinteractie, en waarom bestudeer je ze?",
          short: "Een <b>PPI</b> is een <b>fysieke associatie</b> tussen twee of meer eiwitten die bijdraagt aan een biologische functie. Alle interacties samen vormen een <b>protein interaction network</b>. Een mutatie kan interacties verzwakken of opheffen, wat vaak <b>ziekte</b> veroorzaakt. <b>Guilty by association</b>: de functie van een onbekend eiwit leid je af uit die van zijn partners.",
          vs: "Hier: guilty by association = functie afleiden uit de partners. <b>Gelijkaardige sequentie</b> (hoofdstuk 7): functie afleiden uit verwanten.",
          story: "<p>De meeste eiwitten werken niet alleen; ze vormen complexen en pathways die samen het gedrag van een cel bepalen. Een <b>protein-protein interaction</b> is een fysieke associatie tussen twee of meer eiwitten die bijdraagt aan een biologische functie. Alle interacties van een cel samen vormen een netwerk, een kijk op het hele systeem tegelijk.</p><p>Waarom bestuderen? Veel processen hebben complexen van meerdere eiwitten nodig. Een mutatie kan niet alleen het eiwit zelf veranderen, maar ook zijn interacties: zwakkere binding of zelfs verlies. Dat is vaak gekoppeld aan ziekte en kan het mechanisme erachter tonen. En netwerken tonen meer dan losse genen. Het principe <b>guilty by association</b>: interagerende eiwitten hebben vaak verwante functies, dus de functie van een onbekend eiwit kan je soms afleiden uit die van zijn partners („zeg me met wie je omgaat…”).</p>",
          result: "Een definitie en een reden om partners te kennen.",
          confuse: [{ with: "Interaction types", diff: "deze kaart definieert een PPI; die kaart deelt ze in op stabiliteit en afhankelijkheid." }],
          exam: "A protein-protein interaction is a physical association between two or more proteins contributing to a biological function; guilty by association infers a protein's function from its partners.",
          page: "../chapter_8/8.03_ppi_networks.html"
        },
        {
          id: "ppitypes",
          name: "Interaction types",
          full: "",
          problem: "Hoe deel je interacties in volgens stabiliteit en afhankelijkheid?",
          short: "(Nooren en Thornton, 2003.) <b>Obligate</b>: apart onstabiel of niet-functioneel, meestal permanent (<b>cathepsin D</b>). <b>Non-obligate</b>: kunnen apart bestaan; drie subtypes: <b>permanent</b> (antigeen–antilichaam), <b>intermediate</b> (nodig maar omkeerbaar, vaak membraancomplexen), <b>transient</b>: zwak (gevoelig voor de omgeving, bv. pH) of sterk (vraagt een <b>trigger</b>, bv. GTP).",
          vs: "Hier: obligate = kan niet apart bestaan. <b>Non-obligate permanent</b>: kan apart, maar blijft eenmaal gebonden lang samen.",
          story: "<p>Eiwitten vormen dimeren, oligomeren of grotere complexen. Losse subeenheden (<b>protomers</b>) doen soms weinig; het complex werkt. Voorbeelden: ribosomen, proteasomen, transcriptiefactorcomplexen en signaalcomplexen bij apoptose. De cursus deelt interacties in volgens stabiliteit en afhankelijkheid (Nooren en Thornton, 2003).</p><p>Bij een <b>obligate</b> interactie zijn de losse eiwitten onstabiel of niet-functioneel; ze bestaan normaal alleen als complex, meestal permanent. Voorbeeld: menselijk cathepsine D. Bij een <b>non-obligate</b> interactie kunnen de eiwitten apart bestaan en binden ze alleen als het nodig is. Drie soorten: <b>permanent</b> (lang stabiel, zoals antigeen–antilichaam), <b>intermediate</b> (nodig voor de functie maar omkeerbaar, vaak in membraancomplexen) en <b>transient</b> (tijdelijk, voor signalen of regeling): zwak transiënt, gevoelig voor de omgeving zoals pH, of sterk transiënt, met een moleculaire trigger zoals GTP. Valkuil: „permanent” komt twee keer voor. De sleutelvraag voor obligate: kunnen ze alleen stabiel en functioneel zijn? Nee → obligate.</p>",
          result: "Een indeling van interacties met een voorbeeld per type.",
          confuse: [{ with: "PPI and guilty by association", diff: "die kaart definieert; deze deelt in." }],
          exam: "Obligate interactions (e.g. cathepsin D) involve proteins unstable alone; non-obligate ones are permanent (antigen–antibody), intermediate (membrane complexes) or transient, weak (pH) or strong (trigger such as GTP).",
          page: "../chapter_8/8.03_ppi_networks.html"
        },
        {
          id: "hubs",
          name: "Graphs: hubs, bottlenecks and modules",
          full: "",
          problem: "Welke posities in een interactienetwerk zijn belangrijk?",
          short: "Graaf: <b>node</b> = eiwit, <b>edge</b> = interactie; fysiek <b>undirected</b>, signalering <b>directed</b>, <b>weighted</b> = betrouwbaarheid of sterkte. <b>Hub</b>: ongewoon veel partners, meer geconserveerd, vaker essentieel (<b>centrality-lethality</b>). <b>Bottleneck</b>: op veel kortste paden, hoge <b>betweenness centrality</b>, ook met weinig partners. <b>Module</b>: dicht verbonden groep; <b>disease module</b>.",
          vs: "Hier: hub = veel directe partners. <b>Bottleneck</b>: ligt op veel kortste paden, ook met weinig partners.",
          story: "<p>Je tekent een netwerk als een graaf. Een <b>node</b> is een eiwit, een <b>edge</b> een interactie. Fysieke interacties zijn meestal gewone lijnen (<b>undirected</b>: A bindt B is B bindt A); signaal- en regelinteracties zijn vaak pijlen (<b>directed</b>). Een <b>weighted</b> edge draagt een getal voor betrouwbaarheid of sterkte. Inzicht komt uit de topologie, het patroon van verbindingen.</p><p>Een <b>hub</b> interageert met ongewoon veel eiwitten. Hubs spelen vaak een centrale rol, zijn meer geconserveerd, en zijn vaker essentieel: het <b>centrality-lethality principle</b>; een mutatie in een hub kan veel interacties tegelijk breken. Een <b>bottleneck</b> wordt bepaald door zijn positie: hij ligt op veel kortste paden tussen regio's, met een hoge <b>betweenness centrality</b>, en werkt als brug, ook zonder veel partners. Een <b>module</b> is een groep eiwitten die onderling dichter verbonden is dan met de rest, vaak een complex of pathway; gekoppeld aan een ziekte heet ze een <b>disease module</b>.</p>",
          result: "Een manier om de belangrijke eiwitten in een netwerk aan te wijzen.",
          confuse: [{ with: "Network file formats", diff: "deze kaart gaat over de vorm van het netwerk; die over hoe je het opslaat." }],
          exam: "A hub has an unusually large number of partners (centrality-lethality principle); a bottleneck lies on many shortest paths with high betweenness centrality; a module is a densely connected group.",
          page: "../chapter_8/8.03_ppi_networks.html"
        },
        {
          id: "netformats",
          name: "Network file formats",
          full: "",
          problem: "In welk formaat bewaar en deel je interactiedata?",
          short: "<b>CSV, XLS, TAB</b>: eenvoudige tabellen. <b>SIF</b> (Simple Interaction Format): minimaal, alleen welke node met welke verbonden is. <b>PSI-MI XML</b> en <b>MITAB</b>: gestandaardiseerd, met gedetailleerde <b>metadata</b> per interactie (bv. hoe ze gemeten werd). <b>XGMML</b>: voorkeur in <b>Cytoscape</b>; bewaart nodes, edges, annotaties en de lay-out.",
          vs: "Hier: SIF = minimaal. <b>PSI-MI XML en MITAB</b>: gedetailleerde metadata per interactie.",
          story: "<p>Interactiedata wordt in verschillende formaten bewaard. Eenvoudige tabellen zoals CSV, XLS en TAB zijn gewoon voor opslag. <b>SIF</b>, het Simple Interaction Format, is een minimale voorstelling: alleen welke node met welke verbonden is.</p><p><b>PSI-MI XML</b> en <b>MITAB</b> zijn gestandaardiseerde formaten die gedetailleerde metadata bewaren, informatie over elke interactie zoals hoe ze gedetecteerd werd. <b>XGMML</b> heeft de voorkeur om netwerken te tekenen en te analyseren in <b>Cytoscape</b>, omdat het de nodes en edges bewaart samen met biologische annotaties en de lay-out van het netwerk.</p>",
          result: "Het juiste formaat voor opslag, uitwisseling of tekenen.",
          uses: ["imex"],
          confuse: [{ with: "PDBx/mmCIF (chapter 5)", diff: "dat is een formaat voor 3D-structuren; deze formaten bewaren netwerken." }],
          exam: "SIF is a minimal interaction format, PSI-MI XML and MITAB store detailed interaction metadata, and XGMML is preferred in Cytoscape because it keeps annotations and layout.",
          page: "../chapter_8/8.03_ppi_networks.html"
        }
      ]
    }
  ]
};
