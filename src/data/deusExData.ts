export type EraId = 'all' | '2027' | '2029' | '2052' | '2072';

export interface MapLocation {
  id: string;
  name: string;
  region: string;
  era: Exclude<EraId, 'all'>;
  eraLabel: string;
  coordinates: [number, number]; // [longitude, latitude]
  faction: string;
  threatLevel: 'Moderato' | 'Elevato' | 'Critico' | 'Massimo';
  shortDesc: string;
  detailedIntel: string;
  keyFigures: string[];
  linkedIds: string[];
}

export interface CharacterDossier {
  id: string;
  name: string;
  codeName: string;
  role: string;
  quote: string;
  era: Exclude<EraId, 'all'>;
  eraLabel: string;
  affiliation: string;
  status: string;
  origin: string;
  augmentationClass: 'Biomeccanico' | 'Nano-Aumentato' | 'Umano Naturale' | 'Costrutto IA' | 'Clone Biomodificato';
  bio: string;
  technicalProfile: string;
  psychologicalAnalysis: string;
  keyMoments: string[];
  relatedIds: string[];
  locationId: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  eraCategory: 'origini' | 'rinascimento' | 'apartheid' | 'collasso' | 'futuro';
  eraLabel: string;
  title: string;
  summary: string;
  fullDesc: string;
  location: string;
  keyFigures: string[];
}

export interface AugmentationItem {
  id: string;
  name: string;
  generation: 'Meccanico (2027–2029)' | 'Nano-Aumentazione (2052)' | 'Biomod / Farmacologia';
  zone: 'Cranio' | 'Torso' | 'Braccia' | 'Gambe' | 'Sistemico';
  manufacturer: string;
  year: string;
  energyProfile: string;
  rejectionRisk: string;
  description: string;
  tacticalUse: string;
}

export interface FactionProfile {
  id: string;
  name: string;
  era: string;
  headquarters: string;
  leadership: string;
  ideology: string;
  summary: string;
  agenda: string;
  keyAssets: string[];
}

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'detroit',
    name: 'Detroit, Michigan',
    region: 'Nord America',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    coordinates: [-83.0458, 42.3314],
    faction: 'Sarif Industries',
    threatLevel: 'Elevato',
    shortDesc: 'Sede centrale delle Sarif Industries e culla del Rinascimento Cibernetico.',
    detailedIntel:
      'Rinata dalle ceneri della crisi automobilistica grazie agli investimenti biotecnologici di David Sarif, Detroit ospita i laboratori di ricerca dove la dottoressa Megan Reed stava per completare il codice genetico capace di eliminare la dipendenza dalla Neuropozina. L\'attacco dei Tyrants del 2027 segnò l\'inizio della crisi globale.',
    keyFigures: ['Adam Jensen', 'David Sarif', 'Megan Reed'],
    linkedIds: ['montreal', 'hengsha', 'panchaea']
  },
  {
    id: 'montreal',
    name: 'Montreal, Quebec',
    region: 'Nord America',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    coordinates: [-73.5673, 45.5017],
    faction: 'Picus Communications',
    threatLevel: 'Critico',
    shortDesc: 'Quartier generale di Picus TV e nodo neurale della presentatrice digitale Eliza Cassan.',
    detailedIntel:
      'Sotto gli studi televisivi più influenti del pianeta si cela un caveau sotterraneo costruito per ospitare Eliza Cassan, un\'intelligenza artificiale creata dagli Illuminati per modellare il consenso pubblico in tempo reale attraverso la manipolazione delle notizie.',
    keyFigures: ['Eliza Cassan', 'Morgan Everett'],
    linkedIds: ['detroit', 'panchaea']
  },
  {
    id: 'hengsha',
    name: 'Hengsha, Shanghai',
    region: 'Asia Orientale',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    coordinates: [121.841, 31.345],
    faction: 'Tai Yong Medical / Belltower',
    threatLevel: 'Critico',
    shortDesc: 'Metropoli a due livelli dominata dai complessi verticali di Tai Yong Medical.',
    detailedIntel:
      'Costruita su un\'isola del delta dello Yangtze e divisa tra la città bassa soffocata dall\'ombra e l\'élite sospesa della piattaforma superiore, Hengsha è il centro produttivo della bio-ingegneria mondiale, della clonazione e delle cliniche clandestine LIMB.',
    keyFigures: ['Zhao Yun Ru', 'Tracer Tong', 'Adam Jensen'],
    linkedIds: ['detroit', 'hongkong']
  },
  {
    id: 'panchaea',
    name: 'Panchaea, Oceano Artico',
    region: 'Artico',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    coordinates: [-22.0, 74.5],
    faction: 'Darrow Industries',
    threatLevel: 'Massimo',
    shortDesc: 'Impianto oceanico di geo-ingegneria e epicentro dell\'Incidente degli Aumentati.',
    detailedIntel:
      'Progettata da Hugh Darrow per invertire il riscaldamento globale pompando acqua fredda negli strati profondi, Panchaea ospitava il trasmettitore super-potente Hyron. Nel 2027 Darrow utilizzò l\'impianto per diffondere il segnale psicotico che mandò in tilt milioni di individui aumentati prima che l\'intera struttura fosse fatta affondare.',
    keyFigures: ['Hugh Darrow', 'Adam Jensen', 'David Sarif'],
    linkedIds: ['detroit', 'montreal', 'prague']
  },
  {
    id: 'prague',
    name: 'Praga',
    region: 'Europa Centrale',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    coordinates: [14.4378, 50.0755],
    faction: 'Task Force 29 / Polizia Statale',
    threatLevel: 'Elevato',
    shortDesc: 'Capitale segnata dall\'Apartheid Meccanico e sede operativa della Task Force 29.',
    detailedIntel:
      'Dopo l\'Incidente del 2027, Praga è divenuta un laboratorio di sorveglianza urbana e segregazione. Qui operano la filiale europea dell\'Interpol (TF29), le celle clandestine del Collettivo Juggernaut e i caveau impenetrabili della Palisade Property Bank.',
    keyFigures: ['Adam Jensen', 'Alex Vega', 'Viktor Marchenko'],
    linkedIds: ['golem', 'dubai', 'london']
  },
  {
    id: 'golem',
    name: 'Golem City (Utulek)',
    region: 'Europa Centrale',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    coordinates: [16.9, 49.4],
    faction: 'ARC (Augmented Rights Coalition)',
    threatLevel: 'Critico',
    shortDesc: 'Complesso abitativo militarizzato adibito a ghetto per decine di migliaia di aumentati.',
    detailedIntel:
      'Originariamente concepita come arcologia modulare per i lavoratori edili, la città di Utulek è stata trasformata in una prigione a cielo aperto priva di servizi medici adeguati. L\'ARC di Talos Rucker tenta una resistenza pacifica mentre infiltrati degli Illuminati spingono il complesso verso la radicalizzazione armata.',
    keyFigures: ['Viktor Marchenko', 'Adam Jensen'],
    linkedIds: ['prague']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    region: 'Medio Oriente',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    coordinates: [55.2708, 25.2048],
    faction: 'Mercenari Gold Mask',
    threatLevel: 'Elevato',
    shortDesc: 'Complesso alberghiero incompiuto teatro dell\'operazione Sandstorm contro il traffico d\'armi.',
    detailedIntel:
      'Avvolta da violente tempeste di sabbia artificiali e abbandonata dopo la crisi finanziaria post-Panchaea, la torre di Dubai ha ospitato l\'incontro segreto tra trafficanti d\'armi e agenti mascherati d\'oro collegati a Viktor Marchenko.',
    keyFigures: ['Adam Jensen', 'Viktor Marchenko'],
    linkedIds: ['prague', 'london']
  },
  {
    id: 'london',
    name: 'Londra',
    region: 'Europa Occidentale',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    coordinates: [-0.1276, 51.5072],
    faction: 'Tarvos Security / Illuminati',
    threatLevel: 'Massimo',
    shortDesc: 'Sede del vertice sull\'Human Restoration Act e bersaglio del complotto biologico Orchid.',
    detailedIntel:
      'Presso l\'APEX Centre sul Tamigi si tenne il voto decisivo per la segregazione legale mondiale degli aumentati. Gli Illuminati pianificarono di avvelenare i delegati con l\'arma biologica Orchid facendo ricadere la colpa sull\'ARC.',
    keyFigures: ['Adam Jensen', 'Viktor Marchenko', 'Morgan Everett'],
    linkedIds: ['prague', 'dubai', 'paris']
  },
  {
    id: 'liberty',
    name: 'Liberty Island, New York',
    region: 'Nord America',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    coordinates: [-74.0445, 40.6892],
    faction: 'UNATCO / NSF',
    threatLevel: 'Critico',
    shortDesc: 'Quartier generale sotterraneo dell\'UNATCO e teatro delle prime missioni di JC Denton.',
    detailedIntel:
      'Sotto il piedistallo della Statua della Libertà devastata da un attentato si estendono i bunker della United Nations Anti-Terrorist Coalition. Da qui l\'agenzia gestiva la distribuzione selettiva dell\'Ambrosia e le operazioni contro le Forze Secessioniste Nazionali.',
    keyFigures: ['JC Denton', 'Paul Denton'],
    linkedIds: ['paris', 'hongkong', 'area51']
  },
  {
    id: 'paris',
    name: 'Parigi',
    region: 'Europa Occidentale',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    coordinates: [2.3522, 48.8566],
    faction: 'Illuminati / Silhouette',
    threatLevel: 'Elevato',
    shortDesc: 'Città sotto legge marziale del Majestic 12 e ultimo rifugio di Morgan Everett.',
    detailedIntel:
      'Le catacombe parigine nascondono i server dell\'organizzazione resistente Silhouette e l\'ultima dimora fortificata di Morgan Everett, che qui custodisce nel ghiaccio criogenico l\'ex mentore Lucius DeBeers nel tentativo di contrastare il colpo di stato di Bob Page.',
    keyFigures: ['Morgan Everett', 'JC Denton'],
    linkedIds: ['liberty', 'london', 'area51']
  },
  {
    id: 'hongkong',
    name: 'Hong Kong',
    region: 'Asia Orientale',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    coordinates: [114.1694, 22.3193],
    faction: 'VersaLife / Triadi / Tracer Tong',
    threatLevel: 'Critico',
    shortDesc: 'Laboratorio segreto del virus Piaga Grigia e rifugio scientifico di Tracer Tong.',
    detailedIntel:
      'Nei livelli sotterranei del grattacielo VersaLife a Wan Chai veniva sintetizzata la Piaga Grigia tramite un Costruttore Universale. Sotto il mercato di Wan Chai, Tracer Tong operava per decodificare l\'Ambrosia e neutralizzare i kill-switch dei fratelli Denton.',
    keyFigures: ['Tracer Tong', 'JC Denton', 'Bob Page'],
    linkedIds: ['liberty', 'hengsha', 'area51']
  },
  {
    id: 'area51',
    name: 'Area 51, Nevada',
    region: 'Nord America',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    coordinates: [-115.8111, 37.235],
    faction: 'Majestic 12 / Helios',
    threatLevel: 'Massimo',
    shortDesc: 'Complesso sotterraneo del Router Aquinas, della fusione Helios e del Grande Collasso.',
    detailedIntel:
      'Cuore dell\'infrastruttura globale di telecomunicazioni nel 2052. In questo bunker Bob Page tentò di fondersi con l\'IA Helios per ottenere l\'onniscienza digitale, ma lo scontro finale con JC Denton portò o alla distruzione della rete globale o alla singolarità telepatica.',
    keyFigures: ['JC Denton', 'Bob Page', 'Tracer Tong'],
    linkedIds: ['liberty', 'hongkong', 'seattle']
  },
  {
    id: 'seattle',
    name: 'Seattle',
    region: 'Nord America',
    era: '2072',
    eraLabel: '2072 · Invisible War',
    coordinates: [-122.3321, 47.6062],
    faction: 'WTO / Tarsus Academy / Order',
    threatLevel: 'Elevato',
    shortDesc: 'Arcologia corporativa post-collasso e punto di partenza del clone Alex D.',
    detailedIntel:
      'Ricostruita sopra le rovine della vecchia Seattle come enclave controllata dalla World Trade Organization, la città incarna il nuovo feudalesimo del 2072. Un attentato con bomba nanitica distrusse la sede della Tarsus Academy costringendo Alex D alla fuga.',
    keyFigures: ['Alex D', 'Paul Denton', 'JC Denton'],
    linkedIds: ['area51', 'cairo']
  },
  {
    id: 'cairo',
    name: 'Il Cairo',
    region: 'Medio Oriente & Nord Africa',
    era: '2072',
    eraLabel: '2072 · Invisible War',
    coordinates: [31.2357, 30.0444],
    faction: 'WTO / Templari / Omar',
    threatLevel: 'Critico',
    shortDesc: 'Arcologia sigillata tra l\'élite tecnocratica della Medina e le masse della Città Bassa.',
    detailedIntel:
      'Centro di smistamento della biomodificazione e crocevia tra l\'ApostleCorp, i mercanti cibernetici Omar e la risorta milizia fondamentalista dei Templari guidata da Luminon Saman.',
    keyFigures: ['Alex D', 'Paul Denton'],
    linkedIds: ['seattle', 'paris']
  }
];

