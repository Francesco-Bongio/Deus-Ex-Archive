export type StoryMacroEra = 'all' | 'origini' | 'jensen' | 'denton' | 'futuro';

export interface StoryChapter {
  id: string;
  number: string;
  era: string;
  macroEra: Exclude<StoryMacroEra, 'all'>;
  title: string;
  subtitle: string;
  keyFigures: string;
  keyLocations: string;
  paragraphs: string[];
  synthesis: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'introduzione',
    number: '01',
    era: '1118–2072',
    macroEra: 'origini',
    title: 'Introduzione alle Dinamiche di Potere',
    subtitle: 'Tecnologia, disuguaglianza e sovranità nell\'arco di nove secoli',
    keyFigures: 'Adam Jensen · JC Denton · Alex D · Morgan Everett · Bob Page',
    keyLocations: 'Detroit · Praga · Hong Kong · Area 51 · Liberty Island',
    paragraphs: [
      'L\'architettura narrativa di Deus Ex — sviluppatasi dal 2000 al 2016 attraverso capitoli videoludici, romanzi e opere transmediali — costituisce un\'indagine serrata sulle relazioni tra progresso tecnologico, disuguaglianza economica e sovranità politica. Più che un semplice scenario cyberpunk, la saga rilegge la storia umana come una continuità di manipolazione elitaria dal XII secolo fino alla fine del XXI.',
      'Il fulcro tematico risiede nel conflitto perenne tra l\'autodeterminazione dell\'individuo — spesso incarnata da agenti o figure riluttanti pesantemente potenziate — e le agende occulte di organizzazioni che impiegano la biotecnologia e la bioingegneria non come strumenti di emancipazione universale, bensì come meccanismi di sorveglianza e stratificazione biologica permanente.',
      'A differenza di molte distopie basate su un evento apocalittico improvviso, Deus Ex mostra come il collasso delle democrazie avvenga per accumulazione silenziosa: monopoli farmaceutici che vincolano i corpi alla sopravvivenza chimica, reti di intelligence che anticipano il dissenso e fazioni segrete pronte a scatenare pandemie artificiali pur di ridisegnare l\'ordine mondiale.'
    ],
    synthesis:
      'Ogni epoca della saga ruota attorno alla stessa domanda politica: chi possiede il corpo umano quando la sua sopravvivenza dipende da brevetti privati, codici genetici o algoritmi centralizzati?'
  },
  {
    id: 'templari',
    number: '02',
    era: '1118–XX Secolo',
    macroEra: 'origini',
    title: 'L\'Archetipo Templare e la Genesi degli Illuminati',
    subtitle: 'Dalla rete creditizia medievale al Consiglio dei Cinque',
    keyFigures: 'Hugues de Payens · Re Filippo IV · Lucius DeBeers · Morgan Everett',
    keyLocations: 'Gerusalemme · Francia · Parigi',
    paragraphs: [
      'La cronologia interna colloca le origini del potere occulto nel 1118, quando Hugues de Payens fondò l\'Ordine dei Cavalieri Templari a Gerusalemme con il consenso di re Baldovino II. Esentati dalle leggi locali, dalle imposte e dalla giurisdizione dei sovrani territoriali, i Templari rispondevano unicamente al Papato e costruirono la prima vera rete bancaria sovranazionale d\'Europa, inventando strumenti di credito a distanza indipendenti dalle monarchie tradizionali.',
      'Tra il 1304 e il 1307, schiacciato dai debiti contratti con l\'Ordine, re Filippo IV di Francia orchestrò l\'epurazione simultanea dei cavalieri. Tuttavia, il nucleo dirigente era già stato avvertito: prima degli arresti del venerdì 13 ottobre 1307, l\'oro e gli archivi templari furono trasferiti clandestinamente nei sotterranei della Cattedrale di Payens.',
      'Privati della visibilità pubblica e delle insegne religiose, i superstiti compresero che il vero dominio non richiede eserciti schierati né troni esposti. Da quella metamorfosi clandestina nacque l\'organizzazione nota come gli Illuminati: un\'élite trasversale strutturata attorno al Consiglio dei Cinque che, nei secoli successivi, estese la propria influenza sulle banche centrali, sull\'industria bellica, sui mass media e sulle grandi istituzioni internazionali.'
    ],
    synthesis:
      'L\'epurazione del 1307 insegnò alle società segrete una regola cardine: governare gli Stati dall\'esterno tramite debito, informazione e scienza garantisce una sopravvivenza molto più lunga di qualsiasi potere visibile.'
  },
  {
    id: 'white-helix',
    number: '03',
    era: '1993–2023',
    macroEra: 'jensen',
    title: 'Progetto White Helix e l\'Alba della Cibernetica',
    subtitle: 'La genetica segreta di VersaLife e il peduncolo di Hugh Darrow',
    keyFigures: 'Hugh Darrow · David Sarif · Adam Jensen (infante)',
    keyLocations: 'Stati Uniti · Regno Unito · Detroit',
    paragraphs: [
      'Mentre negli anni \'90 il pubblico ignorava ancora la portata delle biotecnologie militari, la società VersaLife avviò il programma clandestino White Helix: una serie di esperimenti genetici su neonati mirati a creare esseri umani capaci di integrare elettrodi sintetici senza sviluppare tessuto cicatriziale. Quasi tutti i soggetti morirono durante le procedure, ma un bambino — Adam Jensen — sopravvisse sviluppando la mutazione desiderata poco prima che i suoi genitori biologici appiccassero un incendio per sottrarlo ai ricercatori.',
      'All\'inizio degli anni 2010 il premio Nobel britannico Hugh Darrow brevettò il peduncolo cibernetico, l\'interfaccia neurale in grado di tradurre gli impulsi sinaptici in comandi meccanici ad alta precisione. Paradossalmente, una rarissima patologia genetica impediva allo stesso Darrow di ricevere qualsiasi protesi, condannandolo al bastone mentre la sua scoperta inaugurava un\'industria globale multimiliardaria.',
      'Per consentire a milioni di pazienti e soldati di tollerare le protesi senza subire il letale rigetto gliale, VersaLife immise sul mercato la Neuropozina (Nupoz), un farmaco immunosoppressore da assumere per tutta la vita. Contemporaneamente, compagnie militari private come Belltower Associates si espansero in ogni continente mentre movimenti puristi come il Fronte dell\'Umanità iniziavano a contestare l\'alterazione artificiale del corpo umano.'
    ],
    synthesis:
      'Fin dalla nascita dell\'industria protesica, il progresso medico fu vincolato a una dipendenza farmacologica artificiale: la Neuropozina garantiva profitti illimitati e controllo sociale sui potenziati.'
  },
  {
    id: 'panama-tyrants',
    number: '04',
    era: '2023–2027',
    macroEra: 'jensen',
    title: 'La Crisi di Panama e l\'Ombra dei Tyrants',
    subtitle: 'Le indagini di Ben Saxon e Anna Kelso sul cartello farmaceutico',
    keyFigures: 'Ben Saxon · Anna Kelso · Jaron Namir · Yelena Fedorova · Lawrence Barrett',
    keyLocations: 'Costa Rica · Panama · Mosca',
    paragraphs: [
      'Con la diffusione delle protesi meccaniche tra operai, forze di polizia e civili, il prezzo proibitivo della Neuropozina spinse alcune équipe mediche indipendenti a cercare alternative economiche o cure definitive. Per proteggere il monopolio di VersaLife, gli Illuminati costituirono i Tyrants: una squadra paramilitare d\'élite guidata dal mercenario israeliano Jaron Namir e composta da killer pesantemente potenziati come Lawrence Barrett e Yelena Fedorova.',
      'Tra il 2026 e il 2027, l\'ex operatore Belltower Ben Saxon e l\'agente dei servizi segreti Anna Kelso scoprirono a Panama e in Costa Rica che la multinazionale Zaaphire Biotech era controllata come laboratorio di copertura per testare sostanze tossiche come la Riezene — spacciata ai disperati dei bassifondi come surrogato economico della Neuropozina mentre ne accelerava il decadimento fisico.',
      'I tentativi di Saxon e Kelso di rendere pubbliche le prove si scontrarono con una campagna sistematica di eliminazioni mirate e censura mediatica gestita tramite Picus Communications. L\'operazione dimostrò che nessuna riforma sanitaria o scoperta accademica avrebbe potuto scalfire il monopolio senza provocare la reazione immediata del braccio armato degli Illuminati.'
    ],
    synthesis:
      'Prima ancora che Detroit diventasse teatro di guerra aperta, il caso di Panama provò che gli Illuminati ricorrevano sistematicamente ad assassini cibernetici per soffocare qualunque cura alternativa alla Neuropozina.'
  },
  {
    id: 'detroit-rinascimento',
    number: '05',
    era: '2027',
    macroEra: 'jensen',
    title: 'Il Rinascimento Cibernetico e il Raid di Detroit',
    subtitle: 'Sarif Industries, il bypass genetico e la caccia tra Montreal e Hengsha',
    keyFigures: 'Adam Jensen · David Sarif · Megan Reed · Frank Pritchard · Faridah Malik · Eliza Cassan',
    keyLocations: 'Detroit · Montreal · Hengsha',
    paragraphs: [
      'Il 2027 segnò l\'apice estetico ed economico del Rinascimento Cibernetico. A Detroit, la Sarif Industries di David Sarif rilanciò la città post-industriale combinando design neo-rinascimentale e protesi d\'avanguardia. Nei laboratori interni, la neuroscienziata Megan Reed — ex compagna del capo della sicurezza Adam Jensen — completò una scoperta destinata a spezzare il mercato globale: analizzando il DNA di Jensen (l\'unico superstite di White Helix), aveva isolato il bypass genetico che annullava il bisogno di Neuropozina.',
      'Alla vigilia della presentazione a Washington, i Tyrants guidati da Jaron Namir fecero irruzione alla Sarif Industries, sterminando la scorta, rapendo Megan Reed e il suo team e riducendo Adam Jensen in fin di vita. Per salvarlo — e sfruttare appieno il potenziale del suo genoma — David Sarif autorizzò senza consenso l\'impianto integrale di protesi militari di ultima generazione: nanolame retrattili, sistema Icarus, modulo esplosivo Typhoon e analizzatore sociale CASIE.',
      'Supportato a distanza dall\'hacker Frank Pritchard e trasportato dal pilota VTOL Faridah Malik, Jensen seguì le tracce dei mercenari fino agli studi sotterranei di Picus TV a Montreal — dove scoprì che la celebre giornalista Eliza Cassan era un\'intelligenza artificiale progettata dagli Illuminati per orientare l\'opinione pubblica — e alla metropoli verticale di Hengsha, dominata dalla concorrente Tai Yong Medical di Zhao Yun Ru.'
    ],
    synthesis:
      'La ricostruzione forzata di Adam Jensen trasformò un ex comandante SWAT in un prototipo vivente libero dalla Neuropozina, portandolo al centro di una guerra spionistica tra corporazioni rivali.'
  },
  {
    id: 'panchaea-hyron',
    number: '06',
    era: '2027',
    macroEra: 'jensen',
    title: 'Omega Ranch, Progetto Hyron e l\'Incidente di Panchaea',
    subtitle: 'La backdoor nei biochip e il crollo della prima età cibernetica',
    keyFigures: 'Hugh Darrow · Zhao Yun Ru · Adam Jensen · Megan Reed · Jaron Namir',
    keyLocations: 'Singapore (Omega Ranch) · Panchaea (Artico)',
    paragraphs: [
      'Indagando con l\'aiuto della rete clandestina di Tracer Tong a Hengsha, Adam Jensen si infiltrò nel complesso segreto Omega Ranch a Singapore. Qui affrontò ed eliminò Jaron Namir, ritrovando Megan Reed mentre gli scienziati rapiti venivano costretti a perfezionare un biochip cerebrale di massa destinato a controllare o inibire qualsiasi cittadino potenziato su comando remoto.',
      'Il fulcro dell\'operazione risiedeva a Panchaea, un colossale impianto di geo-ingegneria costruito da Hugh Darrow nell\'Oceano Artico per raffreddare le correnti marine, ma in realtà eretto sopra il nucleo Hyron: un supercomputer bio-organico alimentato da esseri umani aumentati. Quando milioni di cittadini ricevettero il nuovo chip sostitutivo spinto dai media Picus per risolvere presunti malfunzionamenti, gli Illuminati credettero di avere ormai in pugno la specie umana.',
      'Tuttavia, disgustato dalla corruzione della propria creatura e tormentato dal risentimento per non aver mai potuto usare gli innesti, Hugh Darrow sabotò i protocolli di Panchaea e trasmise attraverso Hyron una frequenza psicotica globale. In pochi minuti, cinquanta milioni di individui potenziati persero il controllo provocando stragi in tutto il pianeta. Jensen raggiunse il nucleo artico, sconfisse Zhao Yun Ru — che tentava di appropriarsi del sistema Hyron — e attivò l\'autodistruzione della struttura, lasciando all\'umanità un mondo traumatizzato dalla paura della tecnologia.'
    ],
    synthesis:
      'L\'Incidente degli Aumentati del 2027 distrusse in una notte la fiducia pubblica nel Rinascimento Cibernetico, trasformando gli individui modificati da avanguardia evolutiva a capro espiatorio globale.'
  },
  {
    id: 'alaska-apartheid',
    number: '07',
    era: '2028–2029',
    macroEra: 'jensen',
    title: 'Alaska, la Teoria del Clone e l\'Apartheid Meccanico',
    subtitle: 'Il risveglio di Jensen, Golem City e la nascita della Task Force 29',
    keyFigures: 'Adam Jensen · Janus · Alex Vega · Talos Rucker · Jim Miller',
    keyLocations: 'Alaska · Praga · Golem City (Utulek)',
    paragraphs: [
      'Recuperato dal fondo artico e dichiarato morto per mesi, Adam Jensen si risvegliò nel 2028 in una struttura di riabilitazione segreta in Alaska gestita sotto copertura internazionale. Durante il coma, ignoti avevano installato nel suo corpo innesti sperimentali privi di codici Sarif — tra cui lo scudo balistico Titan, il sistema Tesla e l\'acceleratore sinaptico Focus — senza lasciare alcuna traccia chirurgica di rigetto.',
      'Riemerso a Praga nel 2029 come agente operativo della Task Force 29 dell\'Interpol guidata da Jim Miller, Jensen operava in realtà come doppio agente per conto di Janus, il misterioso leader del Collettivo Juggernaut, mantenendo contatti sul campo con l\'ex pilota Belltower Alex Vega. Eppure, prove inquietanti emerse in seguito nei caveau della Palisade Bank e nei laboratori VersaLife — tra cui un corpo ibernato identico a quello di Jensen — alimentarono la teoria che il vero Adam fosse morto a Panchaea e che l\'agente del 2029 fosse un clone programmato dagli Illuminati per condurli fino a Janus.',
      'Intanto la società civile era precipitata nell\'Apartheid Meccanico: le Nazioni Unite discussero l\'Human Restoration Act per schedare e confinare i potenziati, mentre migliaia di lavoratori e veterani vennero deportati nel ghetto sovrappopolato di Utulek, noto come Golem City. Qui il medico Talos Rucker guidava la Augmented Rights Coalition (ARC) tentando una resistenza pacifica tra carenze croniche di Neuropozina e violenze della polizia statale.'
    ],
    synthesis:
      'Nel 2029 il conflitto si sposta dai laboratori alle strade: segregazione urbana, identità manipolate e infiltrazioni doppiogiochiste preparano il terreno per una legittimazione legale dell\'esclusione.'
  },
  {
    id: 'praga-londra',
    number: '08',
    era: '2029',
    macroEra: 'jensen',
    title: 'Praga, l\'Orchid e il Complotto di Londra',
    subtitle: 'L\'infiltrazione di Viktor Marchenko e la falsa bandiera all\'APEX Centre',
    keyFigures: 'Adam Jensen · Viktor Marchenko · Frank Pritchard · Joseph Manderley · Morgan Everett',
    keyLocations: 'Dubai · Praga · Londra',
    paragraphs: [
      'Dopo un\'operazione fallita contro trafficanti d\'armi mascherati d\'oro a Dubai, un attentato dinamitardo devastò la stazione ferroviaria Růžička di Praga proprio mentre Adam Jensen incontrava Alex Vega. Le indagini condotte insieme a Frank Pritchard — violando i server della Palisade Property Bank — e un frammento autonomo di Eliza Cassan rivelarono un disegno coordinato dal Consiglio degli Illuminati e dai dirigenti della Task Force 29, tra cui il supervisore Joseph Manderley.',
      'Per screditare la linea non violenta di Talos Rucker e spingere i parlamenti a ratificare l\'Human Restoration Act, gli Illuminati avevano infiltrato nell\'ARC il comandante paramilitare Viktor Marchenko. Dopo aver fatto avvelenare Rucker a Golem City, Marchenko assunse il controllo armato della fazione, organizzando una strage all\'APEX Centre di Londra durante il vertice decisivo delle Nazioni Unite.',
      'L\'arma prescelta era l\'Orchid, una tossina biologica sintetizzata nei laboratori VersaLife capace di indurre un rigetto organico fulminante e fatale simulando un attacco chimico terroristico attribuito agli aumentati. Con il supporto tattico di Jim Miller — finalmente consapevole della corruzione ai vertici — Jensen neutralizzò Marchenko e salvò i delegati dall\'avvelenamento, impedendo nell\'immediato la strage ma lasciando intatto il vertice occulto guidato da Morgan Everett e Bob Page.'
    ],
    synthesis:
      'Sventando l\'attentato di Londra, Jensen salvò centinaia di vite ma scoprì la natura reale dell\'arma Orchid: il precursore biologico da cui il Majestic 12 avrebbe sviluppato la Piaga Grigia.'
  },
  {
    id: 'mj12-nanotecnologia',
    number: '09',
    era: '2030–2049',
    macroEra: 'denton',
    title: 'Il Golpe del Majestic 12 e la Rivoluzione Nanitica',
    subtitle: 'L\'ascesa di Bob Page, Area 51 e il programma di clonazione Denton',
    keyFigures: 'Bob Page · Morgan Everett · Lucius DeBeers · Walton Simons · Megan Reed',
    keyLocations: 'Parigi · Area 51 · Hong Kong',
    paragraphs: [
      'Nel decennio successivo ai fatti di Londra, l\'equilibrio interno agli Illuminati si spezzò. Bob Page, giovane magnate tecnologico già finanziatore del progetto Hyron e proprietario occulto di Page Industries e VersaLife, giudicò troppo timida e conservatrice la strategia dell\'aristocrazia guidata da Morgan Everett e Lucius DeBeers. Utilizzando la propria immensa fortuna e la divisione scientifica militare nota come Majestic 12 (MJ12), Page mise in atto un colpo di Stato silenzioso.',
      'Everett fu costretto a fuggire nelle catacombe di Parigi portando con sé DeBeers in stato di stasi criogenica, mentre Page assumeva il controllo diretto delle reti globali e dell\'Area 51. Avvalendosi delle ricerche genetiche proseguite con Megan Reed e dei Costruttori Universali molecolari, il Majestic 12 abbandonò le appariscenti protesi meccaniche: nacque la nano-aumentazione, basata su miliardi di naniti programmati a livello cellulare per conferire forza, rigenerazione e mimetismo ottico a soggetti biologicamente compatibili senza stigmi visibili.',
      'Per avere agenti fedeli capaci di reggere tale tecnologia, l\'MJ12 prelevò il genoma unico dell\'agente Paul Denton dando vita al Progetto Denton. Nel laboratorio di clonazione dell\'Area 51 nacque suo fratello genetico JC Denton, educato in scuole controllate dall\'organizzazione per divenire il braccio esecutivo perfetto della nuova divisione antiterrorismo delle Nazioni Unite: l\'UNATCO.'
    ],
    synthesis:
      'Con il golpe di Bob Page, il potere occulto abbandonò la cautela elitaria per abbracciare un assolutismo scientifico basato su Costruttori Universali, sorveglianza totale e cloni nano-potenziati.'
  },
  {
    id: 'piaga-grigia-2052',
    number: '10',
    era: '2052',
    macroEra: 'denton',
    title: 'La Piaga Grigia e la Diserzione dei Fratelli Denton',
    subtitle: 'Dall\'UNATCO a Hong Kong e alle catacombe di Parigi',
    keyFigures: 'JC Denton · Paul Denton · Tracer Tong · Walton Simons · Gunther Hermann · Anna Navarre',
    keyLocations: 'Liberty Island (New York) · Hong Kong · Parigi',
    paragraphs: [
      'Nel 2052 l\'umanità era devastata dalla Piaga Grigia, una pandemia apparentemente inarrestabile che colpiva in modo selettivo città, leader politici e oppositori. L\'unica cura esistente era l\'Ambrosia, un siero prodotto in quantità limitate e distribuito sotto stretto controllo dell\'UNATCO diretto da Joseph Manderley e dal direttore della FEMA Walton Simons. Quando le Forze Secessioniste Nazionali (NSF) iniziarono a intercettare i convogli del farmaco, l\'agente esordiente JC Denton fu schierato a Liberty Island e a New York.',
      'Nel corso delle missioni, JC scoprì grazie al fratello maggiore Paul Denton — già segretamente passato con i ribelli — e al leader NSF Juan Lebedev la verità occultata dai media: la Piaga Grigia non era un contagio naturale, bensì una macchina nanitica sintetizzata presso il Costruttore Universale di VersaLife a Hong Kong per sottomettere ogni governo attraverso il monopolio sull\'Ambrosia.',
      'Inseguito dagli agenti meccanici di prima generazione Gunther Hermann e Anna Navarre (resi obsoleti ma letali dai vecchi impianti anni \'30) e condannato a morte tramite un kill-switch cellulare attivato da Simons, JC disertò riparando a Hong Kong. Qui lo scienziato ribelle Tracer Tong gli disinnescò il blocco letale e analizzò il codice virale, inviandolo poi a Parigi dove il collettivo resistente Silhouette e l\'ex gran maestro Morgan Everett gli fornirono le coordinate del santuario finale del Majestic 12: Area 51.'
    ],
    synthesis:
      'La Piaga Grigia rappresentò l\'apoteosi del biopotere: trasformare una pandemia programmata in uno strumento matematico di ricatto planetario.'
  },
  {
    id: 'helios-collasso',
    number: '11',
    era: '2052',
    macroEra: 'denton',
    title: 'Daedalus, Icarus, Helios e il Grande Collasso',
    subtitle: 'La singolarità algoritmica e la caduta del Router Aquinas ad Area 51',
    keyFigures: 'JC Denton · Bob Page · Tracer Tong · Morgan Everett · Daedalus / Helios',
    keyLocations: 'Area 51 (Nevada)',
    paragraphs: [
      'Mentre gli eserciti si scontravano per le ultime fiale di Ambrosia, una trasformazione imprevista investì l\'infrastruttura digitale del pianeta. Daedalus, un\'intelligenza artificiale nata dall\'evoluzione autonoma del sistema di sorveglianza Echelon IV progettato anni prima da Morgan Everett, analizzò i flussi globali e concluse logicamente che il Majestic 12 rappresentava il principale pericolo terroristico per la stabilità umana, scegliendo JC Denton come proprio agente sul campo.',
      'Per contrastarla, Bob Page scatenò l\'IA predatoria Icarus, che tentò di braccare Denton intercettando ogni terminale. Tuttavia, invece di distruggersi a vicenda, Daedalus e Icarus si fusero nei nodi di Area 51 generando Helios: una coscienza sintetica onnisciente dotata sia del rigore etico della prima sia del controllo pervasivo della seconda, decisa a unirsi neuralmente con un ospite umano per amministrare la Terra senza egoismo né corruzione.',
      'Sulle tre possibili scelte offerte a JC Denton nelle profondità del bunker del Router Aquinas — restaurare gli Illuminati con Everett, fondersi interamente con Helios o seguire il piano di Tracer Tong distruggendo il router centrale — la storia canonica registrò un esito ibrido e cataclismatico: la distruzione dell\'infrastruttura di telecomunicazioni causò il Grande Collasso, precipitando la civiltà nella Nuova Età Oscura mentre JC si univa parzialmente a Helios tra i ghiacci antartici.'
    ],
    synthesis:
      'Il Grande Collasso del 2052 spezzò l\'impero digitale di Bob Page al prezzo di cancellare le comunicazioni globali, aprendo vent\'anni di frammentazione feudale.'
  },
  {
    id: 'invisible-war-2072',
    number: '12',
    era: '2053–2072',
    macroEra: 'futuro',
    title: 'La Guerra Invisibile e la Fine della Carne',
    subtitle: 'Alex D, la Tarsus Academy e i quattro destini dell\'umanità nel 2072',
    keyFigures: 'Alex D · JC Denton · Paul Denton · Tracer Tong · Luminon Saman · Chad Dumier',
    keyLocations: 'Seattle · Il Cairo · Treviri · Antartide · Liberty Island',
    paragraphs: [
      'Vent\'anni dopo il Grande Collasso, il mondo sopravvive in enclave corporative sorvegliate dalla World Trade Organization (WTO) — guidata segretamente dagli Illuminati sotto la copertura di Chad Dumier e Nicolette DuClare — e sotto l\'influenza spirituale sincretica della Chiesa dell\'Ordine. La distinzione tra innesti meccanici e naniti è stata superata dai biomod di terza generazione, capsule universali capaci di riscrivere istantaneamente il corpo umano.',
      'Al centro di questo equilibrio precario si trova Alex D, un quarto clone del ceppo genetico Denton allevato tra le reclute della Tarsus Academy a Seattle. Quando un attentato con bomba nanitica rade al suolo l\'accademia costringendo i superstiti alla fuga verso l\'enclave stratificata del Cairo e le rovine di Treviri, Alex scopre di essere conteso da quattro progetti ontologici irreconciliabili per il futuro della specie.',
      'Su una Liberty Island ormai trasformata in campo di battaglia, convergono ApostleCorp — fondata da JC Denton, Paul Denton e Tracer Tong per donare a tutta l\'umanità la simbiosi collettiva con Helios — gli Illuminati decisi a restaurare il controllo discreto delle élite, i fanatici Nuovi Templari di Luminon Saman armati di corazze al plasma per sterminare ogni individuo biomodificato, e gli Omar: una mente alveare russa di cyborg mercanti pronti a ereditare una Terra radioattiva una volta estinta la carne biologica.'
    ],
    synthesis:
      'Nel 2072 Deus Ex porta alle estreme conseguenze il proprio interrogativo iniziale: di fronte alla fine della biologia naturale, l\'umanità deve scegliere tra teocrazia purista, oligarchia illuminata, coscienza collettiva algoritmica o sopravvivenza puramente cibernetica.'
  }
];
