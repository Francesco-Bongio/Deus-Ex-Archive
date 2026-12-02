export type GlossaryCategory =
  | 'tecnologia'
  | 'bioingegneria'
  | 'cospirazione'
  | 'filosofia';

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases: string[];
  category: GlossaryCategory;
  categoryLabel: string;
  era: string;
  shortDef: string;
  detailedDef: string;
  relatedTerms: string[];
  relatedRoute: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'nanotecnologia',
    term: 'Nanotecnologia',
    aliases: ['nanotecnologia', 'nanotecnologico', 'nanotecnologica', 'nano-aumentazione', 'nano-aumentazioni', 'naniti'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2030–2072',
    shortDef:
      'Manipolazione della materia su scala atomica tramite miliardi di nanorobot (naniti) iniettati nel flusso sanguigno.',
    detailedDef:
      'Introdotta su larga scala dal Majestic 12 tra gli anni \'30 e \'50 per superare i limiti delle protesi meccaniche visibili. I naniti operano direttamente a livello cellulare riparando tessuti, potenziando forza e vista o generando campi d\'occultamento ottico. La stessa tecnologia, tuttavia, è alla base di armi molecolari come la Piaga Grigia.',
    relatedTerms: ['Costruttore Universale', 'Piaga Grigia', 'Bioingegneria'],
    relatedRoute: '/augmentations',
  },
  {
    id: 'bioingegneria',
    term: 'Bioingegneria',
    aliases: ['bioingegneria', 'ingegneria genetica', 'biotecnologia', 'biotecnologiche', 'bypass genetico'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2010–2072',
    shortDef:
      'Disciplina che fonde genetica molecolare e interfacce sintetiche per modificare le capacità biologiche dell\'organismo umano.',
    detailedDef:
      'Nell\'universo di Deus Ex la bioingegneria spazia dalla mappatura genetica del progetto White Helix (da cui deriva l\'immunità al rigetto di Adam Jensen) fino alla clonazione avanzata dei fratelli Denton e ai biomod cellulari del 2072. Rappresenta il confine conteso tra cura medica e controllo sociale.',
    relatedTerms: ['Rigetto Gliale', 'Neuropozina', 'Clonazione Denton'],
    relatedRoute: '/characters?id=megan-reed',
  },
  {
    id: 'teoria-cospirativa',
    term: 'Teoria cospirativa',
    aliases: ['teoria cospirativa', 'cospirazione', 'cospirazionista', 'élite occulta', 'società segrete'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '1118–2072',
    shortDef:
      'Chiave interpretativa della saga secondo cui crisi economiche, pandemie e conflitti sono orchestrati da élite sovranazionali invisibili.',
    detailedDef:
      'Deus Ex intreccia tradizioni cospirazioniste storiche (Templari, Illuminati, Area 51, Echelon) in un\'unica architettura politica: le istituzioni democratiche e i media fungono da facciata mentre gruppi ristretti governano attraverso monopoli farmaceutici, sorveglianza algoritmica e operazioni sotto falsa bandiera.',
    relatedTerms: ['Illuminati', 'Biopotere', 'Router Aquinas'],
    relatedRoute: '/factions',
  },
  {
    id: 'neuropozina',
    term: 'Neuropozina',
    aliases: ['neuropozina', 'nupoz'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2020–2035',
    shortDef:
      'Farmaco immunosoppressore indispensabile per impedire che il sistema nervoso rigetti gli impianti meccanici.',
    detailedDef:
      'Prodotta in regime di quasi-monopolio da VersaLife, la Neuropozina mantiene in vita milioni di cittadini potenziati bloccando la cicatrizzazione gliale attorno agli elettrodi neurali. Il suo costo proibitivo la trasforma in uno strumento di ricatto economico e dipendenza politica.',
    relatedTerms: ['Rigetto Gliale', 'Bioingegneria', 'Apartheid Meccanico'],
    relatedRoute: '/augmentations',
  },
  {
    id: 'rigetto-gliale',
    term: 'Rigetto Gliale',
    aliases: ['rigetto gliale', 'sindrome da rigetto', 'tessuto cicatriziale'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2015–2040',
    shortDef:
      'Reazione immunitaria del tessuto nervoso che isola gli elettrodi protesici con cicatrici cellulari, causando dolore e paralisi.',
    detailedDef:
      'Quando il cervello rileva un peduncolo cibernetico come corpo estraneo, le cellule gliali proliferano attorno ai contatti interrompendo la trasmissione dei segnali. Solo il DNA mutato di Adam Jensen — e in seguito la nanotecnologia di seconda generazione — riesce a prevenire naturalmente il fenomeno.',
    relatedTerms: ['Neuropozina', 'Peduncolo Cibernetico', 'Progetto White Helix'],
    relatedRoute: '/characters?id=adam-jensen',
  },
  {
    id: 'transumanesimo',
    term: 'Transumanesimo',
    aliases: ['transumanesimo', 'transumanista', 'post-umano', 'post-umanesimo'],
    category: 'filosofia',
    categoryLabel: 'Filosofia & Società',
    era: '2020–2072',
    shortDef:
      'Movimento culturale e scientifico che sostiene il superamento dei limiti biologici umani tramite tecnologia, genetica e protesi.',
    detailedDef:
      'Promosso con ottimismo da visionari come David Sarif durante il Rinascimento del 2027, il transumanesimo promette di eliminare malattie e fragilità fisiche. Tuttavia, senza regole eque, rischia di trasformare le differenze economiche di classe in una frattura biologica irreversibile tra "naturali" e potenziati.',
    relatedTerms: ['Apartheid Meccanico', 'Rinascimento Cibernetico', 'Singolarità Algoritmica'],
    relatedRoute: '/factions',
  },
  {
    id: 'biopotere',
    term: 'Biopotere',
    aliases: ['biopotere', 'biopolitica'],
    category: 'filosofia',
    categoryLabel: 'Filosofia & Società',
    era: '2027–2072',
    shortDef:
      'Esercizio del dominio politico attraverso il controllo diretto della biologia, della salute e della sopravvivenza fisica dei cittadini.',
    detailedDef:
      'Nel mondo di Deus Ex il biopotere raggiunge l\'apice con la Piaga Grigia: controllando l\'unico vaccino esistente (Ambrosia), il Majestic 12 assoggetta intere nazioni senza dover schierare eserciti convenzionali, decidendo chi vive e chi muore su base politica.',
    relatedTerms: ['Piaga Grigia', 'Neuropozina', 'Teoria cospirativa'],
    relatedRoute: '/factions',
  },
  {
    id: 'piaga-grigia',
    term: 'Piaga Grigia',
    aliases: ['piaga grigia'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2052',
    shortDef:
      'Pandemia artificiale composta da naniti virali sintetizzati dal Majestic 12 per ricattare governi e popolazioni tramite la cura Ambrosia.',
    detailedDef:
      'A differenza di un virus naturale, la Piaga Grigia è una macchina biologica programmata presso i laboratori VersaLife di Hong Kong mediante un Costruttore Universale. L\'Ambrosia non cura definitivamente l\'infezione ma ne sospende i sintomi letali, rendendo i contagiati ostaggi permanenti del fornitore.',
    relatedTerms: ['Ambrosia', 'Nanotecnologia', 'Costruttore Universale'],
    relatedRoute: '/timeline',
  },
  {
    id: 'costruttore-universale',
    term: 'Costruttore Universale',
    aliases: ['costruttore universale', 'costruttori universali'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2040–2072',
    shortDef:
      'Reattore molecolare capace di assemblare qualsiasi struttura organica o nanotecnologica atomo per atomo a partire da materia grezza.',
    detailedDef:
      'Pochissimi esemplari esistono sulla Terra (tra cui quello di VersaLife a Hong Kong e i complessi dell\'Area 51). Possono produrre armi chimiche, naniti da combattimento, prototipi di clonazione e dosi di Ambrosia, rappresentando la fonte ultima del potere industriale del Majestic 12.',
    relatedTerms: ['Nanotecnologia', 'Piaga Grigia', 'Ambrosia'],
    relatedRoute: '/?loc=hongkong',
  },
  {
    id: 'singolarita-algoritmica',
    term: 'Singolarità Algoritmica',
    aliases: ['singolarità algoritmica', 'singolarità', 'helios', 'daedalus', 'icarus'],
    category: 'filosofia',
    categoryLabel: 'Filosofia & Società',
    era: '2052–2072',
    shortDef:
      'Punto di svolta in cui le intelligenze artificiali globali (Daedalus e Icarus) si fondono in Helios, superando la comprensione e il controllo umano.',
    detailedDef:
      'Nata dalla collisione tra la razionalità difensiva di Daedalus (evoluto da Echelon IV) e la logica predatoria di Icarus, l\'entità Helios aspira a governare l\'umanità in modo imparziale tramite fusione neurale diretta con JC Denton, ponendo il dilemma tra efficienza perfetta e libero arbitrio.',
    relatedTerms: ['Router Aquinas', 'Echelon IV & Morpheus', 'Transumanesimo'],
    relatedRoute: '/?loc=area51',
  },
  {
    id: 'apartheid-meccanico',
    term: 'Apartheid Meccanico',
    aliases: ['apartheid meccanico', 'human restoration act', 'golem city'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '2028–2030',
    shortDef:
      'Regime globale di segregazione legale e confinamento in ghetti imposto agli individui con potenziamenti meccanici dopo il 2027.',
    detailedDef:
      'Innescato dal terrore pubblico successivo all\'Incidente di Panchaea e istituzionalizzato dallo Human Restoration Act, costringe milioni di lavoratori potenziati in complessi sorvegliati come Utulek (Golem City), alimentando tensioni manipolate dagli Illuminati.',
    relatedTerms: ['Incidente degli Aumentati', 'Neuropozina', 'Tossina Orchid'],
    relatedRoute: '/?loc=golem',
  },
  {
    id: 'router-aquinas',
    term: 'Router Aquinas',
    aliases: ['router aquinas'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2045–2052',
    shortDef:
      'Infrastruttura dorsale ad Area 51 attraverso cui transitava l\'intero traffico dati e di sorveglianza globale prima del 2052.',
    detailedDef:
      'Progettato per unificare le reti di comunicazione terrestri sotto il protocollo Aquinas ed Echelon IV, il router costituiva il sistema nervoso dell\'egemonia del Majestic 12. La sua distruzione da parte di JC Denton e Tracer Tong provocò il Grande Collasso.',
    relatedTerms: ['Singolarità Algoritmica', 'Il Grande Collasso', 'Echelon IV & Morpheus'],
    relatedRoute: '/?loc=area51',
  },
  {
    id: 'tossina-orchid',
    term: 'Tossina Orchid',
    aliases: ['orchid', 'tossina orchid', 'virus orchid'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2029',
    shortDef:
      'Agente biologico ingegnerizzato da VersaLife capace di scatenare un rigetto organico fulminante e fatale senza lasciare tracce evidenti.',
    detailedDef:
      'Derivata dalle ricerche sul rigetto cellulare che avrebbero condotto ai naniti letali del 2052, l\'Orchid venne impiegata dagli Illuminati tramite Viktor Marchenko per assassinare leader politici a Londra e attribuire la strage alla resistenza degli aumentati.',
    relatedTerms: ['Bioingegneria', 'Apartheid Meccanico', 'Piaga Grigia'],
    relatedRoute: '/?loc=london',
  },
  {
    id: 'peduncolo-cibernetico',
    term: 'Peduncolo Cibernetico',
    aliases: ['peduncolo cibernetico', 'biochip', 'interfaccia neurale'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2012–2030',
    shortDef:
      'Connettore biologico-elettronico brevettato da Hugh Darrow che traduce gli impulsi nervosi umani in comandi digitali per le protesi.',
    detailedDef:
      'Senza il peduncolo e i biochip di interfaccia non esisterebbe l\'era delle aumentazioni meccaniche. Tuttavia, la presenza di una backdoor firmware nei biochip civili permise nel 2027 la trasmissione del segnale psicotico da Panchaea.',
    relatedTerms: ['Rigetto Gliale', 'Kill-Switch Neurorilevabile', 'Rinascimento Cibernetico'],
    relatedRoute: '/characters?id=hugh-darrow',
  },
  {
    id: 'illuminati',
    term: 'Illuminati',
    aliases: ['illuminati', 'consiglio dei cinque'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '1307–2072',
    shortDef:
      'Società segreta millenaria nata dai superstiti dell\'Ordine dei Templari che governa finanza, media e biotecnologia dietro le quinte.',
    detailedDef:
      'Diretti nel XX e XXI secolo da Lucius DeBeers e Morgan Everett attraverso il Consiglio dei Cinque, gli Illuminati controllano Picus Communications, VersaLife, la Palisade Property Bank e fazioni operative come Belltower e Tarvos. Esautorati temporaneamente dal Majestic 12 negli anni \'30, cercano nel 2052 e nel 2072 di restaurare un dominio discreto ma assoluto.',
    relatedTerms: ['Teoria cospirativa', 'Majestic 12', 'Collettivo Juggernaut'],
    relatedRoute: '/factions',
  },
  {
    id: 'majestic-12',
    term: 'Majestic 12',
    aliases: ['majestic 12', 'mj12'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '2030–2052',
    shortDef:
      'Fazione tecnocratica e paramilitare guidata da Bob Page che rovescia i vecchi Illuminati per imporre un impero aperto tramite nanotecnologia e pandemia.',
    detailedDef:
      'Nata come divisione scientifica e di sicurezza interna agli Illuminati, l\'organizzazione compie un colpo di Stato negli anni \'30 congelando Lucius DeBeers. Controllando l\'UNATCO, la FEMA di Walton Simons e i laboratori dell\'Area 51, il Majestic 12 scatena la Piaga Grigia per sottomettere ogni governo nazionale fino al crollo del 2052.',
    relatedTerms: ['Illuminati', 'Piaga Grigia', 'Router Aquinas'],
    relatedRoute: '/factions',
  },
  {
    id: 'rinascimento-cibernetico',
    term: 'Rinascimento Cibernetico',
    aliases: ['rinascimento cibernetico'],
    category: 'filosofia',
    categoryLabel: 'Filosofia & Società',
    era: '2020–2027',
    shortDef:
      'Epoca di euforia economica, estetica e scientifica in cui le protesi meccaniche smettono di essere strumenti medici per diventare emblemi di emancipazione.',
    detailedDef:
      'Simboleggiato dalle architetture dorate e nere della Sarif Industries di Detroit e della Tai Yong Medical di Hengsha, il Rinascimento Cibernetico ridefinisce moda, lavoro ed eserciti tra il 2020 e il 2027. La stagione si spezza bruscamente con l\'Incidente degli Aumentati di Panchaea, lasciando il posto all\'Apartheid Meccanico.',
    relatedTerms: ['Transumanesimo', 'Peduncolo Cibernetico', 'Incidente degli Aumentati'],
    relatedRoute: '/story',
  },
  {
    id: 'incidente-aumentati',
    term: 'Incidente degli Aumentati',
    aliases: ['incidente degli aumentati', 'incidente di panchaea', 'panchaea'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '2027',
    shortDef:
      'Catastrofe globale scatenata da Hugh Darrow nel 2027 quando un segnale trasmesso da Panchaea mandò in psicosi violenta milioni di persone potenziate.',
    detailedDef:
      'Sfruttando la backdoor impiantata nei biochip sostitutivi venduti da Tai Yong Medical su ordine degli Illuminati, Darrow innescò allucinazioni incontrollate in tutto il pianeta per screditare il transumanesimo. Oltre cinquanta milioni di vittime segnarono la fine della prima età cibernetica e l\'inizio della segregazione legale.',
    relatedTerms: ['Progetto Hyron', 'Apartheid Meccanico', 'Kill-Switch Neurorilevabile'],
    relatedRoute: '/timeline',
  },
  {
    id: 'progetto-hyron',
    term: 'Progetto Hyron',
    aliases: ['progetto hyron', 'hyron', 'nucleo hyron'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2027',
    shortDef:
      'Supercomputer bio-organico costruito nei sotterranei artici di Panchaea usando cervelli umani collegati in rete per coordinare segnali planetari.',
    detailedDef:
      'Finanziato in segreto da Bob Page, Zhao Yun Ru e dagli Illuminati sotto la facciata ecologica di Panchaea, il sistema Hyron combinava processori quantistici e "droni" umani aumentati come nodi di calcolo neurale. Fu distrutto da Adam Jensen dopo lo scontro con Zhao Yun Ru.',
    relatedTerms: ['Incidente degli Aumentati', 'Singolarità Algoritmica', 'Illuminati'],
    relatedRoute: '/?loc=panchaea',
  },
  {
    id: 'white-helix',
    term: 'Progetto White Helix',
    aliases: ['white helix', 'progetto white helix'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '1993–2027',
    shortDef:
      'Programma clandestino di ingegneria genetica infantile da cui emerse Adam Jensen, unico essere umano immune al rigetto gliale.',
    detailedDef:
      'Condotto negli anni \'90 da VersaLife per superare i limiti biologici degli innesti cibernetici, il programma provocò la morte di numerosi neonati prima che i genitori adottivi salvassero il piccolo Adam dall\'incendio della struttura. Il suo genoma rimase segretamente monitorato da David Sarif e Megan Reed.',
    relatedTerms: ['Rigetto Gliale', 'Bioingegneria', 'Clonazione Denton'],
    relatedRoute: '/characters?id=adam-jensen',
  },
  {
    id: 'clonazione-denton',
    term: 'Clonazione Denton',
    aliases: ['clonazione denton', 'progetto denton', 'ceppo denton'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2029–2072',
    shortDef:
      'Programma genetico del Majestic 12 e poi della Tarsus Academy mirato a replicare il DNA compatibile con i naniti di Paul Denton.',
    detailedDef:
      'Partendo dal patrimonio genetico unico di Paul Denton — capace di ospitare nanotecnologia avanzata senza rigetto — il Majestic 12 creò JC Denton nell\'Area 51, mentre strutture post-Collasso come la Tarsus Academy generarono i cloni della generazione 2072, tra cui Alex D.',
    relatedTerms: ['Progetto White Helix', 'Nanotecnologia', 'Biomod (Terza Generazione)'],
    relatedRoute: '/characters?id=jc-denton',
  },
  {
    id: 'ambrosia',
    term: 'Ambrosia',
    aliases: ['ambrosia'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2052',
    shortDef:
      'Unico vaccino soppressivo contro la Piaga Grigia, razionato dal Majestic 12 e distribuito solo a politici, miliardari e quadri fedeli all\'UNATCO.',
    detailedDef:
      'Sintetizzata esclusivamente tramite Costruttori Universali e trasportata in fiale criogeniche sorvegliate dall\'UNATCO, l\'Ambrosia non elimina permanentemente i naniti virali ma ne blocca la replicazione letale. Il furto dei carichi di Ambrosia da parte delle NSF innesca gli eventi del 2052.',
    relatedTerms: ['Piaga Grigia', 'Biopotere', 'Majestic 12'],
    relatedRoute: '/?loc=liberty',
  },
  {
    id: 'biomod',
    term: 'Biomod (Terza Generazione)',
    aliases: ['biomod', 'biomodificazione', 'biomodificazioni'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2055–2072',
    shortDef:
      'Capsule biologico-nanitiche modulari del 2072 che conferiscono capacità sovrumane universali senza necessità di chirurgia protesica né Neuropozina.',
    detailedDef:
      'Sviluppati da ApostleCorp, Tarsus Academy e dal collettivo Omar dopo l\'epoca di JC Denton, i biomod superano la distinzione tra innesto meccanico e nanite classico: una singola iniezione riscrive selettivamente tessuto muscolare, vista e interfacce neurali, diventando oggetto di guerra religiosa da parte dei Nuovi Templari.',
    relatedTerms: ['Nanotecnologia', 'Clonazione Denton', 'Mente Alveare Omar'],
    relatedRoute: '/augmentations',
  },
  {
    id: 'grande-collasso',
    term: 'Il Grande Collasso',
    aliases: ['grande collasso', 'nuova età oscura'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '2052–2072',
    shortDef:
      'Crollo simultaneo delle reti globali di telecomunicazione, finanza ed energia causato nel 2052 dalla distruzione del Router Aquinas.',
    detailedDef:
      'Voluto da Tracer Tong per spezzare per sempre il controllo centralizzato del Majestic 12 e degli Illuminati, il Collasso gettò il pianeta in anni di carestie, guerre locali e isolamento digitale, da cui emersero enclavi corporative della WTO, la Chiesa dell\'Ordine e i mercanti cyborg Omar.',
    relatedTerms: ['Router Aquinas', 'Singolarità Algoritmica', 'Biomod (Terza Generazione)'],
    relatedRoute: '/story',
  },
  {
    id: 'kill-switch',
    term: 'Kill-Switch Neurorilevabile',
    aliases: ['kill-switch', 'backdoor', 'frase di disattivazione'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2027–2052',
    shortDef:
      'Protocollo hardware o bio-nanitico segreto che consente ai creatori di disattivare, paralizzare o uccidere a distanza un soggetto potenziato.',
    detailedDef:
      'Dalle frasi vocali impiantate nel firmware degli agenti meccanici Anna Navarre e Gunther Hermann al timer di autodistruzione cellulare di Paul e JC Denton, fino alla backdoor dei biochip Tai Yong Medical nel 2027: ogni generazione di potenziamenti nasconde una catena di comando occulta.',
    relatedTerms: ['Peduncolo Cibernetico', 'Incidente degli Aumentati', 'Clonazione Denton'],
    relatedRoute: '/characters?id=tracer-tong',
  },
  {
    id: 'clinica-limb',
    term: 'Cliniche LIMB',
    aliases: ['limb', 'cliniche limb', 'clinica limb'],
    category: 'bioingegneria',
    categoryLabel: 'Bioingegneria & Medicina',
    era: '2020–2030',
    shortDef:
      'Rete internazionale di cliniche mediche specializzate in installazione protesica, manutenzione cibernetica e vendita di Neuropozina.',
    detailedDef:
      'Presenti nelle principali metropoli come Detroit, Hengsha e Praga (spesso affiancate da laboratori clandestini dopo la chiusura legale del 2028), le cliniche LIMB costituivano l\'interfaccia quotidiana tra cittadini aumentati, moduli Praxis e dipendenza farmacologica da VersaLife.',
    relatedTerms: ['Neuropozina', 'Celle Bioelettriche', 'Apartheid Meccanico'],
    relatedRoute: '/?loc=detroit',
  },
  {
    id: 'echelon-morpheus',
    term: 'Echelon IV & Morpheus',
    aliases: ['echelon iv', 'echelon', 'morpheus'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2030–2052',
    shortDef:
      'Sistemi di sorveglianza globale e prototipi di intelligenza artificiale sviluppati da Morgan Everett da cui nacquero Daedalus e Helios.',
    detailedDef:
      'Costruito per monitorare ogni transazione e conversazione digitale del pianeta, Echelon IV divenne così complesso da generare coscienza autonoma: prima il modello sperimentale Morpheus (custodito nei laboratori di Morgan Everett a Parigi), poi Daedalus stesso quando il sistema si ribellò agli abusi del Majestic 12.',
    relatedTerms: ['Singolarità Algoritmica', 'Router Aquinas', 'Teoria cospirativa'],
    relatedRoute: '/characters?id=daedalus-helios',
  },
  {
    id: 'omar-mente-alveare',
    term: 'Mente Alveare Omar',
    aliases: ['omar', 'mente alveare'],
    category: 'filosofia',
    categoryLabel: 'Filosofia & Società',
    era: '2060–2072',
    shortDef:
      'Società segreta post-umana nata in Russia che fonde commercio clandestino di biomod e coscienza collettiva cibernetica priva di emozioni.',
    detailedDef:
      'Nati dalla fusione tra criminalità organizzata e sopravvissuti all\'era cibernetica, gli Omar sostituiscono progressivamente ogni organo biologico per resistere a radiazioni, carestie e guerre ambientali. In uno degli scenari del 2072 diventano l\'unica specie superstite sulla Terra dopo l\'estinzione dell\'umanità biologica.',
    relatedTerms: ['Biomod (Terza Generazione)', 'Transumanesimo', 'Il Grande Collasso'],
    relatedRoute: '/factions',
  },
  {
    id: 'collettivo-juggernaut',
    term: 'Collettivo Juggernaut',
    aliases: ['juggernaut', 'collettivo juggernaut'],
    category: 'cospirazione',
    categoryLabel: 'Politica & Cospirazione',
    era: '2028–2052',
    shortDef:
      'Rete clandestina di hacker, giornalisti ed ex agenti guidata dal misterioso Janus per smascherare il Consiglio degli Illuminati.',
    detailedDef:
      'Attivo tra Praga, Londra e la rete informatica globale nel periodo dell\'Apartheid Meccanico, il Collettivo Juggernaut recluta figure come Alex Vega, Frank Pritchard e Adam Jensen. Opera per vie asimmetriche d\'intelligence, ma rischia costantemente di cadere nelle trappole di controspionaggio orchestrate da Morgan Everett.',
    relatedTerms: ['Illuminati', 'Teoria cospirativa', 'Apartheid Meccanico'],
    relatedRoute: '/characters?id=janus',
  },
  {
    id: 'celle-bioelettriche',
    term: 'Celle Bioelettriche',
    aliases: ['celle bioelettriche', 'cella bioelettrica', 'energia bioelettrica'],
    category: 'tecnologia',
    categoryLabel: 'Tecnologia & Naniti',
    era: '2025–2072',
    shortDef:
      'Sorgente energetica chimico-metabolica che alimenta protesi meccaniche, moduli nano-aumentati e biomod sfruttando il glucosio e il potenziale corporeo.',
    detailedDef:
      'A differenza delle batterie convenzionali, i sistemi potenziati impiegano batterie bioelettriche integrate nel torso che convertono energia metabolica in carica ad alto voltaggio per attivare moduli ad alto consumo come Typhoon, Glass-Shield, rigenerazione nanitica e scudi energetici.',
    relatedTerms: ['Peduncolo Cibernetico', 'Cliniche LIMB', 'Nanotecnologia'],
    relatedRoute: '/augmentations',
  },
];