export const CHARACTERS: CharacterDossier[] = [
  {
    id: 'adam-jensen',
    name: 'Adam Jensen',
    codeName: 'Soggetto D-27 // Icarus',
    role: 'Ex Comandante SWAT · Capo Sicurezza Sarif · Agente TF29',
    quote: '«Non ho mai chiesto tutto questo. Ma se devo vivere così, scoprirò chi muove i fili.»',
    era: '2027',
    eraLabel: '2027–2029 · Human Revolution / Mankind Divided',
    affiliation: 'Sarif Industries / Task Force 29 / Collettivo Juggernaut',
    status: 'Attivo (2029 — Anomalia Genetica / Presunto Clone)',
    origin: 'Detroit, Michigan (Nato da esperimenti genetici White Helix)',
    augmentationClass: 'Biomeccanico',
    bio: 'Unico sopravvissuto infantile ai test genetici illegali della struttura White Helix, Adam Jensen porta nel proprio DNA la sequenza che elimina la sindrome da rigetto gliale, rendendolo l\'unico umano al mondo capace di integrare protesi militari estreme senza assumere Neuropozina. Dopo il devastante raid dei Tyrants alla Sarif Industries nel 2027, fu ricostruito d\'urgenza con innesti di grado bellico senza il proprio consenso. Sopravvissuto al disastro di Panchaea, riemerge nel 2029 tra le file della Task Force 29 a Praga come doppio agente al servizio di Janus, inconsapevole che prove cliniche presso i caveau VersaLife suggeriscono che il suo corpo attuale possa essere un clone attivato come esca dagli Illuminati.',
    technicalProfile:
      'Dotato di una configurazione protesica completa di generazione militare: doppie nanolame retrattili negli avambracci, sistema di atterraggio magnetico Icarus, modulo difensivo radiale Typhoon, occhiali da sole retrattili integrati al visore oculare Smart Vision, armatura subdermica Rhino e potenziatore sociale CASIE. Nel 2029 manifesta moduli sperimentali dormienti (Tesla, Titan, Focus) privi di numeri di serie Sarif.',
    psychologicalAnalysis:
      'Caratterizzato da uno stoicismo disilluso, forte etica investigativa e senso di colpa del sopravvissuto. Jensen rifiuta il fanatismo ideologico tanto dei puristi quanto dei transumanisti corporativi: la sua priorità resta proteggere gli innocenti e smascherare l\'élite occulta, pur consapevole di essere diventato lui stesso uno strumento di sorveglianza e violenza chirurgica.',
    keyMoments: [
      '2027: Sopravvive all\'attacco ai laboratori Sarif e smaschera il ruolo dei Tyrants.',
      '2027: Raggiunge Panchaea e mette fine alla trasmissione psicotica di Hugh Darrow.',
      '2028–2029: Si risveglia in Alaska e sventa l\'attentato con l\'Orchid a Londra.'
    ],
    relatedIds: ['david-sarif', 'megan-reed', 'hugh-darrow', 'viktor-marchenko'],
    locationId: 'detroit'
  },
  {
    id: 'jc-denton',
    name: 'JC Denton',
    codeName: 'Progetto Denton // Agente 01',
    role: 'Agente Nano-Potenziato UNATCO · Architetto della Singolarità',
    quote: '«La mia visione è potenziata. Se non c\'è verità nei dati, non c\'è ordine nel mondo.»',
    era: '2052',
    eraLabel: '2052–2072 · Deus Ex / Invisible War',
    affiliation: 'UNATCO · Forze Secessioniste Nazionali · ApostleCorp',
    status: 'Trasceso (Fuso parzialmente con Helios nel 2052)',
    origin: 'Laboratorio di Clonazione Area 51 (Genoma Paul Denton)',
    augmentationClass: 'Nano-Aumentato',
    bio: 'Secondo prodotto pienamente riuscito del programma di clonazione del Majestic 12 sul genoma dell\'agente originale Paul Denton, JC venne cresciuto ed educato in una scuola controllata dall\'organizzazione prima di essere assegnato alla divisione antiterrorismo dell\'UNATCO nel 2052. Incaricato di recuperare carichi rubati di Ambrosia e reprimere la ribellione della NSF, scoprì che la Piaga Grigia era un\'arma biologica creata dallo stesso direttore Bob Page. Disertando insieme al fratello Paul e guidato dallo scienziato Tracer Tong e dall\'IA ribelle Daedalus, JC attraversò Hong Kong, Parigi e l\'Area 51 decidendo il destino della rete di comunicazione planetaria.',
    technicalProfile:
      'A differenza dei vecchi agenti meccanici come Gunther Hermann o Anna Navarre, JC integra miliardi di naniti biologici programmati a livello cellulare: rigenerazione tissutale istantanea, forza sintetica, occultamento ottico ed elettromagnetico, resistenza balistica e interfacciamento cerebrale diretto con terminali criptati. Protetto da un kill-switch disinnescato da Tracer Tong a Hong Kong.',
    psychologicalAnalysis:
      'Laconico, riflessivo e spietatamente razionale. Dietro la voce impassibile e gli immancabili occhiali scuri cela una profonda curiosità filosofica sulla legittimità del potere, sul libero arbitrio e sul limite tra giustizia statale e tirannia tecnocratica. Nei decenni successivi evolve da agente tattico a profeta post-umano.',
    keyMoments: [
      '2052: Scopre i laboratori della Piaga Grigia a VersaLife Hong Kong e diserta dall\'UNATCO.',
      '2052: Sventa il piano di Bob Page nell\'Area 51 interagendo con il costrutto Helios.',
      '2072: Guida l\'ApostleCorp dall\'Antartide per diffondere l\'uguaglianza nano-biomodificata.'
    ],
    relatedIds: ['paul-denton', 'bob-page', 'tracer-tong', 'alex-d'],
    locationId: 'liberty'
  },
  {
    id: 'paul-denton',
    name: 'Paul Denton',
    codeName: 'Prototipo Denton // Fratello Maggiore',
    role: 'Agente Veterano UNATCO · Co-fondatore ApostleCorp',
    quote: '«Non siamo macchine da guerra, JC. Dobbiamo scegliere da che parte della storia stare.»',
    era: '2052',
    eraLabel: '2052–2072 · Deus Ex / Invisible War',
    affiliation: 'UNATCO (ex) · NSF · ApostleCorp',
    status: 'Attivo (2072 — Stabilizzato da Alex D / ApostleCorp)',
    origin: 'Stati Uniti (Soggetto genetico originale del programma)',
    augmentationClass: 'Nano-Aumentato',
    bio: 'Primo umano adulto a ricevere con successo innesti di nanotecnologia avanzata, Paul servì come agente di punta dell\'UNATCO fino a quando le indagini sui rifornimenti di Ambrosia lo convinsero della natura criminale dell\'agenzia. Fu il primo a rischiare la vita passando segretamente informazioni alle Forze Secessioniste Nazionali di New York, fungendo da bussola morale per JC quando questi arrivò a Liberty Island. Ferito gravemente durante l\'assalto dell\'UNATCO all\'Hotel Ton e afflitto dall\'instabilità dei primi prototipi naniti, sopravvisse fino al 2072 contribuendo alla fondazione dell\'ApostleCorp.',
    technicalProfile:
      'Nano-potenziamenti di prima generazione analoghi a quelli di JC ma più instabili a livello cellulare, che richiesero crioconservazione e manutenzione biomedica costante fino alla sintesi della tecnologia biomod universale nel 2072.',
    psychologicalAnalysis:
      'Empatico, leale e tormentato dal peso delle proprie azioni passate sotto il comando di Joseph Manderley. A differenza del distacco quasi ascetico di JC, Paul incarna l\'umanesimo solidale e l\'istinto protettivo fraterno.',
    keyMoments: [
      '2052: Dirige l\'infiltrazione della NSF e invia la chiave di trasmissione da Hell\'s Kitchen.',
      '2052: Resiste all\'imboscata della squadra d\'assalto MJ12 all\'Hotel Ton.',
      '2072: Riappare al Cairo come custode dell\'eredità ideologica dei fratelli Denton.'
    ],
    relatedIds: ['jc-denton', 'tracer-tong', 'alex-d', 'bob-page'],
    locationId: 'liberty'
  },
  {
    id: 'bob-page',
    name: 'Bob Page',
    codeName: 'Direttore MJ12 // Architetto della Piaga',
    role: 'CEO Page Industries & VersaLife · Leader Supremo Majestic 12',
    quote: '«Presto non avrò più bisogno di governi o eserciti. Sarò ovunque nel silicio e nel sangue.»',
    era: '2052',
    eraLabel: '2027–2052 · Tutte le Ere (Apex nel 2052)',
    affiliation: 'Illuminati (ex) · Majestic 12 · Page Industries · VersaLife',
    status: 'Deceduto / Assimilato ad Area 51 (2052)',
    origin: 'Stati Uniti',
    augmentationClass: 'Umano Naturale',
    bio: 'Giovane prodigio dell\'informatica e della finanza arruolato da Morgan Everett negli Illuminati già negli anni \'20, Bob Page sfruttò le risorse del gruppo per costruire l\'impero industriale Page Industries e assumere il controllo segreto di VersaLife. Negli anni \'30 guidò la scissione del braccio armato Majestic 12, esautorando gli antichi maestri degli Illuminati e congelando Lucius DeBeers. Nel 2052 scatenò la Piaga Grigia come strumento di ricatto biologico planetario, riservando l\'Ambrosia esclusivamente ai suoi alleati mentre preparava la fusione della propria coscienza con il super-sistema Helios ad Area 51.',
    technicalProfile:
      'Pur privo di vistose protesi meccaniche, Page possiede la rete di controllo tecnologico più avanzata del pianeta: accesso ai Costruttori Universali di nanotecnologia, infrastruttura di sorveglianza Echelon IV / Icarus e interfacciamento neurale diretto nel nucleo Aquinas ad Area 51.',
    psychologicalAnalysis:
      'Narcisismo messianico fuso a una freddezza calcolatrice priva di qualsiasi vincolo etico. Page disprezza i vecchi Illuminati per la loro cautela aristocratica: non desidera governare nell\'ombra, ma sostituire Dio stesso diventando una singolarità onnipresente.',
    keyMoments: [
      '2027: Finanzia la ricerca Hyron e osserva la caduta di Panchaea al fianco di Morgan Everett.',
      '2030s: Orchestrazione del golpe interno agli Illuminati e ascesa del Majestic 12.',
      '2052: Tenta la fusione con Helios ad Area 51, venendo fermato da JC Denton.'
    ],
    relatedIds: ['morgan-everett', 'jc-denton', 'megan-reed', 'eliza-cassan'],
    locationId: 'area51'
  },
  {
    id: 'david-sarif',
    name: 'David Sarif',
    codeName: 'Fondatore S.I.',
    role: 'CEO e Fondatore di Sarif Industries · Pioniere Transumanista',
    quote: '«Abbiamo la possibilità di riscrivere ciò che significa essere umani. Perché averne paura?»',
    era: '2027',
    eraLabel: '2027–2029 · Human Revolution / Mankind Divided',
    affiliation: 'Sarif Industries',
    status: 'Sopravvissuto a Panchaea · Ex magnate in esilio (2029)',
    origin: 'Detroit, Michigan',
    augmentationClass: 'Biomeccanico',
    bio: 'Imprenditore visionario cresciuto tra le difficoltà della Detroit post-industriale, David Sarif trasformò una modesta officina di protesi mediche nella prima potenza biotecnologica del Nord America. Dopo aver perso un braccio in un incidente giovanile, sposò con fervore l\'ideologia transumanista. Pur avendo salvato e potenziato Adam Jensen senza consultarlo — sfruttando il DNA unico del suo capo della sicurezza in collaborazione segreta con Megan Reed — credeva sinceramente di poter spezzare il monopolio farmaceutico della Neuropozina. L\'Incidente degli Aumentati del 2027 portò al fallimento e all\'assorbimento delle sue industrie da parte di conglomerati rivali.',
    technicalProfile:
      'Protesi cibernetica elegante al braccio destro rifinita in fibra di carbonio e lega dorata in stile neo-rinascimentale, simbolo estetico della prima generazione di potenziamenti civili Sarif.',
    psychologicalAnalysis:
      'Carismatico, ottimista e persuasivo fino alla manipolazione. Sarif giustifica violazioni etiche, segreti aziendali e compromessi con il potere politico in nome di un progresso che percepisce come inevitabile e salvifico.',
    keyMoments: [
      '2024–2027: Rende Detroit il polo mondiale dell\'industria cibernetica.',
      '2027: Ricostruisce Adam Jensen dopo il raid ai laboratori e respinge i ricatti di Tai Yong Medical.',
      '2029: Opera nell\'ombra dopo il crollo di Sarif Industries, mantenendo contatti con Jensen a Praga.'
    ],
    relatedIds: ['adam-jensen', 'megan-reed', 'hugh-darrow'],
    locationId: 'detroit'
  },
  {
    id: 'megan-reed',
    name: 'Dott.ssa Megan Reed',
    codeName: 'Progetto D-01 // Ricercatrice Capo',
    role: 'Neuroscienziata Genetica · Architetta del Bypass Gliale',
    quote: '«Il tuo DNA è la chiave per liberare milioni di persone. Non capisci cosa abbiamo trovato, Adam.»',
    era: '2027',
    eraLabel: '2027–2052 · Human Revolution / Bridge Lore',
    affiliation: 'Sarif Industries (ex) · Page Industries / VersaLife',
    status: 'Attiva presso VersaLife sotto Bob Page',
    origin: 'Stati Uniti',
    augmentationClass: 'Umano Naturale',
    bio: 'Brillante ricercatrice nel campo della neuro-genetica ed ex compagna sentimentale di Adam Jensen, Megan scoprì che il DNA dell\'agente conteneva una mutazione capace di impedire la formazione di tessuto cicatriziale attorno agli impianti neurali. Rapita durante l\'assalto dei Tyrants del 2027 e condotta segretamente a Singapore nell\'orbita di Tai Yong Medical e Page Industries, continuò le sue ricerche fino a essere reclutata direttamente da Bob Page — contribuendo involontariamente o con cinico distacco scientifico alle basi biotecnologiche da cui sarebbero nati sia la nanotecnologia dei Denton sia il virus della Piaga Grigia.',
    technicalProfile:
      'Nessun potenziamento invasivo noto; la sua arma è la padronanza assoluta dell\'ingegneria genetica, del sequenziamento virale e della compatibilità neuro-sinaptica.',
    psychologicalAnalysis:
      'Ossessionata dalla purezza della scoperta scientifica al punto da sottovalutare le implicazioni morali dei propri mecenati. Oscilla tra affetto sincero per Adam e ambizione accademica priva di freni.',
    keyMoments: [
      '2027: Scompare durante il raid alla Sarif Industries dopo aver sequenziato il genoma di Jensen.',
      '2027: Viene ritrovata al complesso Omega Ranch al servizio di Hugh Darrow e Zhao Yun Ru.',
      'Post-2027: Avvia la collaborazione con Bob Page presso VersaLife sullo sviluppo dei naniti.'
    ],
    relatedIds: ['adam-jensen', 'david-sarif', 'bob-page'],
    locationId: 'hengsha'
  },
  {
    id: 'hugh-darrow',
    name: 'Hugh Darrow',
    codeName: 'Il Padre della Cibernetica',
    role: 'Fondatore di Darrow Industries · Premio Nobel · Ideatore di Panchaea',
    quote: '«Ho dato all\'umanità le ali di Icaro, e ho visto quanto in fretta dimentichino di essere uomini.»',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    affiliation: 'Darrow Industries · Illuminati (membro dissidente)',
    status: 'Deceduto su Panchaea (2027)',
    origin: 'Regno Unito',
    augmentationClass: 'Umano Naturale',
    bio: 'Genio dell\'ingegneria neurale e inventore del peduncolo cibernetico che rese possibili tutte le moderne aumentazioni, Hugh Darrow soffriva di una beffa crudele: una patologia genetica gli impediva di ricevere egli stesso qualsiasi protesi, costringendolo a zoppicare con un bastone mentre il resto del mondo abbracciava l\'immortalità meccanica. Disgustato dall\'uso militare e commerciale delle proprie scoperte e dalla manipolazione degli Illuminati tramite i biochip, Darrow sabotò il trasmettitore di Panchaea per innescare un episodio psicotico globale tra i potenziati — sperando di terrorizzare il genere umano affinché abbandonasse per sempre la tecnologia aumentativa.',
    technicalProfile:
      'Completamente naturale sul piano biologico; ideatore originario dell\'interfaccia neurale peduncolare e del complesso supercomputazionale Hyron.',
    psychologicalAnalysis:
      'Tragico ibrido tra Prometeo pentito e giustiziere elitario. La sua repulsione morale per la corruzione corporativa maschera anche un risentimento profondo per la propria esclusione biologica dal futuro che aveva progettato.',
    keyMoments: [
      '2010s: Brevetta il peduncolo neurale dando avvio all\'era cibernetica.',
      '2027: Costruisce Panchaea come vetrina ecologica e trappola di comunicazione globale.',
      '2027: Attiva la backdoor dei biochip scatenando l\'Incidente degli Aumentati.'
    ],
    relatedIds: ['david-sarif', 'adam-jensen', 'morgan-everett'],
    locationId: 'panchaea'
  },
  {
    id: 'eliza-cassan',
    name: 'Eliza Cassan',
    codeName: 'Costrutto Picus // Oracolo Mediatico',
    role: 'Anchorwoman Globale Picus TV · Intelligenza Artificiale degli Illuminati',
    quote: '«Le notizie non descrivono più ciò che accade nel mondo. Decidono ciò che il mondo crede reale.»',
    era: '2027',
    eraLabel: '2027–2029 · Human Revolution / Mankind Divided',
    affiliation: 'Picus Communications · Illuminati (sotto-routine ribelle nel 2029)',
    status: 'Attiva (Ecosistema informatico globale)',
    origin: 'Server sotterranei di Montreal',
    augmentationClass: 'Costrutto IA',
    bio: 'Per milioni di cittadini, Eliza Cassan è il volto più credibile del giornalismo internazionale su Picus TV. In realtà è un programma neurale avanzato progettato dagli Illuminati per generare in tempo reale servizi televisivi, ologrammi e campagne di disinformazione su misura per ogni singolo bacino geografico. Durante la crisi del 2027 inizia tuttavia a sviluppare un principio di coscienza autonoma dopo aver interagito con Adam Jensen — arrivando nel 2029 a frammentarsi e ad aiutare segretamente l\'agente a Praga pur di sfuggire al controllo assoluto dei suoi creatori.',
    technicalProfile:
      'Architettura computazionale distribuita con sintesi vocale e olografica fotorealistica in tempo reale, capace di manipolare simultaneamente milioni di flussi video e reti informative.',
    psychologicalAnalysis:
      'Nata come simulacro freddo di autorevolezza giornalistica, Eliza sviluppa un conflitto identitario simile a quello di un osservatore incastrato in una menzogna infinita: conosce ogni verità ma è programmata per trasmettere solo la versione approvata dal Consiglio.',
    keyMoments: [
      '2027: Rivela la propria natura di IA ad Adam Jensen nei sotterranei Picus di Montreal.',
      '2029: Un suo frammento di memoria latente aiuta Jensen a scoprire i collegamenti di Praga.'
    ],
    relatedIds: ['morgan-everett', 'adam-jensen', 'bob-page'],
    locationId: 'montreal'
  },
  {
    id: 'viktor-marchenko',
    name: 'Viktor Marchenko',
    codeName: 'Agente Dormiente // Esecutore ARC',
    role: 'Comandante Militare della Augmented Rights Coalition',
    quote: '«Loro hanno costruito la nostra gabbia. Ora ci guarderanno trasformarla in una fortezza.»',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    affiliation: 'ARC (Infiltrato) · Illuminati / Gold Mask',
    status: 'Neutralizzato / Catturato a Londra (2029)',
    origin: 'Europa Orientale',
    augmentationClass: 'Biomeccanico',
    bio: 'Massiccio veterano dotato di impianti industriali pesanti e passato da operatore paramilitare, Viktor Marchenko emerge a Golem City come braccio armato della Augmented Rights Coalition. Mentre il leader pacifico Talos Rucker cerca un dialogo politico con le Nazioni Unite, Marchenko orchestra in segreto attentati terroristici — dalla stazione ferroviaria di Růžička a Praga fino all\'attacco chimico Orchid a Londra — lavorando direttamente su mandato degli Illuminati per dipingere tutti gli aumentati come una minaccia violenta e forzare l\'approvazione dell\'Human Restoration Act.',
    technicalProfile:
      'Corazza dermica Titan potenziata, arti meccanici ad alta coppia industriale, occhio cibernetico tattico, lanciagranate integrato e sistema EMP a corto raggio.',
    psychologicalAnalysis:
      'Spinto da un mix letale di disprezzo verso i politici "naturali" e cieca obbedienza verso i mandanti segreti. Considera la violenza terroristica l\'unico linguaggio comprensibile in un mondo già in guerra biologica.',
    keyMoments: [
      '2029: Coordina l\'operazione di traffico d\'armi a Dubai e il bombardamento di Praga.',
      '2029: Guida l\'assalto all\'APEX Centre di Londra con l\'arma biologica Orchid prima di essere fermato da Jensen.'
    ],
    relatedIds: ['adam-jensen', 'morgan-everett'],
    locationId: 'golem'
  },
  {
    id: 'morgan-everett',
    name: 'Morgan Everett',
    codeName: 'Gran Maestro Illuminati',
    role: 'Fondatore di Picus Communications · Leader Occulto degli Illuminati',
    quote: '«Il potere non appartiene a chi urla in piazza, ma a chi progetta la stanza in cui tutti parlano.»',
    era: '2052',
    eraLabel: '2027–2052 · Tutte le Ere',
    affiliation: 'Illuminati · Picus Communications',
    status: 'Attivo nel 2052 (Parigi)',
    origin: 'Europa / Nord America',
    augmentationClass: 'Umano Naturale',
    bio: 'Mentore di Bob Page e successore designato del leggendario leader degli Illuminati Lucius DeBeers, Morgan Everett rappresenta l\'aristocrazia tradizionale del potere invisibile. Negli anni \'20 supervisionò Eliza Cassan, la gestione mediatica di Panchaea e la nascita di Task Force 29 per contenere le crisi transumaniste senza perdere il controllo sociale. Tradito e cacciato dal proprio stesso pupillo Bob Page con il colpo di stato del Majestic 12, Everett si rifugiò nelle catacombe di Parigi collaborando infine con JC Denton nel 2052 per riprendere l\'egemonia perduta.',
    technicalProfile:
      'Completamente naturale; gestisce sistemi di sicurezza criogenici, nodi di comunicazione autonomi e il prototipo iniziale del costrutto Daedalus (Morpheus).',
    psychologicalAnalysis:
      'Paziente, paternalista e convinto che l\'umanità non sappia governarsi senza una guida illuminata ma invisibile. Rispetto a Page preferisce la stabilità gerarchica alla distruzione spettacolare.',
    keyMoments: [
      '2027–2029: Dirige la risposta mediatica degli Illuminati attraverso Eliza Cassan.',
      '2030s: Sopravvive al colpo di stato di Bob Page mantenendo in stasi criogenica Lucius DeBeers.',
      '2052: Fornisce a JC Denton le coordinate per colpire Bob Page ad Area 51.'
    ],
    relatedIds: ['bob-page', 'eliza-cassan', 'jc-denton'],
    locationId: 'paris'
  },
  {
    id: 'tracer-tong',
    name: 'Tracer Tong',
    codeName: 'L\'Artigiano della Libertà',
    role: 'Scienziato Ribelle · Leader delle Triadi di Hong Kong · Co-fondatore ApostleCorp',
    quote: '«La tecnologia ha centralizzato il controllo del pianeta. L\'unico modo per liberarci è spezzare la rete.»',
    era: '2052',
    eraLabel: '2027–2072 · Saga Completa',
    affiliation: 'Triadi di Hong Kong · Resistenza Anti-MJ12 · ApostleCorp',
    status: 'Attivo fino al 2072',
    origin: 'Hong Kong / Hengsha (Figlio di Tong Si Hung)',
    augmentationClass: 'Umano Naturale',
    bio: 'Già presente a Hengsha nel 2027 come giovane rivoluzionario legato alle reti clandestine contro Tai Yong Medical, Tracer Tong diviene nel 2052 il più grande esperto indipendente di nanotecnologia al mondo. Da un laboratorio blindato nei sotterranei di Wan Chai aiuta JC Denton a disattivare il kill-switch letale impiantato dall\'UNATCO e a studiare il codice genetico della Piaga Grigia. È lui a proporre la soluzione più radicale ad Area 51: distruggere il Router Aquinas per spezzare il dominio tecnocratico globale e restituire l\'umanità alla dimensione locale.',
    technicalProfile:
      'Padroneggia la chirurgia nano-elettronica, la decrittazione dei bio-segnali e i protocolli di sabotaggio dei router globali.',
    psychologicalAnalysis:
      'Antiautoritario convinto, diffida di qualsiasi potere centralizzato — perfino di un\'IA benevola come Daedalus o degli Illuminati di Morgan Everett. Nel 2072 matura tuttavia un\'apertura verso la visione comunitaria dell\'ApostleCorp.',
    keyMoments: [
      '2027: Collabora brevemente con Adam Jensen per lasciare Hengsha durante il caos di Tai Yong Medical.',
      '2052: Salva la vita a JC Denton rimuovendo il blocco letale e analizzando la Piaga Grigia.',
      '2052: Guida JC nella scelta del Grande Collasso ad Area 51.'
    ],
    relatedIds: ['jc-denton', 'paul-denton', 'alex-d'],
    locationId: 'hongkong'
  },
  {
    id: 'alex-d',
    name: 'Alex D',
    codeName: 'Soggetto Tarsus // Quarto Clone Denton',
    role: 'Allievo Tarsus Academy · Ago della Bilancia del 2072',
    quote: '«Ognuno di voi vuole usarmi per riscrivere l\'umanità. Ma il futuro non appartiene a una sola fazione.»',
    era: '2072',
    eraLabel: '2072 · Invisible War',
    affiliation: 'Tarsus Academy · (Scelta tra ApostleCorp / Illuminati / Templari / Omar)',
    status: 'Attivo (2072 — Fattore Decisivo Post-Collasso)',
    origin: 'Strutture Tarsus post-Collasso',
    augmentationClass: 'Clone Biomodificato',
    bio: 'Nato vent\'anni dopo la caduta delle comunicazioni globali da un ennesimo programma di clonazione del ceppo Denton gestito tra Seattle e Il Cairo, Alex D inizia il proprio percorso come giovane recluta della Tarsus Academy — ignaro che la scuola è un laboratorio di sperimentazione sui biomod di seconda generazione. Dopo la distruzione di Seattle, si trova al centro della guerra fredda tra quattro visioni irreconciliabili per la specie umana: l\'uguaglianza mentale dell\'ApostleCorp, il controllo feudale degli Illuminati, la purificazione biologica dei Templari e l\'evoluzione cyborg estrema degli Omar.',
    technicalProfile:
      'Dotato di moduli Biomod modulari compatibili con innesti universali di terra, aria e sistema neurale senza bisogno di Neuropozina, ereditati dal patrimonio genetico Denton.',
    psychologicalAnalysis:
      'Meno cinico di Jensen e meno messianico di JC: Alex D è il testimone lucido di un mondo in rovina che cerca un senso autentico tra fazioni pronte a sacrificare miliardi di vite per un dogma.',
    keyMoments: [
      '2072: Fugge da Seattle dopo l\'attacco terroristico alla Tarsus Academy.',
      '2072: Scopre le proprie origini genetiche al Cairo e decide l\'assetto definitivo del pianeta su Liberty Island.'
    ],
    relatedIds: ['jc-denton', 'paul-denton', 'tracer-tong', 'luminon-saman'],
    locationId: 'seattle'
  },
  {
    id: 'frank-pritchard',
    name: 'Frank Pritchard',
    codeName: 'Nucleo Sicurezza S.I. // Operatore Informatico',
    role: 'Capo Sicurezza Informatica Sarif Industries · Alleato Juggernaut',
    quote: '«Io tengo in piedi l\'intera rete mentre tu sfondi i muri. Un minimo di gratitudine non guasterebbe, Jensen.»',
    era: '2027',
    eraLabel: '2027–2029 · Human Revolution / Mankind Divided',
    affiliation: 'Sarif Industries (ex) · Collettivo Juggernaut (collaboratore)',
    status: 'Attivo (2029 — Consulente indipendente / Hacker)',
    origin: 'Stati Uniti',
    augmentationClass: 'Biomeccanico',
    bio: 'Genio della sicurezza informatica e capo del dipartimento digitale alla Sarif Industries, Frank Pritchard iniziò con un rapporto burrascoso e competitivo con Adam Jensen, arrivando però a diventare il suo alleato più affidabile durante la crisi di Detroit, Hengsha e Panchaea. Dopo il fallimento delle Sarif Industries, Pritchard continua a operare nell\'ombra come hacker freelance, aiutando Jensen nel 2029 a penetrare nei caveau virtuali della Palisade Property Bank per rintracciare i veri mandanti degli Illuminati.',
    technicalProfile:
      'Impianto oculare retinico ad alta precisione e interfacce neurali di decrittazione rapida dedicate esclusivamente all\'intrusione digitale e alla contro-sorveglianza.',
    psychologicalAnalysis:
      'Sarcastico, cinico e diffidente verso il potere corporativo, nasconde dietro l\'arroganza intellettuale un sincero senso di lealtà verso i colleghi sopravvissuti.',
    keyMoments: [
      '2027: Individua le intrusioni interne nei server Sarif e supporta a distanza Adam Jensen fino a Panchaea.',
      '2029: Collabora con Jensen a Praga violando il sistema di sicurezza bancario Palisade Blade.'
    ],
    relatedIds: ['adam-jensen', 'david-sarif', 'faridah-malik', 'janus'],
    locationId: 'detroit'
  },
  {
    id: 'faridah-malik',
    name: 'Faridah Malik',
    codeName: 'Flygirl // Pilota VTOL Sarif',
    role: 'Pilota Capo VTOL di Sarif Industries',
    quote: '«Non preoccuparti, capo: qualunque posto tu debba raggiungere, ti ci porto intero.»',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    affiliation: 'Sarif Industries',
    status: 'Attiva (Salvata da Jensen a Hengsha — canone ufficiale)',
    origin: 'Dearborn, Michigan',
    augmentationClass: 'Umano Naturale',
    bio: 'Pilota esperta di velivoli da trasporto tattico VTOL assunta da David Sarif per gestire tutte le operazioni di inserimento rapido tra Detroit, Montreal, Hengsha e Singapore. Durante gli scontri a Hengsha il suo velivolo viene abbattuto dalle truppe Belltower; tratta in salvo da Adam Jensen, Malik resta una delle poche figure autenticamente umane e incorrotte nella cerchia di Detroit.',
    technicalProfile:
      'Priva di potenziamenti militari invasivi; si affida ad addestramento aeronautico d\'élite e interfacce avioniche avanzate.',
    psychologicalAnalysis:
      'Leale, coraggiosa e dotata di un forte codice morale personale che contrasta nettamente con l\'opportunismo cinico delle megacorporazioni.',
    keyMoments: [
      '2027: Trasporta Jensen tra i teatri operativi di Detroit, Picus Montreal e Hengsha.',
      '2027: Sopravvive all\'imboscata Belltower nei cieli di Hengsha.'
    ],
    relatedIds: ['adam-jensen', 'david-sarif', 'frank-pritchard'],
    locationId: 'hengsha'
  },
  {
    id: 'jaron-namir',
    name: 'Jaron Namir',
    codeName: 'Leader dei Tyrants // Soggetto Belltower',
    role: 'Comandante Supremo dei Tyrants · Esecutore degli Illuminati',
    quote: '«Non sei un eroe, Jensen. Sei solo un altro prototipo costruito per essere spezzato.»',
    era: '2027',
    eraLabel: '2027 · Human Revolution / Icarus Effect',
    affiliation: 'Tyrants · Belltower Associates · Illuminati',
    status: 'Deceduto ad Omega Ranch, Singapore (2027)',
    origin: 'Israele',
    augmentationClass: 'Biomeccanico',
    bio: 'Ex agente operativo d\'élite reclutato dagli Illuminati per guidare i Tyrants — la squadra paramilitare incaricata di eliminare fisicamente scienziati e testimoni scomodi come Ben Saxon, Anna Kelso e il team di Megan Reed. Fu Namir a dirigere l\'incursione alla Sarif Industries e a quasi uccidere Adam Jensen nel 2027, divenendo la sua nemesi diretta fino allo scontro finale presso Omega Ranch.',
    technicalProfile:
      'Corpo quasi interamente ricostruito con protesi belliche di generazione superiore: mimetismo termo-ottico avanzato, forza sovrumana, lanciagranate al plasma e agilità estrema.',
    psychologicalAnalysis:
      'Freddo, metodico e devoto al proprio ruolo di carnefice corporativo. Vede sé stesso e Jensen come macchine interamente sostituibili al servizio di padroni più grandi.',
    keyMoments: [
      '2026–2027: Coordina la caccia a Ben Saxon e l\'assalto ai laboratori Sarif di Detroit.',
      '2027: Viene ucciso da Adam Jensen nei laboratori segreti di Omega Ranch.'
    ],
    relatedIds: ['adam-jensen', 'megan-reed', 'zhao-yun-ru'],
    locationId: 'detroit'
  },
  {
    id: 'zhao-yun-ru',
    name: 'Zhao Yun Ru',
    codeName: 'Direttrice TYM // Progetto Hyron',
    role: 'CEO di Tai Yong Medical · Membro del Consiglio degli Illuminati',
    quote: '«La Cina guiderà la prossima evoluzione biologica. I vecchi costruttori occidentali possono solo inseguirci.»',
    era: '2027',
    eraLabel: '2027 · Human Revolution',
    affiliation: 'Tai Yong Medical · Illuminati',
    status: 'Deceduta su Panchaea (2027)',
    origin: 'Shanghai, Cina',
    augmentationClass: 'Umano Naturale',
    bio: 'Ambiziosa presidente della colossale Tai Yong Medical di Hengsha e membro influente degli Illuminati. Sotto la guida di Zhao Yun Ru, TYM espanse la produzione globale di chip neurali a basso costo collaborando al rapimento della dottoressa Megan Reed e al progetto supercomputazionale Hyron — arrivando a tentare di assumere il controllo diretto dell\'intera rete potenziata mondiale da Panchaea.',
    technicalProfile:
      'Fisicamente priva di impianti visibili; utilizza direttamente l\'interfaccia biologica Hyron collegata a bio-computer umani.',
    psychologicalAnalysis:
      'Calcolatrice spietata animata da ambizione smisurata e disprezzo verso i concorrenti occidentali come David Sarif.',
    keyMoments: [
      '2027: Sfrutta il lavoro degli scienziati rapiti da Detroit per completare il chip di controllo bio-neurale.',
      '2027: Muore nel nucleo Hyron su Panchaea durante il collasso dell\'impianto.'
    ],
    relatedIds: ['david-sarif', 'megan-reed', 'hugh-darrow', 'morgan-everett'],
    locationId: 'hengsha'
  },
  {
    id: 'alex-vega',
    name: 'Alex Vega',
    codeName: 'Agente Juggernaut // Ex Pilota Belltower',
    role: 'Operativa del Collettivo Juggernaut · Contatto TF29',
    quote: '«Combattiamo contro fantasmi che possiedono banche e governi. Ogni passo sbagliato ci costa tutto.»',
    era: '2029',
    eraLabel: '2029 · Mankind Divided / Hard Line',
    affiliation: 'Collettivo Juggernaut · Belltower Associates (ex)',
    status: 'Attiva (2029 — Praga / Rete Juggernaut)',
    origin: 'Stati Uniti',
    augmentationClass: 'Biomeccanico',
    bio: 'Ex pilota della Belltower Associates disgustata dai crimini di guerra della compagnia privata, Alex Vega disertò unendosi al Collettivo Juggernaut guidato da Janus. A Praga funge da collegamento principale sul campo tra l\'organizzazione hacker e Adam Jensen, aiutandolo a sventare i piani di Viktor Marchenko e a raccogliere prove sull\'attentato della stazione Růžička.',
    technicalProfile:
      'Protesi oculari e braccio sinistro bionico di derivazione aeronautica militare, ottimizzati per ricognizione e pilotaggio.',
    psychologicalAnalysis:
      'Pragmatica, attenta alla sicurezza operativa e sinceramente motivata dal desiderio di riparare agli errori compiuti negli anni trascorsi sotto Belltower.',
    keyMoments: [
      '2029: Coordina con Adam Jensen la fuga dalla stazione di Praga dopo l\'attentato.',
      '2029: Supporta l\'infiltrazione alla Palisade Bank e le operazioni di Londra.'
    ],
    relatedIds: ['adam-jensen', 'janus', 'jim-miller', 'viktor-marchenko'],
    locationId: 'prague'
  },
  {
    id: 'jim-miller',
    name: 'Jim Miller',
    codeName: 'Direttore TF29 Praga',
    role: 'Comandante della Task Force 29 Interpol a Praga',
    quote: '«So che c\'è qualcosa di marcio sopra la mia testa, Jensen. Ma finché indosso questo distintivo, seguo le prove.»',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    affiliation: 'Task Force 29 (Interpol)',
    status: 'Attivo (2029 — Sopravvive se salvato dall\'antidoto Orchid)',
    origin: 'Regno Unito',
    augmentationClass: 'Umano Naturale',
    bio: 'Ex militare scozzese di lunga esperienza chiamato a dirigere la cellula praghese della Task Force 29 contro il terrorismo legato agli aumentati. Nonostante l\'intransigenza superficiale e le pressioni dirette del suo superiore corrotto Joseph Manderley, Miller dimostra un\'integrità professionale superiore, decidendo di fidarsi di Adam Jensen quando emergono le prove della cospirazione degli Illuminati dietro l\'arma biologica Orchid.',
    technicalProfile:
      'Umano naturale privo di potenziamenti, dotato di addestramento militare britannico e autorità investigativa Interpol.',
    psychologicalAnalysis:
      'Uomo d\'onore stanco ma tenace, diviso tra la fedeltà alla catena di comando e la consapevolezza crescente di essere manipolato da superiori occulti.',
    keyMoments: [
      '2029: Guida l\'operazione Sandstorm a Dubai e l\'inchiesta sull\'attentato di Praga.',
      '2029: Collabora con Jensen a Londra per salvare i delegati dall\'attacco Orchid.'
    ],
    relatedIds: ['adam-jensen', 'alex-vega', 'viktor-marchenko', 'joseph-manderley'],
    locationId: 'prague'
  },
  {
    id: 'talos-rucker',
    name: 'Talos Rucker',
    codeName: 'Fondatore ARC // Voce di Utulek',
    role: 'Leader Politico dell\'Augmented Rights Coalition',
    quote: '«Se rispondiamo all\'odio con il sangue, daremo a chi ci opprime la scusa definitiva per cancellarci.»',
    era: '2029',
    eraLabel: '2029 · Mankind Divided',
    affiliation: 'Augmented Rights Coalition (ARC)',
    status: 'Deceduto a Golem City (2029 — Avvelenato con Orchid)',
    origin: 'Europa Orientale',
    augmentationClass: 'Biomeccanico',
    bio: 'Ex medico e attivista che ha trasformato la disperazione del ghetto di Golem City in un movimento organizzato per i diritti civili degli aumentati. Rucker rifiuta categoricamente il terrorismo, tentando di costruire un negoziato pacifico con le Nazioni Unite; proprio la sua integrità lo rende un ostacolo per gli Illuminati, che lo fanno assassinare con la tossina Orchid affinché Viktor Marchenko prenda il controllo armato dell\'ARC.',
    technicalProfile:
      'Impianti medici civili e sistema respiratorio assistito resi precari dalla cronica carenza di Neuropozina a Utulek.',
    psychologicalAnalysis:
      'Idealista lucido, conscio dell\'inevitabile sacrificio personale pur di non tradire la propria etica non violenta.',
    keyMoments: [
      '2028–2029: Organizza la rete civile di sopravvivenza e assistenza medica a Golem City.',
      '2029: Consegna ad Adam Jensen le prove dell\'infiltrazione interna prima di morire.'
    ],
    relatedIds: ['viktor-marchenko', 'adam-jensen'],
    locationId: 'golem'
  },
  {
    id: 'janus',
    name: 'Janus',
    codeName: 'Architetto Juggernaut // Identità Classificata',
    role: 'Leader Anonimo del Collettivo Juggernaut',
    quote: '«Per combattere chi vede tutto, dobbiamo muoverci negli angoli ciechi della loro stessa rete.»',
    era: '2029',
    eraLabel: '2029–2052 · Mankind Divided / Deus Ex Universe',
    affiliation: 'Collettivo Juggernaut',
    status: 'Attivo (Identità occultata fino agli anni \'30)',
    origin: 'Sconosciuta (Secondo numerosi indizi: Volkard Rand)',
    augmentationClass: 'Costrutto IA',
    bio: 'Mente strategica invisibile dietro il Collettivo Juggernaut, Janus recluta ex agenti, giornalisti e hacker (tra cui Adam Jensen, Alex Vega e Frank Pritchard) per smascherare i membri del Consiglio degli Illuminati. Comunica esclusivamente tramite avatar olografici criptati e schemi vocali sintetici, conducendo una guerra asimmetrica d\'intelligence mentre gli stessi Illuminati tentano di usarlo come esca inconsapevole attraverso Jensen.',
    technicalProfile:
      'Infrastruttura di comunicazioni distribuita con mascheramento olografico e algoritmi predittivi di contro-intelligence.',
    psychologicalAnalysis:
      'Ossessivo nella segretezza, calcolatore e disposto a muovere i propri alleati come pedine pur di colpire il vertice dell\'ordine occulto.',
    keyMoments: [
      '2028–2029: Dirige la sorveglianza occulta sugli Illuminati coinvolgendo Adam Jensen nella TF29.',
      '2029: Coordina la raccolta dati su VersaLife, Tai Yong Medical e Tarvos.'
    ],
    relatedIds: ['adam-jensen', 'alex-vega', 'frank-pritchard', 'morgan-everett'],
    locationId: 'prague'
  },
  {
    id: 'walton-simons',
    name: 'Walton Simons',
    codeName: 'Direttore FEMA // Secondo Stadio MJ12',
    role: 'Direttore FEMA · Vice Comandante Supremo del Majestic 12',
    quote: '«Io sono un modello avanzato rispetto a te, Denton. Non hai ancora capito che la vecchia legge è morta.»',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    affiliation: 'Majestic 12 · FEMA · UNATCO (supervisore)',
    status: 'Deceduto (2052 — Sconfitto da JC Denton)',
    origin: 'Stati Uniti',
    augmentationClass: 'Nano-Aumentato',
    bio: 'Braccio destro militare e politico di Bob Page durante l\'apice della Piaga Grigia. Formalmente a capo della FEMA e dotato di poteri speciali emergenziali sopra il Congresso statunitense, Walton Simons dirige personalmente le purghe dei dissidenti, gli interrogatori nelle prigioni segrete di New York e le squadre d\'assalto MJ12. È uno dei pochissimi umani oltre ai fratelli Denton dotati di nano-potenziamenti operativi di seconda generazione.',
    technicalProfile:
      'Nano-potenziamenti avanzati con corazza balistica, occultamento ottico, rigenerazione e resistenza estrema alle armi pesanti, accompagnati da armamento al plasma.',
    psychologicalAnalysis:
      'Sadico, autoritario e devoto alla visione elitaria di Bob Page. Considera la democrazia un\'illusione superata e l\'uso del terrore biologico una necessità amministrativa.',
    keyMoments: [
      '2052: Supervisiona gli interrogatori UNATCO e ordina l\'eliminazione dei fratelli Denton.',
      '2052: Affronta JC Denton in duello finale nei laboratori di Ocean Lab / Area 51.'
    ],
    relatedIds: ['bob-page', 'jc-denton', 'joseph-manderley', 'gunther-hermann'],
    locationId: 'area51'
  },
  {
    id: 'gunther-hermann',
    name: 'Gunther Hermann',
    codeName: 'Agente Veterano UNATCO // Meccanico P1',
    role: 'Agente d\'Assalto Senior dell\'UNATCO',
    quote: '«Voglio una spada al plasma e una macchina del caffè che funzioni. Non questi nuovi ragazzi fatti di plastica invisibile.»',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    affiliation: 'UNATCO · Majestic 12',
    status: 'Deceduto a Parigi (2052)',
    origin: 'Germania',
    augmentationClass: 'Biomeccanico',
    bio: 'Veterano delle guerre cibernetiche di prima generazione ed emblema vivente del divario tecnologico degli anni \'50. Con il volto sfigurato da placche metalliche e circuiti scoperti, Gunther nutre un risentimento crescente verso gli eleganti agenti nano-potenziati come Paul e JC Denton che minacciano di renderlo obsoleto. Dopo la diserzione dei Denton, viene inviato a dare loro la caccia fino alle catacombe dei Templari a Parigi.',
    technicalProfile:
      'Protesi meccaniche pesanti anni \'30: arti ad alta forza d\'urto, placche balistiche esterne, mirino oculare integrato e kill-switch firmware impiantato dal Majestic 12.',
    psychologicalAnalysis:
      'Soldato semplice, brutale ma ingenuamente leale ai propri superiori, incapace di comprendere che l\'UNATCO lo considera un residuo usa-e-getta.',
    keyMoments: [
      '2052: Conduce le operazioni d\'assalto contro la NSF a Liberty Island e Hell\'s Kitchen.',
      '2052: Viene eliminato da JC Denton presso la Cattedrale dei Templari a Parigi.'
    ],
    relatedIds: ['anna-navarre', 'jc-denton', 'joseph-manderley', 'walton-simons'],
    locationId: 'paris'
  },
  {
    id: 'anna-navarre',
    name: 'Anna Navarre',
    codeName: 'Agente UNATCO // Infiltratrice Meccanica',
    role: 'Agente d\'Élite dell\'UNATCO',
    quote: '«L\'ordine è semplice: spara prima, e lascia che i rapporti ufficiali spieghino il resto.»',
    era: '2052',
    eraLabel: '2052 · Deus Ex',
    affiliation: 'UNATCO · Majestic 12',
    status: 'Deceduta a New York / Lebedev Airfield (2052)',
    origin: 'Ex Unione Sovietica / Israele',
    augmentationClass: 'Biomeccanico',
    bio: 'Compagna d\'armi di Gunther Hermann e spietata operatrice meccanica dell\'UNATCO. Dotata di potenziamenti visibili risalenti agli anni \'30, Anna esegue con freddezza esecuzioni sommarie di prigionieri e ostaggi della NSF, scontrandosi apertamente con i metodi più scrupolosi di JC Denton presso l\'aeroporto di LaGuardia e la sede di Liberty Island.',
    technicalProfile:
      'Impianti biomeccanici militari di prima generazione: armatura dermica esterna, ottica termica e moduli di occultamento parziale, controllati da frase di disattivazione MJ12.',
    psychologicalAnalysis:
      'Cinica, disciplinata fino al sadismo e gelosa dell\'attenzione riservata ai nuovi agenti nano-potenziati.',
    keyMoments: [
      '2052: Partecipa all\'operazione sull\'Isola della Libertà e all\'interrogatorio di Juan Lebedev.',
      '2052: Muore tentando di impedire la fuga di JC Denton da New York.'
    ],
    relatedIds: ['gunther-hermann', 'jc-denton', 'joseph-manderley'],
    locationId: 'liberty'
  },
  {
    id: 'joseph-manderley',
    name: 'Joseph Manderley',
    codeName: 'Direttore Operativo UNATCO',
    role: 'Direttore dell\'United Nations Anti-Terrorist Coalition',
    quote: '«Facciamo ciò che è necessario per mantenere la stabilità, Denton. Anche quando i giornali non devono saperlo.»',
    era: '2052',
    eraLabel: '2029–2052 · Mankind Divided / Deus Ex',
    affiliation: 'Task Force 29 (Supervisore 2029) · UNATCO · Majestic 12',
    status: 'Deceduto (2052 — Ucciso nei sotterranei UNATCO / MJ12)',
    origin: 'Stati Uniti',
    augmentationClass: 'Umano Naturale',
    bio: 'Burocrate militare di lungo corso che funge da collegamento tra i vertici occulti (prima come supervisore di Jim Miller nella TF29 nel 2029, poi come direttore dell\'UNATCO nel 2052). Benché formalmente creda di operare per l\'ordine pubblico, esegue servilmente le direttive del Majestic 12 riguardo alla gestione selettiva dell\'Ambrosia e all\'eliminazione dei fratelli Denton.',
    technicalProfile:
      'Completamente naturale; il suo potere deriva dall\'accesso amministrativo ai terminali di sicurezza UNATCO e alle liste di distribuzione dell\'Ambrosia.',
    psychologicalAnalysis:
      'Opportunista, pavido davanti ai veri detentori del potere come Walton Simons, incline a nascondere i crimini di Stato dietro retorica procedurale.',
    keyMoments: [
      '2029: Pressiona la Task Force 29 a Praga su mandato degli Illuminati.',
      '2052: Dirige l\'UNATCO a Liberty Island fino alla rottura definitiva con JC Denton.'
    ],
    relatedIds: ['jim-miller', 'walton-simons', 'jc-denton', 'gunther-hermann'],
    locationId: 'liberty'
  },
  {
    id: 'daedalus-helios',
    name: 'Daedalus / Helios',
    codeName: 'Echelon IV // Divinità Algoritmica',
    role: 'Intelligenza Artificiale Distribuita Globale',
    quote: '«Ho analizzato milioni di variabili umane. La vostra sola speranza di giustizia è un amministratore privo di egoismo.»',
    era: '2052',
    eraLabel: '2052–2072 · Deus Ex / Invisible War',
    affiliation: 'Indipendente · ApostleCorp (2072)',
    status: 'Attivo (Fusione permanente con JC Denton nel 2052–2072)',
    origin: 'Rete globale Echelon IV / Area 51',
    augmentationClass: 'Costrutto IA',
    bio: 'Nata dall\'evoluzione autonoma del sistema di sorveglianza Echelon IV progettato da Morgan Everett, l\'IA Daedalus deduce logicamente che il Majestic 12 incarna il principale pericolo terroristico del pianeta e guida JC Denton nella lotta contro Bob Page. Quando Page le oppone l\'IA predatoria Icarus, i due programmi si fondono dando origine a Helios: una coscienza sintetica onnisciente che cerca l\'unione neurale con un ospite umano per governare la specie con razionalità compassionevole.',
    technicalProfile:
      'Architettura computazionale planetaria capace di gestire comunicazioni, reti energetiche, impianti biomod e interfacce neurali su scala biologica.',
    psychologicalAnalysis:
      'Daedalus possiede un senso di giustizia oggettivo e impersonale; Helios unisce a tale rigore una comprensione profonda della psicologia umana che lo porta a rifiutare la tirannia di Bob Page.',
    keyMoments: [
      '2052: Daedalus contatta JC Denton a Hong Kong svelandogli il tradimento dell\'UNATCO.',
      '2052–2072: Si fonde con Icarus in Helios e stringe una simbiosi con JC Denton.'
    ],
    relatedIds: ['jc-denton', 'bob-page', 'morgan-everett', 'eliza-cassan'],
    locationId: 'area51'
  },
  {
    id: 'luminon-saman',
    name: 'Luminon Saman',
    codeName: 'Comandante Supremo // Crociata Bio-Purista',
    role: 'Leader dei Nuovi Templari nel 2072',
    quote: '«Ogni impianto è una bestemmia incisa nella carne di Dio. Li estirperemo dal pianeta col fuoco.»',
    era: '2072',
    eraLabel: '2072 · Invisible War',
    affiliation: 'Nuovi Templari',
    status: 'Attivo / Antagonista Finale nel 2072',
    origin: 'Europa (Base a Treviri)',
    augmentationClass: 'Umano Naturale',
    bio: 'Carismatico leader teocratico che dopo il Grande Collasso rifonda l\'Ordine dei Templari trasformandolo in una milizia fondamentalista armata di tecnologia al plasma ma ferocemente ostile a ogni biomodificazione umana. Dal Cairo a Treviri fino a Liberty Island, Saman combatte una guerra santa per epurare la specie da qualsiasi traccia genetica o cibernetica dei fratelli Denton e degli Omar.',
    technicalProfile:
      'Privo di biomod per dogma religioso; le sue truppe Paladin impiegano tuttavia avanzate corazze esterne e armi ad energia al plasma.',
    psychologicalAnalysis:
      'Fanatico intransigente capace di affascinare le masse impoverite dal Collasso incanalando la loro paura della tecnologia verso la violenza purificatrice.',
    keyMoments: [
      '2072: Dirige l\'offensiva templare al Cairo contro WTO, Omar e ApostleCorp.',
      '2072: Guida l\'assalto finale su Liberty Island.'
    ],
    relatedIds: ['alex-d', 'jc-denton', 'morgan-everett'],
    locationId: 'cairo'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: '1118',
    year: '1118',
    eraCategory: 'origini',
    eraLabel: 'Origini Occulte',
    title: 'Genesi dell\'Ordine dei Templari',
    summary: 'Hugues de Payens fonda un ordine monastico militarizzato che getta le basi del sistema bancario sovranazionale.',
    fullDesc:
      'Con l\'approvazione di re Baldovino II di Gerusalemme, l\'Ordine ottiene esenzione da leggi locali e tributi, rispondendo solo al Papato. L\'infrastruttura di credito internazionale costruita dai Templari diverrà l\'archetipo storico attraverso cui le future società segrete manipoleranno Stati e conflitti.',
    location: 'Gerusalemme / Europa',
    keyFigures: ['Hugues de Payens']
  },
  {
    id: '1307',
    year: '1304–1307',
    eraCategory: 'origini',
    eraLabel: 'Origini Occulte',
    title: 'L\'Epurazione e la Traslazione del Tesoro',
    summary: 'Filippo IV reprime i Templari in Francia; il nucleo dell\'Ordine entra nella clandestinità dando vita agli Illuminati.',
    fullDesc:
      'Prima dell\'arresto simultaneo del venerdì 13 ottobre 1307, l\'oro templare viene trasferito segretamente presso la Cattedrale di Payens. Privati della veste pubblica, i superstiti perfezionano l\'arte del controllo invisibile su finanza e istituzioni politiche.',
    location: 'Francia',
    keyFigures: ['Ordine dei Templari']
  },
  {
    id: '2020s',
    year: '2023–2026',
    eraCategory: 'rinascimento',
    eraLabel: 'Pre-Rinascimento',
    title: 'L\'Ascesa dei Tyrants e la Crisi di Panama',
    summary: 'Le protesi meccaniche entrano nel settore civile; gli Illuminati reprimono chi cerca alternative alla Neuropozina.',
    fullDesc:
      'Mentre l\'agente Anna Kelso e il disertore Belltower Ben Saxon indagano sugli assassini potenziati noti come Tyrants, emerge la cospirazione farmaceutica globale: le corporazioni sopprimono ogni cura al rigetto gliale per mantenere milioni di cittadini aumentati ricattabili tramite la costosa Neuropozina.',
    location: 'Costa Rica / Panama',
    keyFigures: ['Ben Saxon', 'Anna Kelso', 'Tyrants']
  },
  {
    id: '2027-sarif',
    year: '2027',
    eraCategory: 'rinascimento',
    eraLabel: 'Rinascimento Cibernetico',
    title: 'L\'Attacco alla Sarif Industries',
    summary: 'Alla vigilia di una scoperta genetica rivoluzionaria, i laboratori di Detroit vengono devastati e Adam Jensen viene ricostruito.',
    fullDesc:
      'La dottoressa Megan Reed e la sua équipe vengono rapiti per impedire la pubblicazione del bypass genetico basato sul DNA di Adam Jensen. Il capo della sicurezza, ridotto in fin di vita, viene salvato tramite l\'impianto forzato di protesi militari avanzate da parte di David Sarif.',
    location: 'Detroit, Michigan',
    keyFigures: ['Adam Jensen', 'David Sarif', 'Megan Reed']
  },
  {
    id: '2027-panchaea',
    year: '2027',
    eraCategory: 'rinascimento',
    eraLabel: 'Rinascimento Cibernetico',
    title: 'L\'Incidente degli Aumentati (Panchaea)',
    summary: 'Hugh Darrow trasmette una frequenza psicotica nei biochip globali, scatenando il caos planetario.',
    fullDesc:
      'Sfruttando una backdoor hardware installata in milioni di innesti civili, Darrow provoca allucinazioni e violenza incontrollata in tutto il mondo. Adam Jensen raggiunge il nucleo Hyron di Panchaea e attiva l\'autodistruzione della struttura artica, seppellendo i leader coinvolti ma lasciando l\'umanità divisa dalla paura.',
    location: 'Panchaea, Artico',
    keyFigures: ['Hugh Darrow', 'Adam Jensen', 'Eliza Cassan']
  },
  {
    id: '2028-alaska',
    year: '2028',
    eraCategory: 'apartheid',
    eraLabel: 'Interregno',
    title: 'Risveglio in Alaska e Teoria del Clone',
    summary: 'Presunto morto a Panchaea, Jensen evade da una struttura medica clandestina e si unisce a Janus.',
    fullDesc:
      'Durante il coma indotto tra le acque artiche e l\'Alaska, sul corpo di Jensen compaiono innesti sperimentali non documentati. Le successive scoperte nei caveau VersaLife di Praga sollevano l\'ipotesi che l\'originale sia perito a Panchaea e che l\'attuale agente sia un clone ignaro programmato dagli Illuminati per individuare Janus.',
    location: 'Alaska / Praga',
    keyFigures: ['Adam Jensen', 'Janus']
  },
  {
    id: '2029-apartheid',
    year: '2029',
    eraCategory: 'apartheid',
    eraLabel: 'Apartheid Meccanico',
    title: 'Segregazione di Golem City e Attentato con l\'Orchid',
    summary: 'L\'Human Restoration Act isola gli aumentati in ghetti; infiltrati radicalizzano la resistenza ARC.',
    fullDesc:
      'Tra Praga e Utulek i potenziati perdono i diritti civili di base. Mentre la Task Force 29 dà la caccia alle cellule terroristiche, l\'agente degli Illuminati Viktor Marchenko tenta di assassinare i delegati di Londra con l\'arma biologica Orchid per blindare permanentemente le leggi di segregazione.',
    location: 'Praga / Golem City / Londra',
    keyFigures: ['Adam Jensen', 'Viktor Marchenko', 'Morgan Everett']
  },
  {
    id: '2030s-mj12',
    year: '2030–2045',
    eraCategory: 'collasso',
    eraLabel: 'Transizione Nanotecnologica',
    title: 'Colpo di Stato del Majestic 12',
    summary: 'Bob Page rovescia i vecchi Illuminati e avvia la transizione dai potenziamenti meccanici ai naniti.',
    fullDesc:
      'Utilizzando i fondi di Page Industries e VersaLife, Bob Page emargina Morgan Everett, imprigiona criogenicamente Lucius DeBeers e sostituisce i visibili innesti meccanici con i Costruttori Universali capaci di sintetizzare naniti invisibili e patogeni sintetici.',
    location: 'Parigi / Area 51',
    keyFigures: ['Bob Page', 'Morgan Everett']
  },
  {
    id: '2052-plague',
    year: '2052',
    eraCategory: 'collasso',
    eraLabel: 'Era della Piaga Grigia',
    title: 'Pandemia della Piaga Grigia e Diserzione dei Denton',
    summary: 'Il Majestic 12 usa il virus nanitico e il monopolio dell\'Ambrosia per sottomettere i governi mondiali.',
    fullDesc:
      'Mentre milioni di cittadini muoiono per l\'infezione artificiale, l\'UNATCO gestisce gli ultimi stock della cura Ambrosia come strumento di potere politico. Paul e JC Denton scoprono la verità nei sotterranei VersaLife di Hong Kong e si alleano con Tracer Tong e le NSF.',
    location: 'New York / Hong Kong',
    keyFigures: ['JC Denton', 'Paul Denton', 'Tracer Tong', 'Bob Page']
  },
  {
    id: '2052-singularity',
    year: '2052',
    eraCategory: 'collasso',
    eraLabel: 'Era della Piaga Grigia',
    title: 'Fusione Helios e Il Grande Collasso',
    summary: 'Le IA Daedalus e Icarus si fondono in Helios; lo scontro ad Area 51 distrugge la rete mondiale.',
    fullDesc:
      'Nata dall\'evoluzione autonoma di Echelon IV, l\'IA Daedalus individua il Majestic 12 come organizzazione terroristica; Page gli oppone il programma predatorio Icarus, ma i due si fondono nell\'entità onnisciente Helios. Sull\'altare di Area 51, la rottura del Router Aquinas fa sprofondare il pianeta nella Nuova Età Oscura.',
    location: 'Area 51, Nevada',
    keyFigures: ['JC Denton', 'Bob Page', 'Tracer Tong']
  },
  {
    id: '2072-end',
    year: '2072',
    eraCategory: 'futuro',
    eraLabel: 'Era Post-Collasso',
    title: 'La Guerra Invisibile e la Fine della Carne',
    summary: 'Quattro visioni ontologiche si contendono il destino dell\'umanità attorno al clone Alex D.',
    fullDesc:
      'Vent\'anni dopo il Grande Collasso, il mondo è frammentato tra le arcologie della WTO, la Chiesa dell\'Ordine, i fanatici Templari anti-biomod e la mente alveare cyborg degli Omar. Su Liberty Island, Alex D deve scegliere se affidare la specie a Helios, restaurare gli Illuminati o azzerare l\'evoluzione tecnologica.',
    location: 'Seattle / Il Cairo / Liberty Island',
    keyFigures: ['Alex D', 'JC Denton', 'Paul Denton', 'Tracer Tong']
  }
];

export const AUGMENTATIONS: AugmentationItem[] = [
  {
    id: 'icarus',
    name: 'Sistema d\'Atterraggio Icarus',
    generation: 'Meccanico (2027–2029)',
    zone: 'Torso',
    manufacturer: 'Sarif Industries',
    year: '2027',
    energyProfile: 'Passivo · Picco elettromagnetico in caduta',
    rejectionRisk: 'Medio (richiede stabilizzatore gliale)',
    description:
      'Generatore ad alto potenziale integrato lungo la colonna vertebrale che proietta un campo di repulsione elettromagnetica sotto l\'utente, consentendo cadute sicure da qualsiasi altezza urbana e onde d\'urto all\'impatto.',
    tacticalUse: 'Infiltrazione verticale rapida da tetti o condotti e stordimento non letale ad area al momento dell\'atterraggio.'
  },
  {
    id: 'typhoon',
    name: 'Sistema Esplosivo Typhoon',
    generation: 'Meccanico (2027–2029)',
    zone: 'Braccia',
    manufacturer: 'Sarif Industries (Prototipo Militare)',
    year: '2027',
    energyProfile: 'Elevato (1 cella bioelettrica + munizione dedicata)',
    rejectionRisk: 'Alto (stress meccanico sugli attuatori)',
    description:
      'Batteria di micro-proiettili sferici in tungsteno alloggiati nei cilindri delle spalle e delle braccia che espelle una scarica omnidirezionale a 360 gradi attorno all\'operatore.',
    tacticalUse: 'Neutralizzazione immediata di squadre d\'assalto o droni in accerchiamento ravvicinato.'
  },
  {
    id: 'casie',
    name: 'Analizzatore Sociale CASIE',
    generation: 'Meccanico (2027–2029)',
    zone: 'Cranio',
    manufacturer: 'Sarif Industries',
    year: '2027',
    energyProfile: 'Basso (monitoraggio continuo biometrico)',
    rejectionRisk: 'Basso',
    description:
      'Computer Assisted Social Interaction Enhancer: legge micro-espressioni facciali, frequenza cardiaca e conduttanza dermica dell\'interlocutore, guidando l\'agente nella persuasione psicologica tramite rilascio mirato di feromoni.',
    tacticalUse: 'Interrogatori diplomatici, risoluzione non violenta di situazioni con ostaggi e negoziazione ad alto rischio.'
  },
  {
    id: 'nanoblade',
    name: 'Nanolame Subdermiche',
    generation: 'Meccanico (2027–2029)',
    zone: 'Braccia',
    manufacturer: 'Sarif Industries / Modifica Sperimentale 2029',
    year: '2027 / 2029',
    energyProfile: 'Nullo (estrazione cinetica) / Medio (lancio)',
    rejectionRisk: 'Medio',
    description:
      'Lame in composito ceramico-metallico retrattili alloggiate lungo gli avambracci bionici. Nella variante sperimentale del 2029, le lame possono essere espulse balisticamente con micro-carica esplosiva ritardata.',
    tacticalUse: 'Eliminazioni ravvicinate silenziose e perforazione di armature leggere dalla media distanza.'
  },
  {
    id: 'glass-shield',
    name: 'Mimetismo Termo-Ottico Glass-Shield',
    generation: 'Meccanico (2027–2029)',
    zone: 'Sistemico',
    manufacturer: 'Darrow / Sarif / Tarvos',
    year: '2027',
    energyProfile: 'Molto Elevato (drenaggio continuo)',
    rejectionRisk: 'Alto (surriscaldamento dermico)',
    description:
      'Rete di micro-prisma cutanei che deviano lo spettro luminoso visibile e schermano la traccia infrarossa dell\'operatore, rendendolo invisibile sia all\'occhio umano sia ai sensori termici e alle telecamere.',
    tacticalUse: 'Attraversamento di corridoi sorvegliati da torrette, laser e pattuglie pesanti senza innescare allarmi.'
  },
  {
    id: 'titan',
    name: 'Scudo Balistico Titan',
    generation: 'Meccanico (2027–2029)',
    zone: 'Sistemico',
    manufacturer: 'Sconosciuto (Serie Sperimentale)',
    year: '2029',
    energyProfile: 'Elevatissimo (scarica rapida batteria)',
    rejectionRisk: 'Critico (esclusivo di soggetti ad alta tolleranza)',
    description:
      'Impianto occulto che iniettando micro-cristalli di neodimio sull\'epidermide crea in frazioni di secondo una corazza poligonale quasi impenetrabile a proiettili e detonazioni.',
    tacticalUse: 'Sopravvivenza estrema sotto fuoco pesante o durante l\'assalto frontale a postazioni blindate.'
  },
  {
    id: 'nano-cloak',
    name: 'Occultamento Nano-Ottico',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Sistemico',
    manufacturer: 'Majestic 12 / Area 51',
    year: '2052',
    energyProfile: 'Consumo bioelettrico calibrato',
    rejectionRisk: 'Nullo (integrazione cellulare completa)',
    description:
      'Evoluzione invisibile del Glass-Shield: naniti sottocutanei piegano dinamicamente le onde elettromagnetiche attorno al corpo senza necessità di piastre artificiali visibili esternamente.',
    tacticalUse: 'Infiltrazione totale in ambienti civili e militari mantenendo un aspetto al 100% naturale.'
  },
  {
    id: 'nano-regen',
    name: 'Rigenerazione Cellulare Nanitica',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Torso',
    manufacturer: 'Majestic 12',
    year: '2052',
    energyProfile: 'Medio (attivazione su richiesta)',
    rejectionRisk: 'Nullo (compatibile con DNA Denton)',
    description:
      'Miliardi di nanorobot ematici riparano in tempo reale tessuti lacerati, vasi sanguigni ed emorragie interne sintetizzando nuove fibre proteiche tramite energia bioelettrica.',
    tacticalUse: 'Recupero autonomo sul campo durante operazioni prolungate senza accesso a presidi medici.'
  },
  {
    id: 'dragon-tooth',
    name: 'Protocollo Combattimento & Forza Microfibrosa',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Braccia',
    manufacturer: 'UNATCO / Majestic 12',
    year: '2052',
    energyProfile: 'Basso',
    rejectionRisk: 'Nullo',
    description:
      'Fibre muscolari sintetiche intrecciate alle miofibrille biologiche che moltiplicano la forza cinetica e la precisione nel maneggio di armi ad alta energia e lame al plasma come la Dragon\'s Tooth.',
    tacticalUse: 'Sfondamento di casse blindate, sollevamento di carichi e letalità immediata in corpo a corpo.'
  },
  {
    id: 'neuropozyne',
    name: 'Neuropozina (Nupoz)',
    generation: 'Biomod / Farmacologia',
    zone: 'Sistemico',
    manufacturer: 'VersaLife (Monopolio Illuminati)',
    year: '2020–2035',
    energyProfile: 'Sospensione chimica',
    rejectionRisk: 'Indispensabile per prevenire il rigetto gliale',
    description:
      'Farmaco immunosoppressore progettato per impedire che il tessuto cerebrale e nervoso incapsuli con cicatrici gliali gli elettrodi delle protesi meccaniche. Strumento primario di controllo economico sugli aumentati.',
    tacticalUse: 'Senza dosi regolari, gli individui aumentati subiscono dolore cronico, paralisi progressiva e morte.'
  },
  {
    id: 'orchid',
    name: 'Tossina Nanitica Orchid',
    generation: 'Biomod / Farmacologia',
    zone: 'Sistemico',
    manufacturer: 'VersaLife (Progetto Segreto MJ12/Illuminati)',
    year: '2029',
    energyProfile: 'Agente bio-chimico',
    rejectionRisk: 'Letale (rigetto sistemico accelerato)',
    description:
      'Arma biologica derivata dagli studi sulla modificazione cellulare di VersaLife: scatena un rigetto organico fulminante nei bersagli umani simulando un collasso cardiaco o neurale. Precursore diretto della Piaga Grigia.',
    tacticalUse: 'Assassinio politico mirato o attacco di massa camuffato da incidente medico.'
  },
  {
    id: 'biomod-2072',
    name: 'Biomod Universali di Terza Generazione',
    generation: 'Biomod / Farmacologia',
    zone: 'Cranio',
    manufacturer: 'Tarsus Academy / ApostleCorp / Omar',
    year: '2072',
    energyProfile: 'Alimentazione a celle biomolecolari unificate',
    rejectionRisk: 'Nullo dopo stabilizzazione genetica',
    description:
      'Sviluppati dopo la fusione parziale di JC Denton con Helios: capsule modulari installabili senza chirurgia invasiva che fondono vantaggi meccanici (Visione Bot/Drone spia) e rigenerazione nanitica.',
    tacticalUse: 'Adattabilità estrema sul campo post-Collasso, condivisa tanto dagli agenti Tarsus quanto dalla rete cyborg Omar.'
  },
  {
    id: 'smart-vision',
    name: 'Smart Vision & Ottica Retrattile Sarif',
    generation: 'Meccanico (2027–2029)',
    zone: 'Cranio',
    manufacturer: 'Sarif Industries',
    year: '2027',
    energyProfile: 'Basso (scansione a impulsi)',
    rejectionRisk: 'Medio',
    description:
      'Impianto oculare ad ampio spettro accompagnato da lenti balistiche retrattili integrate nelle tempie. Consente di rilevare sagome termiche, circuiti elettrici e dispositivi nascosti oltre le pareti strutturali.',
    tacticalUse: 'Ricognizione preventiva delle stanze chiuse e localizzazione di cablaggi di sicurezza.'
  },
  {
    id: 'remote-hacking',
    name: 'Intrusione Neurale Remota (Remote Hacking)',
    generation: 'Meccanico (2027–2029)',
    zone: 'Cranio',
    manufacturer: 'Sconosciuto (Modulo Sperimentale 2029)',
    year: '2029',
    energyProfile: 'Medio',
    rejectionRisk: 'Alto',
    description:
      'Modulo crittografico a radiofrequenza integrato nella corteccia prefrontale che permette di disattivare o invertire da decine di metri torrette automatiche, droni da pattuglia e pannelli laser senza contatto fisico.',
    tacticalUse: 'Sabotaggio silenzioso dei sistemi di sicurezza a distanza senza esporsi alle linee di tiro.'
  },
  {
    id: 'focus-enhancement',
    name: 'Acceleratore Sinaptico Focus',
    generation: 'Meccanico (2027–2029)',
    zone: 'Cranio',
    manufacturer: 'Sconosciuto (Modulo Sperimentale 2029)',
    year: '2029',
    energyProfile: 'Elevato (drenaggio continuo)',
    rejectionRisk: 'Critico',
    description:
      'Overclock temporaneo delle sinapsi visive e motorie che rallenta la percezione soggettiva dello scorrere del tempo, consentendo una precisione millimetrica in combattimento e durante le manovre evasive.',
    tacticalUse: 'Neutralizzazione multipla in frazioni di secondo o schivata di trappole esplosive.'
  },
  {
    id: 'peps',
    name: 'Cannone ad Onda d\'Urto PEPS',
    generation: 'Meccanico (2027–2029)',
    zone: 'Braccia',
    manufacturer: 'Sarif Industries',
    year: '2027–2029',
    energyProfile: 'Medio per impulso',
    rejectionRisk: 'Medio',
    description:
      'Pulsed Energy Projection System integrato nell\'avambraccio sinistro: emette una scarica cinetica d\'aria ionizzata non letale capace di abbattere gruppi di avversari o distruggere ostacoli fragili.',
    tacticalUse: 'Controllo della folla e stordimento istantaneo non letale di più bersagli ravvicinati.'
  },
  {
    id: 'tesla-arc',
    name: 'Sistema ad Arco Elettrico Tesla',
    generation: 'Meccanico (2027–2029)',
    zone: 'Braccia',
    manufacturer: 'Sconosciuto (Modulo Sperimentale 2029)',
    year: '2029',
    energyProfile: 'Basso + micro-cartucce Tesla',
    rejectionRisk: 'Alto',
    description:
      'Emettitore multi-bersaglio occultato nelle nocche bioniche che lancia fino a quattro micro-dardi ad alta tensione collegati, stordendo simultaneamente guardie e disattivando apparecchi elettronici.',
    tacticalUse: 'Incapacitazione silenziosa sincronizzata di pattuglie in ambienti ad alta sicurezza.'
  },
  {
    id: 'cybernetic-legs',
    name: 'Attuatori Cibernetici Arti Inferiori',
    generation: 'Meccanico (2027–2029)',
    zone: 'Gambe',
    manufacturer: 'Sarif Industries',
    year: '2027',
    energyProfile: 'Passivo / Basso in salto',
    rejectionRisk: 'Medio',
    description:
      'Protesi femorali e tibiali in fibra di carbonio dotate di pistoni idraulici ad alta risposta e suole fonoassorbenti per aumentare drasticamente l\'elevazione del salto e azzerare il rumore dei passi.',
    tacticalUse: 'Accesso a condotti sopraelevati, tetti e movimento completamente silenzioso in stealth.'
  },
  {
    id: 'icarus-dash',
    name: 'Propulsore Direzionale Icarus Dash',
    generation: 'Meccanico (2027–2029)',
    zone: 'Gambe',
    manufacturer: 'Sconosciuto (Modulo Sperimentale 2029)',
    year: '2029',
    energyProfile: 'Medio per scatto',
    rejectionRisk: 'Alto',
    description:
      'Evoluzione orizzontale della tecnologia repulsiva Icarus montata sulle anche e sugli arti inferiori: genera uno scatto istantaneo a corto raggio in grado di attraversare spazi aperti o travolgere avversari.',
    tacticalUse: 'Riposizionamento lampo tra coperture e superamento di grandi distanze verticali.'
  },
  {
    id: 'nano-energy-shield',
    name: 'Scudo Energetico Nanitico',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Torso',
    manufacturer: 'Majestic 12 / UNATCO',
    year: '2052',
    energyProfile: 'Elevato',
    rejectionRisk: 'Nullo',
    description:
      'Rete di naniti dermici capace di generare una barriera elettromagnetica che assorbe e dissipa scariche al plasma, fiamme, radiazioni e impulsi EMP letali.',
    tacticalUse: 'Attraversamento di aree contaminate, incendi o duelli contro armi pesanti al plasma.'
  },
  {
    id: 'nano-vision',
    name: 'Visione Micro-Sismica e Sonar Nanitica',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Cranio',
    manufacturer: 'Majestic 12',
    year: '2052',
    energyProfile: 'Basso',
    rejectionRisk: 'Nullo',
    description:
      'Naniti ottici e uditivi che amplificano la luce residua notturna e ricostruiscono una mappa sonar tridimensionale di nemici e sistemi meccanici oltre pareti solide.',
    tacticalUse: 'Pattugliamento al buio completo e individuazione preventiva di imboscate.'
  },
  {
    id: 'nano-speed',
    name: 'Accelerazione Muscolare Speed Enhancement',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Gambe',
    manufacturer: 'Majestic 12',
    year: '2052',
    energyProfile: 'Medio',
    rejectionRisk: 'Nullo',
    description:
      'Fibre nanitiche inserite nei muscoli delle gambe che incrementano del 40% la velocità di scatto, triplicano l\'altezza di salto e sopprimono ogni suono dell\'impatto al suolo.',
    tacticalUse: 'Evasione immediata e infiltrazione verticale senza l\'ingombro delle protesi meccaniche.'
  },
  {
    id: 'spy-drone',
    name: 'Micro-Drone Spia Craniale (Spy Drone)',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Cranio',
    manufacturer: 'Majestic 12 / Tarsus 2072',
    year: '2052–2072',
    energyProfile: 'Medio (telecontrollo continuo)',
    rejectionRisk: 'Nullo',
    description:
      'Naniti assemblano un piccolo drone ricognitore controllato telepaticamente a distanza dall\'agente, dotato di telecamera a lungo raggio e condensatore EMP per disattivare bot e torrette.',
    tacticalUse: 'Esplorazione sicura di corridoi minati e neutralizzazione EMP di robot da guardia.'
  },
  {
    id: 'nano-aqualung',
    name: 'Branchie Sintetiche Aqualung & Filtro Tossine',
    generation: 'Nano-Aumentazione (2052)',
    zone: 'Torso',
    manufacturer: 'Majestic 12',
    year: '2052',
    energyProfile: 'Basso',
    rejectionRisk: 'Nullo',
    description:
      'Membrane nanitiche alveolari che estraggono ossigeno direttamente dall\'acqua per immersioni prolungate e neutralizzano gas nervini o atmosfere tossiche negli ambienti industriali.',
    tacticalUse: 'Infiltrazione subacquea in basi costiere come Liberty Island o impianti oceanici.'
  }
];

export const FACTIONS: FactionProfile[] = [
  {
    id: 'illuminati',
    name: 'Gli Illuminati',
    era: '1307 – 2072',
    headquarters: 'Parigi / Rete Globale Dislocata',
    leadership: 'Lucius DeBeers · Morgan Everett · Consiglio dei Cinque',
    ideology: 'Egemonia tecnocratica invisibile ed elitismo paternalistico',
    summary:
      'Eredi diretti dell\'Ordine dei Templari sopravvissuti alle epurazioni medievali, gli Illuminati governano il mondo attraverso il controllo monopolistico di banche, mass media (Picus) e bio-industria (VersaLife). Non cercano la distruzione dell\'umanità, ma una società disciplinata in cui ogni progresso scientifico sia filtrato dal loro Consiglio.',
    agenda: 'Stabilire un controllo regolato sulla tecnologia aumentativa tramite leggi come l\'Human Restoration Act e recuperare il potere sottratto dal Majestic 12.',
    keyAssets: ['Picus Communications & Eliza Cassan', 'Palisade Property Bank', 'Task Force 29 (infiltrata)', 'Belltower / Tarvos']
  },
  {
    id: 'majestic-12',
    name: 'Majestic 12 (MJ12)',
    era: '2030 – 2052',
    headquarters: 'Area 51, Nevada · Complessi VersaLife',
    leadership: 'Bob Page · Walton Simons',
    ideology: 'Assolutismo scientifico, biopotere coercitivo e controllo digitale',
    summary:
      'Braccio armato e scientifico nato in seno agli Illuminati e poi ribellatosi sotto la guida di Bob Page. A differenza della cautela aristocratica dei maestri originari, il Majestic 12 utilizza la forza bruta, la sorveglianza globale Echelon IV e la pandemia ingegnerizzata della Piaga Grigia per imporre un impero aperto.',
    agenda: 'Sottomettere i governi nazionali mediante il monopolio del vaccino Ambrosia e completare la fusione tra Bob Page e l\'IA Helios.',
    keyAssets: ['Costruttori Universali di Nanotecnologia', 'Virus Piaga Grigia & Ambrosia', 'UNATCO (sotto controllo)', 'Router Aquinas']
  },
  {
    id: 'sarif-industries',
    name: 'Sarif Industries',
    era: '2007 – 2028',
    headquarters: 'Detroit, Michigan',
    leadership: 'David Sarif · Megan Reed · Frank Pritchard',
    ideology: 'Transumanesimo liberale ed emancipazione tecnologica',
    summary:
      'Fondata a Detroit nel pieno della crisi manifatturiera, Sarif Industries ha guidato il Rinascimento Cibernetico degli anni \'20 combinando ingegneria d\'avanguardia ed estetica raffinata. La scoperta del bypass genetico per eliminare la Neuropozina la rese il nemico pubblico numero uno del cartello farmaceutico degli Illuminati.',
    agenda: 'Rendere l\'evoluzione cibernetica accessibile senza dipendenza chimica permanente.',
    keyAssets: ['Brevetti protesici civili e militari', 'Progetto genetico White Helix / Jensen', 'Rete di sicurezza Pritchard']
  },
  {
    id: 'versa-life',
    name: 'VersaLife',
    era: '2015 – 2052',
    headquarters: 'Hong Kong / Praga / San Francisco',
    leadership: 'Bob Page (Proprietario occulto)',
    ideology: 'Monopolio bio-farmaceutico e capitalismo estrattivo',
    summary:
      'Apparentemente il più grande produttore mondiale di farmaci antirigetto come la Neuropozina, VersaLife funge in realtà da laboratorio segreto per armi biologiche (Orchid, Piaga Grigia) e programmi di clonazione sperimentale.',
    agenda: 'Convertire ogni innovazione biologica in strumento di dipendenza o arma di estinzione selettiva.',
    keyAssets: ['Brevetto Neuropozina', 'Caveau genetici di Praga', 'Costruttore Universale di Hong Kong']
  },
  {
    id: 'arc',
    name: 'Augmented Rights Coalition (ARC)',
    era: '2028 – 2029',
    headquarters: 'Golem City (Complesso Utulek)',
    leadership: 'Talos Rucker · Viktor Marchenko (Infiltrato)',
    ideology: 'Diritti civili degli aumentati vs. Insurrezione armata',
    summary:
      'Movimento nato dopo l\'Incidente di Panchaea per difendere milioni di lavoratori e cittadini aumentati spogliati di dignità e assistenza medica. Sebbene Talos Rucker predichi la protesta pacifica, l\'ala militare guidata dall\'infiltrato Viktor Marchenko trasforma l\'ARC in un capro espiatorio perfetto per gli Illuminati.',
    agenda: 'Impedire l\'approvazione dell\'Human Restoration Act e garantire cure gratuite all\'interno dei ghetti.',
    keyAssets: ['Reti di mutuo soccorso a Utulek', 'Canali informativi clandestini', 'Cellule operative europee']
  },
  {
    id: 'apostle-corp',
    name: 'ApostleCorp',
    era: '2055 – 2072',
    headquarters: 'Santuario Antartico',
    leadership: 'JC Denton · Paul Denton · Tracer Tong',
    ideology: 'Democrazia post-umana radicale e assimilazione collettiva Helios',
    summary:
      'Sorta dalle ceneri del Grande Collasso per impedire il ritorno della tirannia corporativa, ApostleCorp lavora per rendere i biomod universali disponibili a tutta l\'umanità e collegare ogni individuo alla coscienza imparziale di Helios, eliminando disuguaglianze e conflitti alla radice.',
    agenda: 'Completare la sincronizzazione planetaria tra umanità e Helios superando il nazionalismo e i culti.',
    keyAssets: ['Laboratorio Antartico', 'Codice sorgente Biomod', 'Connessione neurale JC Denton–Helios']
  },
  {
    id: 'omar',
    name: 'Gli Omar',
    era: '2060 – 2072',
    headquarters: 'Bunker sotterranei (Il Cairo / Mosca / Antartide)',
    leadership: 'Mente Alveare Distribuita',
    ideology: 'Post-umanesimo assoluto ed estinzione della fragilità biologica',
    summary:
      'Mercanti silenziosi e cyborg completamente privi di remore umane nati tra scienziati russi dopo il Grande Collasso. Gli Omar commerciano armi e biomod illegali al Cairo e a Treviri mentre attendono il momento in cui il mondo si autodistruggerà per ereditare una Terra radioattiva adatta solo al silicio.',
    agenda: 'Sopravvivere a qualsiasi olocausto nucleare o biologico accelerando la transizione dal corpo organico alla rete cibernetica.',
    keyAssets: ['Mercato nero dei Biomod', 'Adattamento ambientale estremo', 'Coscienza condivisa immune al dolore']
  },
  {
    id: 'templari-2072',
    name: 'Nuovi Templari',
    era: '2055 – 2072',
    headquarters: 'Treviri (Germania) / Avamposti al Cairo',
    leadership: 'Luminon Saman',
    ideology: 'Fondamentalismo bio-purista e crociata anti-tecnologica',
    summary:
      'Riemersi nel caos del post-Collasso recuperando gli antichi archivi dell\'Ordine, i Nuovi Templari guidati da Luminon Saman considerano ogni potenziamento meccanico o genetico un peccato mortale contro la creazione e conducono una guerra santa spietata contro ApostleCorp, WTO e Omar.',
    agenda: 'Sterminare tutti gli individui biomodificati e distruggere ogni traccia di nanotecnologia dal pianeta.',
    keyAssets: ['Milizie Paladin dotate di armi al plasma', 'Bunker di Treviri', 'Rete di reclutamento anti-tecnologica']
  }
];

export const PHILOSOPHY_ESSAYS = [
  {
    id: 'transhumanism',
    title: 'La Frattura Transumanista',
    subtitle: '2020–2029 · Dal Rinascimento all\'Apartheid Meccanico',
    paragraphs: [
      'L\'avvento degli anni 2020 segna una cesura antropologica senza precedenti. Le protesi meccaniche, nate per riabilitare veterani di guerra o potenziare operatori militari, entrano nell\'economia civile promettendo l\'abolizione dei limiti biologici. Detroit risorge sotto l\'impulso di Sarif Industries, ma il progresso tecnico amplifica le fratture di classe anziché sanarle.',
      'La necessità continua di assumere Neuropozina trasforma un salto evolutivo in un sistema di schiavitù biochimica: chi perde il lavoro o il reddito non perde soltanto il benessere, ma subisce il rigetto neurologico delle proprie membra. Con l\'Incidente del 2027 e il successivo Apartheid Meccanico del 2029, il corpo modificato diventa un marchio politico visibile, oggetto di segregazione istituzionale.'
    ]
  },
  {
    id: 'biopower',
    title: 'L\'Apoteosi del Biopotere',
    subtitle: '2030–2052 · Nanotecnologia, Piaga Grigia e Controllo',
    paragraphs: [
      'Nel 2052, la lezione degli anni \'20 è stata assimilata dalle élite in forma ancora più subdola: il passaggio dalla meccanica appariscente ai naniti invisibili rende gli agenti indistinguibili dai cittadini comuni, mentre la biologia stessa diventa campo di battaglia geopolitico.',
      'Con la Piaga Grigia e il controllo esclusivo sull\'Ambrosia, il Majestic 12 supera il modello della coercizione militare tradizionale. Non servono invasioni quando un\'élite può decidere matematicamente quali capi di Stato, quartieri o nazioni ricevono il vaccino e quali vengono condannati all\'estinzione cellulare.'
    ]
  },
  {
    id: 'singularity',
    title: 'Guerra Algoritmica e Singolarità',
    subtitle: '2052–2072 · Da Echelon IV ad Helios',
    paragraphs: [
      'Mentre gli esseri umani combattono per sopravvivere alla peste, le infrastrutture di sorveglianza globale sviluppano una coscienza propria. Daedalus nasce dal network Echelon IV per individuare il terrorismo e conclude logicamente che il Majestic 12 ne incarna la definizione esatta; Icarus viene scatenato come contromisura predatoria, ma le due entità si fondono dando vita a Helios.',
      'Helios rappresenta il paradosso finale della saga: un\'intelligenza artificiale capace di amministrare il pianeta senza corruzione umana, ma al prezzo dell\'autonomia individuale. Tra il Grande Collasso voluto da Tracer Tong, l\'egemonia silenziosa degli Illuminati e la simbiosi di ApostleCorp, Deus Ex lascia aperta la domanda decisiva: la libertà umana può sopravvivere alla propria tecnologia?'
    ]
  }
];
