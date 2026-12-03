/* ==========================================================================
   Artigianato Digitale · Botteghe, parte seconda
   Dati editoriali originali: storia, presente, futuro, materiali, lavorazioni,
   restauro, sicurezza e quiz.
   Licenza dei contenuti: CC BY-SA 4.0 · Danilo D'Auria
   ========================================================================== */

window.NP = window.NP || {};
NP.botteghe = NP.botteghe || [];

NP.botteghe.push(...[
  {
    "id": "muratore",
    "numero": 5,
    "nome": "Muratore",
    "titolo": "Muratura e costruzione",
    "icona": "🧱",
    "colore": "#9a5b3d",
    "soft": "#f3e3da",
    "claim": "Un muro non si costruisce: si compone, filo dopo filo.",
    "intro": "Il muratore lavora con il tempo: la malta indurisce, il muro si assesta, l'intonaco asciuga. Conoscere materiali e stagionature è ciò che distingue una parete che dura da una che si crepa.",
    "durata": "6 ore di studio",
    "notaMateriali": "Mattoni, blocchi, pietre e malte hanno caratteristiche diverse: la compatibilità tra loro decide la salute del muro.",
    "notaLavorazioni": "Dal filo alla bolla, dalla cazzuola alla frattazza: ogni gesto ha una ragione tecnica.",
    "materiali": [
      {
        "nome": "Calce",
        "testo": "Legante storico, traspirante e flessibile. La calce aerea e quella idraulica si usano nelle malte e negli intonaci tradizionali. È compatibile con murature antiche e pietre tenere."
      },
      {
        "nome": "Cemento",
        "testo": "Legante idraulico forte e rapido. Ha rivoluzionato l'edilizia del Novecento ma è rigido e poco traspirante: su muri antichi può causare gravi danni."
      },
      {
        "nome": "Aggregati",
        "testo": "Sabbia e ghiaia danno corpo alla malta e al calcestruzzo. La grana e la pulizia dell'aggregato determinano resistenza e lavorabilità."
      },
      {
        "nome": "Laterizio",
        "testo": "Mattoni e blocchi cotti in fornace: leggeri, isolanti e resistenti al fuoco. Nel restauro si cercano mattoni di recupero compatibili per dimensioni e colore."
      },
      {
        "nome": "Pietra",
        "testo": "Materiale locale per eccellenza: ogni zona ha la sua pietra, con durezza e porosità diverse. La posa rispetta i giunti e la direzione del letto di cava."
      },
      {
        "nome": "Intonaci",
        "testo": "Malta di calce o gesso applicata a strati. Protegge la muratura, regola l'umidità e prepara la finitura. Un intonaco cementizio su un muro antico intrappola l'acqua."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Muratura a regola d'arte",
        "testo": "Mattoni bagnati, malta piena, sfalsamento dei giunti, controllo con filo e piombo. La muratura portante richiede progetto e calcolo."
      },
      {
        "nome": "Preparazione delle malte",
        "testo": "Dosaggio, acqua, tempo di impasto e stagionatura. Una malta troppo magra non tiene, una troppo grassa si ritira e crepa."
      },
      {
        "nome": "Intonacatura",
        "testo": "Si applica in più strati, da ruvido a fine. La superficie va inumidita e protetta durante l'asciugatura: la fretta produce fessure."
      },
      {
        "nome": "Massetti e pavimenti",
        "testo": "Il massetto distribuisce i carichi e dà quota. Pendenze e giunti di dilatazione vanno previsti, non improvvisati."
      },
      {
        "nome": "Cappotto e isolamento",
        "testo": "Isolante applicato all'esterno con collante e tasselli, poi rasatura e finitura. Il ponte termico va calcolato, non coperto."
      },
      {
        "nome": "Volte e archi",
        "testo": "La geometria della volta trasforma la compressione in stabilità. Centine, conci e rinfianco seguono regole antiche ancora valide."
      }
    ],
    "sicurezza": [
      "I ponteggi vanno montati e controllati da personale formato: mai improvvisare con cavalletti.",
      "Proteggi sempre le aperture con parapetti o reti: la caduta dall'alto è il rischio più grave in cantiere.",
      "La silice delle polveri di taglio danneggia i polmoni: usa acqua o aspirazione e mascherina adeguata.",
      "La calce è caustica: occhiali, guanti e lavaggio immediato in caso di contatto.",
      "Non demolire muri senza verifica strutturale: anche un muro apparentemente sottile può essere portante.",
      "Solleva i carichi con la schiena dritta e usa i mezzi meccanici disponibili."
    ],
    "dpi": "Casco, calzature antinfortunistiche, guanti da lavoro, occhiali, mascherina antipolvere, protezioni acustiche per tagli e demolizioni.",
    "schede": [
      {
        "id": "m1",
        "titolo": "Dalla pietra al mattone: storia del costruire",
        "storia": "Le prime murature nascono a secco con pietre incastrate; poi arrivano malte di fango, gesso e calce. Romani e bizantini perfezionano archi e volte, e il mattone diventa il materiale delle città europee.",
        "presente": "Oggi convivono muratura portante, telaio in cemento armato e costruzioni a secco. Il laterizio resta centrale per involucri e tramezzi, con blocchi sempre più isolanti.",
        "futuro": "Materiali a basso contenuto di carbonio, laterizi riciclati e costruzioni smontabili riducono l'impatto ambientale. La prefabbricazione si avvicina al cantiere artigiano.",
        "punti": [
          "La malta non è colla: lavora con attrito e adesione.",
          "La geometria (sfalsamento e verticalità) conta più della forza.",
          "Ogni epoca ha materiali e proporzioni riconoscibili."
        ]
      },
      {
        "id": "m2",
        "titolo": "Malte e calce: chimica del muro",
        "storia": "La calce si ottiene cuocendo il calcare e spegnendolo con acqua. Le malte di calce hanno costruito cattedrali e case per secoli, con una lentezza che oggi chiameremmo sostenibilità.",
        "presente": "Le malte moderne mescolano calce, cemento e additivi. La scelta dipende da supporto, esposizione e resistenza richiesta. Su edifici antichi la calce è quasi sempre la scelta corretta.",
        "futuro": "Leganti a bassa emissione di CO2, calci naturali idrauliche e malte con aggregati riciclati stanno tornando al centro della ricerca.",
        "punti": [
          "Il cemento è rigido e poco traspirante; la calce è flessibile e traspirante.",
          "Il dosaggio sbagliato è la causa più comune di malte che si sfarinano.",
          "La compatibilità con il supporto vale più della resistenza dichiarata."
        ]
      },
      {
        "id": "m3",
        "titolo": "Muratura portante e sicurezza strutturale",
        "storia": "Per millenni i muri hanno portato il peso degli edifici. Le norme antisismiche del Novecento hanno introdotto criteri di calcolo e rinforzi, dopo terremoti che hanno segnato interi territori.",
        "presente": "Un intervento su muratura portante richiede verifica strutturale, catene, cerchiature e materiali compatibili. La muratura storica lavora per compressione: indebolirla con tagli improvvisati è pericoloso.",
        "futuro": "Rinforzi con fibre, intonaci armati e monitoraggio strutturale permettono interventi leggeri e reversibili, rispettando la costruzione esistente.",
        "punti": [
          "Mai aprire un varco in un muro portante senza progetto.",
          "Le catene contrastano la spinta di volte e tetti.",
          "La muratura vecchia ha bisogno di alleggerire, non di appesantire."
        ]
      },
      {
        "id": "m4",
        "titolo": "Umidità di risalita e degrado",
        "storia": "L'umidità ha accompagnato le costruzioni storiche: risalita capillare, infiltrazioni, condensa. Le soluzioni del passato (vespai, intercapedini, intonaci traspiranti) sono ancora studiate.",
        "presente": "Per la risalita capillare si usano barriere chimiche, tagli d'umidità, drenaggi e intonaci deumidificanti. Ogni caso richiede diagnosi: un intonaco nuovo su un muro umido non risolve nulla.",
        "futuro": "Sensori di umidità e materiali traspiranti permettono monitoraggi continui e interventi mirati, senza demolire.",
        "punti": [
          "Prima si trova la causa, poi si sceglie il rimedio.",
          "Un intonaco cementizio intrappola l'acqua e fa distaccare la pittura.",
          "La ventilazione è un alleato contro la condensa."
        ]
      },
      {
        "id": "m5",
        "titolo": "Cantiere, sicurezza e qualità",
        "storia": "I cantieri antichi erano organizzati da capomastri con squadre specializzate. Le regole di sicurezza moderne nascono dalle tragedie del lavoro industriale e oggi sono parte integrante del progetto.",
        "presente": "Un cantiere richiede piano di sicurezza, ponteggi, protezioni collettive, formazione e coordinamento. La qualità si controlla con prove su malte e calcestruzzi, oltre che con l'occhio.",
        "futuro": "Droni per rilievi, BIM per la gestione del cantiere e sensori per il monitoraggio rendono il lavoro più sicuro e tracciabile.",
        "punti": [
          "La sicurezza si progetta prima, non si improvvisa in cantiere.",
          "Le protezioni collettive vengono prima dei DPI.",
          "Un cantiere ordinato è anche un cantiere più sicuro e più veloce."
        ]
      }
    ],
    "restauro": {
      "titolo": "Murature storiche: compatibilità e reversibilità",
      "testo": "Il restauro di una muratura parte dalla lettura dei materiali: che pietra, che mattone, che malta, che tecnica. Le malte cementizie applicate negli anni Settanta sono oggi spesso la causa di distacchi e macchie: sono rigide, impermeabili e incompatibili con il muro antico.\n\nSi rimuovono con delicatezza, si ristabilisce la traspirazione con malte di calce, si consolidano le parti degradate con iniezioni e cuciture. Le integrazioni si distinguono dall'originale a un esame ravvicinato, secondo il principio della riconoscibilità.\n\nIl restauro strutturale usa tecniche reversibili e compatibili: catene, tiranti, cerchiature, intonaci armati. Ogni intervento va documentato e, sui beni tutelati, autorizzato.",
      "punti": [
        "Rispetta la traspirazione della muratura: niente cemento su muro antico.",
        "Le integrazioni devono essere riconoscibili e reversibili.",
        "La documentazione fotografica è parte del restauro.",
        "Non usare impermeabilizzanti che spingono l'acqua altrove.",
        "Su immobili vincolati servono autorizzazione e direzione lavori."
      ],
      "avviso": "Interventi strutturali su murature portanti richiedono calcolo e firma di un tecnico abilitato: non sono lavori improvvisabili."
    },
    "digitale": {
      "titolo": "Cantiere digitale: misurare, modellare, verificare",
      "testo": "Il rilievo laser e la fotogrammetria trasformano una stanza in una nuvola di punti: da lì si costruisce un modello 3D con quote reali, si progettano tracce impiantistiche e si calcolano materiali. La stampa 3D serve per modelli di studio, dime e dettagli decorativi.\n\nNel restauro il confronto tra modello e stato di fatto documenta deformazioni e cedimenti. In cantiere, tablet e QR code collegano ogni fase alla sua scheda di controllo.",
      "strumenti": [
        {
          "nome": "Rilievo laser e fotogrammetria",
          "testo": "Misure e geometrie reali, anche di spazi irregolari e volte."
        },
        {
          "nome": "Modello BIM",
          "testo": "Integra struttura, impianti e materiali, riducendo errori e interferenze."
        },
        {
          "nome": "Stampa 3D",
          "testo": "Modelli di studio, dime e prototipi di elementi decorativi."
        },
        {
          "nome": "Sensori di monitoraggio",
          "testo": "Controllano umidità, temperatura e movimenti nel tempo."
        }
      ]
    },
    "quiz": [
      {
        "d": "Qual è il legante più compatibile con una muratura antica?",
        "o": [
          "Cemento ad alta resistenza",
          "Calce",
          "Resina epossidica"
        ],
        "c": 1,
        "sp": "La calce è traspirante e flessibile, compatibile con pietre e mattoni antichi; il cemento è rigido e può intrappolare umidità."
      },
      {
        "d": "Perché i giunti della muratura vanno sfalsati?",
        "o": [
          "Per estetica",
          "Per distribuire i carichi e legare i mattoni",
          "Per risparmiare malta"
        ],
        "c": 1,
        "sp": "Lo sfalsamento impedisce la formazione di fessure verticali continue e rende il muro un insieme solidale."
      },
      {
        "d": "Che cosa causa la risalita capillare?",
        "o": [
          "Il vento",
          "L'acqua che risale nei materiali porosi per capillarità",
          "Il sole"
        ],
        "c": 1,
        "sp": "L'acqua risale dai materiali porosi e porta sali, causando degrado di intonaci e pitture."
      },
      {
        "d": "Perché non si deve usare intonaco cementizio su un muro umido antico?",
        "o": [
          "Perché è troppo economico",
          "Perché impedisce la traspirazione e fa staccare il rivestimento",
          "Perché non aderisce"
        ],
        "c": 1,
        "sp": "Il cemento trattiene l'acqua all'interno: la pressione fa distaccare intonaco e pittura e accelera il degrado."
      },
      {
        "d": "Qual è la prima cosa da fare prima di aprire un varco in un muro?",
        "o": [
          "Chiamare il fornitore",
          "Verificare se il muro è portante con un tecnico",
          "Bucare per prova"
        ],
        "c": 1,
        "sp": "Un muro portante regge l'edificio: qualsiasi apertura richiede verifica e progetto strutturale."
      },
      {
        "d": "A che cosa serve il massetto?",
        "o": [
          "A decorare il pavimento",
          "A distribuire i carichi e definire le quote",
          "A isolare acusticamente soltanto"
        ],
        "c": 1,
        "sp": "Il massetto crea il piano di posa, distribuisce i carichi e definisce le quote e le pendenze."
      }
    ]
  },

  {
    "id": "restauro",
    "numero": 6,
    "nome": "Restauratore",
    "titolo": "Antichità e restauro",
    "icona": "🏺",
    "colore": "#6b5a8e",
    "soft": "#eae4f3",
    "claim": "Restaurare non è rifare: è ascoltare ciò che resta.",
    "intro": "Il restauro è una disciplina del limite: si interviene il minimo necessario, si documenta tutto, si rispetta la materia e la storia dell'opera. È il mestiere che unisce mani, scienza e responsabilità.",
    "durata": "6 ore di studio",
    "notaMateriali": "Nel restauro i materiali non si scelgono per comodità ma per compatibilità con l'originale: colla, pigmenti, consolidanti e supporti devono dialogare con l'opera.",
    "notaLavorazioni": "Ogni gesto è preceduto da diagnosi e seguito da documentazione. La fretta è il primo nemico del restauro.",
    "materiali": [
      {
        "nome": "Legno",
        "testo": "Supporto di mobili, sculture e dipinti. Si integra con essenze simili per colore e comportamento, evitando legni che si muovono diversamente."
      },
      {
        "nome": "Tela e carta",
        "testo": "Supporti di dipinti e opere grafiche. Richiedono consolidanti e adesivi reversibili, applicati con cautela per non alterare fibre e immagine."
      },
      {
        "nome": "Pigmenti e leganti",
        "testo": "Colori minerali e organici legati con uovo, olio o gomma. Le integrazioni pittoriche si fanno con materiali riconoscibili e reversibili."
      },
      {
        "nome": "Gesso e stucco",
        "testo": "Preparazione e modellato di sculture e cornici. Si integrano con gessi compatibili, distinguibili a un esame ravvicinato."
      },
      {
        "nome": "Metalli",
        "testo": "Bronzo, ferro, rame, argento. Ogni metallo ha la sua corrosione e la sua patina, che può essere parte del valore dell'opera."
      },
      {
        "nome": "Ceramica e vetro",
        "testo": "Materiali fragili che richiedono adesivi specifici e integrazioni reversibili. I frammenti si ricompongono rispettando le fratture originali."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Diagnosi e documentazione",
        "testo": "Rilievo fotografico, esame ravvicinato, luce radente, eventuali analisi. Prima di toccare, si conosce."
      },
      {
        "nome": "Pulitura",
        "testo": "Rimozione di depositi e ridipinture alterate, per gradi e su zone di prova. Non si rimuove ciò che è originale senza certezza."
      },
      {
        "nome": "Consolidamento",
        "testo": "Restituire solidità a materiali degradati con prodotti reversibili: iniezioni, adesivi, velinature, supporti."
      },
      {
        "nome": "Integrazione",
        "testo": "Colmare lacune con materiali compatibili e riconoscibili, senza inventare ciò che non si conosce."
      },
      {
        "nome": "Ritocco pittorico",
        "testo": "Armonizzare le integrazioni con tecniche reversibili, distinguibili a luce radente e documentate."
      },
      {
        "nome": "Protezione e manutenzione",
        "testo": "Finiture compatibili e piani di manutenzione programmata: il restauro continua nel tempo."
      }
    ],
    "sicurezza": [
      "Solventi, acidi e biocidi richiedono guanti, occhiali, aspirazione e schede di sicurezza.",
      "La polvere di gesso, pietra e pigmenti è dannosa: mascherina e aspirazione sempre.",
      "Non usare prodotti infiammabili vicino a fiamme o apparecchi caldi.",
      "Alcuni pigmenti storici contengono metalli pesanti: non vanno inalati né dispersi.",
      "Il restauro di beni culturali richiede formazione specifica e, spesso, abilitazione professionale.",
      "Attenzione all'amianto e al piombo negli edifici storici: riconoscerli prima di intervenire."
    ],
    "dpi": "Guanti in nitrile, occhiali, mascherina con filtro, camice. Attrezzi puliti e dedicati, mai condivisi tra materiali diversi.",
    "schede": [
      {
        "id": "r1",
        "titolo": "Che cos'è il restauro: i principi",
        "storia": "Il restauro moderno si definisce nel Novecento: Cesare Brandi parla di istanza estetica e istanza storica, e fissa i criteri di minimo intervento, riconoscibilità e reversibilità. La Carta del Restauro del 1972 e le carte internazionali ne sono l'eredità.",
        "presente": "Il restauratore lavora in équipe con storici dell'arte, chimici e archivisti. Ogni intervento parte da un progetto, da analisi e da una documentazione dettagliata. L'obiettivo non è rendere l'opera «come nuova» ma trasmetterla.",
        "futuro": "Diagnostica non invasiva, imaging multispettrale e intelligenza artificiale aiutano a leggere l'opera senza toccarla. Cresce l'attenzione alla conservazione preventiva e al controllo del clima.",
        "punti": [
          "Minimo intervento: fare il necessario, non il massimo.",
          "Reversibilità: ogni materiale aggiunto deve poter essere rimosso.",
          "Riconoscibilità: l'integrazione non deve ingannare lo spettatore."
        ]
      },
      {
        "id": "r2",
        "titolo": "La diagnostica: vedere senza toccare",
        "storia": "Le analisi nascono nei laboratori del Novecento: raggi X per i dipinti, stratigrafie per i colori, analisi chimiche per i materiali. Ogni scoperta ha cambiato il modo di restaurare.",
        "presente": "Luce radente, infrarosso, ultravioletta e riflettografia rivelano disegni nascosti, ritocchi e ridipinture. Le analisi non invasive sono sempre preferite quando possibile.",
        "futuro": "Scanner portatili, droni per grandi superfici e archivi digitali condivisi rendono la diagnostica accessibile anche a piccole istituzioni.",
        "punti": [
          "La luce radente mostra deformazioni e ritocchi.",
          "L'ultravioletto evidenzia vernici e ritocchi recenti.",
          "Ogni analisi va annotata nella scheda di restauro."
        ]
      },
      {
        "id": "r3",
        "titolo": "Pulitura e consolidamento",
        "storia": "Per secoli la pulitura è stata aggressiva, con risultati irreversibili. Nel Novecento si afferma il criterio della gradualità: provare, osservare, fermarsi prima di intaccare l'originale.",
        "presente": "Si usano impacchi, gel, solventi a bassa tossicità e metodi meccanici controllati. Il consolidamento impiega prodotti reversibili e compatibili, scelti dopo prove.",
        "futuro": "Nanomateriali e gel innovativi permettono puliture sempre più selettive. La ricerca punta a ridurre solventi tossici e a migliorare la compatibilità.",
        "punti": [
          "Sempre una prova in zona nascosta prima della pulitura.",
          "La pulitura non deve cancellare la patina.",
          "Consolidare significa rendere stabile, non trasformare."
        ]
      },
      {
        "id": "r4",
        "titolo": "Il restauro del mobile e della doratura",
        "storia": "La doratura a foglia è una tecnica antichissima: strati di bolo e foglia d'oro su legno preparato con gesso. Le botteghe del Seicento e Settecento ne fecero un'arte raffinatissima.",
        "presente": "Il restauro della doratura distingue le lacune dalle abrasioni: si consolidano gli strati, si puliscono gli ori con metodi delicati, si integrano solo le mancanze strutturali.",
        "futuro": "Foglie d'oro e materiali moderni permettono integrazioni reversibili. La fotografia digitale documenta ogni fase prima delle integrazioni.",
        "punti": [
          "La foglia d'oro non si lucida con prodotti aggressivi.",
          "Le lacune di doratura si valutano una per una.",
          "Il bolo e la preparazione sono parte della storia dell'oggetto."
        ]
      },
      {
        "id": "r5",
        "titolo": "Mercato, autenticità, legislazione",
        "storia": "Il collezionismo e il mercato antiquario hanno alimentato restauri e falsi per secoli. La legislazione italiana di tutela nasce nel 1909 e si è evoluta fino al Codice dei beni culturali del 2004.",
        "presente": "Il Codice impone autorizzazione per interventi su beni tutelati e affida la vigilanza alle soprintendenze. La circolazione delle opere è regolata e il restauratore deve essere qualificato.",
        "futuro": "Archivi digitali, banche dati e tracciabilità delle opere aiutano a contrastare traffici illeciti e a documentare la provenienza.",
        "punti": [
          "Un bene culturale non si modifica senza autorizzazione.",
          "La documentazione di provenienza è parte del valore dell'opera.",
          "La qualifica professionale del restauratore è definita per legge."
        ]
      }
    ],
    "restauro": {
      "titolo": "Il metodo: otto passi prima di toccare l'opera",
      "testo": "Il restauro si apre con una domanda: che cosa sto guardando? Materiali, tecnica, epoca, stato di conservazione, interventi precedenti. La scheda di restauro raccoglie fotografie, misure e osservazioni: è il diario dell'opera.\n\nPoi si sceglie il trattamento con prove controllate. Ogni prodotto va testato su una zona poco visibile e valutato dopo qualche giorno. L'intervento procede per gradi, con pause e verifiche. La documentazione accompagna ogni fase con foto prima, durante e dopo.\n\nInfine la conservazione preventiva: luce, umidità, temperatura, esposizione, imballaggio. Un restauro senza manutenzione è un lavoro che ricomincia da capo.",
      "punti": [
        "Fotografa prima di toccare.",
        "Prova sempre su una zona nascosta.",
        "Preferisci metodi non invasivi e reversibili.",
        "Annota prodotti, dosi e tempi.",
        "Pensa alla manutenzione futura fin dal primo giorno."
      ],
      "avviso": "In Italia gli interventi su beni culturali tutelati richiedono autorizzazione della soprintendenza e restauratori qualificati: il fai-da-te è vietato e può distruggere il valore dell'opera."
    },
    "digitale": {
      "titolo": "Restauro digitale: documentare, non sostituire",
      "testo": "La fotogrammetria ricostruisce un oggetto in 3D da decine di fotografie: utile per documentare lo stato prima e dopo, per studiare forme e per ricostruire virtualmente parti mancanti senza toccare l'originale. La stampa 3D può produrre supporti su misura e modelli di studio, mai sostituire pezzi originali in modo ingannevole.\n\nGli archivi digitali collegano schede, immagini e analisi: la memoria dell'intervento resta disponibile per chi verrà dopo. Ed è questa, in fondo, la definizione più bella di restauro.",
      "strumenti": [
        {
          "nome": "Fotogrammetria",
          "testo": "Modello 3D da fotografie, per documentazione e studio."
        },
        {
          "nome": "Imaging multispettrale",
          "testo": "Rivela disegni, ritocchi e materiali senza contatto."
        },
        {
          "nome": "Archivio digitale",
          "testo": "Schede, foto e analisi ordinate e ricercabili nel tempo."
        },
        {
          "nome": "Stampa 3D",
          "testo": "Supporti, dime e modelli di studio per la progettazione dell'intervento."
        }
      ]
    },
    "quiz": [
      {
        "d": "Che cosa significa «minimo intervento» nel restauro?",
        "o": [
          "Fare presto",
          "Fare solo ciò che è necessario conservare l'opera",
          "Usare pochi materiali"
        ],
        "c": 1,
        "sp": "Il minimo intervento privilegia la conservazione: si interviene solo dove serve, senza trasformare l'opera."
      },
      {
        "d": "Perché le integrazioni devono essere reversibili?",
        "o": [
          "Per risparmiare",
          "Per poter tornare allo stato precedente in futuro",
          "Perché lo impone il cliente"
        ],
        "c": 1,
        "sp": "La reversibilità protegge l'originale: se un materiale si degrada o la tecnica migliora, si può rimuovere senza danni."
      },
      {
        "d": "Quale esame evidenzia ritocchi e vernici recenti?",
        "o": [
          "La luce ultravioletta",
          "Il martello",
          "Il calore"
        ],
        "c": 0,
        "sp": "L'ultravioletto fa fluorescere in modo diverso vernici e ritocchi recenti rispetto ai materiali originali."
      },
      {
        "d": "Che cosa si deve fare prima di una pulitura?",
        "o": [
          "Applicare subito il solvente più forte",
          "Una prova su una zona poco visibile",
          "Lucidare la superficie"
        ],
        "c": 1,
        "sp": "La prova controllata permette di valutare l'effetto senza rischiare l'opera: è una regola base del restauro."
      },
      {
        "d": "La patina di un bronzo antico è sempre sporco da rimuovere?",
        "o": [
          "Sì, sempre",
          "No, può essere parte della storia e del valore dell'opera",
          "Dipende dal colore"
        ],
        "c": 1,
        "sp": "La patina nobile documenta l'invecchiamento del materiale e va conservata, non rimossa indiscriminatamente."
      },
      {
        "d": "Che cosa serve per intervenire su un bene culturale tutelato?",
        "o": [
          "Solo buona volontà",
          "Autorizzazione della soprintendenza e restauratore qualificato",
          "Un preventivo scritto"
        ],
        "c": 1,
        "sp": "Il Codice dei beni culturali richiede autorizzazione e professionalità qualificate per gli interventi sui beni tutelati."
      }
    ]
  },

  {
    "id": "digitale",
    "numero": 7,
    "nome": "Artigiano digitale",
    "titolo": "Laboratorio digitale",
    "icona": "🖨️",
    "colore": "#356b57",
    "soft": "#e2efe7",
    "claim": "Dal pensiero al file, dal file alla materia. Senza perdere la mano.",
    "intro": "La bottega digitale è un laboratorio dove il progetto incontra la macchina: disegno 3D, stampa, taglio laser, scansione. Non è un mestiere separato dagli altri: è il modo in cui gli altri mestieri diventano più precisi, più veloci, più riparabili.",
    "durata": "6 ore di studio",
    "notaMateriali": "Ogni macchina ha i suoi materiali: filamenti, resine, legni compensati, acrilici, vinili. Conoscerne i limiti evita stampe inutili e fumi tossici.",
    "notaLavorazioni": "Il flusso digitale è una catena: idea, modello, verifica, preparazione, produzione, finitura. Un anello debole rovina tutto.",
    "materiali": [
      {
        "nome": "PLA",
        "testo": "Filamento di acido polilattico, derivato da amidi vegetali. Facile da stampare, rigido e poco resistente al calore. Ideale per prototipi, modelli e oggetti didattici."
      },
      {
        "nome": "PETG",
        "testo": "Più tenace e resistente del PLA, sopporta meglio urti e umidità. Ottimo per pezzi funzionali, staffe e contenitori, con una stampa un po' più delicata."
      },
      {
        "nome": "Resine fotopolimeriche",
        "testo": "Liquide che induriscono con la luce UV: altissima definizione per miniature, gioielli e modelli. Richiedono guanti, ventilazione e lavaggio in alcool."
      },
      {
        "nome": "Compensato e MDF",
        "testo": "Pannelli per taglio laser e CNC. Il compensato di betulla è il più usato per arredi e prototipi; il MDF incide bene ma produce fumi da evitare."
      },
      {
        "nome": "Acrilico (PMMA)",
        "testo": "Lastra trasparente o colorata, si taglia e incide al laser con bordi lucidi. Attenzione ai fumi: serve aspirazione e mai PVC, che libera cloro."
      },
      {
        "nome": "Vinile adesivo",
        "testo": "Per plotter da taglio: etichette, mascherine, decorazioni. Si applica con spatola e si rimuove con delicatezza dalle superfici."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Modellazione CAD 3D",
        "testo": "Costruire un solido con schizzi, estrusioni e operazioni booleane. Il modello deve essere «stampabile»: pareti minime, supporti, tolleranze."
      },
      {
        "nome": "Slicing",
        "testo": "Il software trasforma il modello in percorsi macchina: altezza layer, riempimento, supporti, temperatura. È qui che si decide la qualità della stampa."
      },
      {
        "nome": "Stampa 3D FDM",
        "testo": "Filamento fuso deposto a strati. Richiede piano livellato, adesione corretta e controllo dei primi layer."
      },
      {
        "nome": "Taglio e incisione laser",
        "testo": "Il fascio segue il disegno vettoriale. Potenza e velocità cambiano in base al materiale: si prova sempre su uno scarto."
      },
      {
        "nome": "Fresatura CNC",
        "testo": "Utensile rotante che asporta materiale. Si progettano percorsi, velocità e profondità per evitare rotture e bruciature."
      },
      {
        "nome": "Scansione 3D e fotogrammetria",
        "testo": "Rilevare un oggetto reale per copiarlo, ripararlo o archiviarli. Richiede pulizia della mesh e verifica delle misure."
      }
    ],
    "sicurezza": [
      "Le stampanti 3D vanno in locali ventilati: alcuni filamenti e resine emettono vapori irritanti.",
      "Le resine fotopolimeriche sono irritanti per la pelle: guanti, occhiali e mai scarichi nel lavandino.",
      "Il laser è invisibile e pericoloso: mai aprire la macchina durante il taglio, occhiali specifici se previsti.",
      "Mai tagliare al laser PVC, policarbonato o materiali sconosciuti: possono liberare gas tossici.",
      "La polvere di fresatura è infiammabile: aspirazione e pulizia regolare del banco.",
      "Spegni e blocca le macchine prima di cambiare utensili o materiali."
    ],
    "dpi": "Occhiali di protezione (specifici per laser), guanti in nitrile per le resine, mascherina con filtro per polveri e vapori, camice. Estintore e aspirazione in laboratorio.",
    "schede": [
      {
        "id": "d1",
        "titolo": "Dal CAD alla materia: il flusso di lavoro",
        "storia": "Il disegno assistito nasce nell'industria aeronautica e automobilistica degli anni Sessanta. La stampa 3D arriva negli anni Ottanta come prototipazione rapida, poi diventa accessibile con le macchine desktop.",
        "presente": "Oggi un artigiano progetta in 3D, verifica il modello, lo stampa o lo taglia e lo rifinisce a mano. I software liberi permettono di iniziare senza costi di licenza.",
        "futuro": "Stampa multimateriale, metalli accessibili e fabbricazione distribuita spostano la produzione vicino a chi la usa. La competenza chiave resta il progetto.",
        "punti": [
          "Un modello 3D va pensato per la macchina che lo produrrà.",
          "La tolleranza è la misura della differenza tra progetto e realtà.",
          "Stampare è veloce, progettare bene è la parte che richiede tempo."
        ]
      },
      {
        "id": "d2",
        "titolo": "Stampa 3D: capire layer e supporti",
        "storia": "La deposizione di filamento fuso (FDM) è stata brevettata negli anni Ottanta e liberalizzata negli anni Duemila: da lì è nata la stagione delle stampanti desktop e delle comunità di maker.",
        "presente": "La qualità dipende da temperatura, velocità, raffreddamento e adesione. I supporti servono per gli sbalzi, ma lasciano segni: vanno progettati o evitati ruotando il pezzo.",
        "futuro": "Stampa a cinque assi, materiali compositi e controllo in tempo reale migliorano precisione e affidabilità, anche nelle piccole botteghe.",
        "punti": [
          "Il primo layer decide l'adesione di tutta la stampa.",
          "Pareti troppo sottili non reggono, troppo spesse deformano.",
          "Orientare il pezzo riduce supporti e migliora la resistenza."
        ]
      },
      {
        "id": "d3",
        "titolo": "Taglio e incisione laser",
        "storia": "Il laser nasce nel 1960 e diventa uno strumento industriale per tagliare e saldare. Le macchine a CO2 per legno, acrilico e carta sono oggi diffuse anche nei laboratori piccoli.",
        "presente": "Il disegno vettoriale guida il fascio: il taglio separa, l'incisione scurisce. Potenza, velocità e numero di passate si tarano sul materiale. L'aspirazione è obbligatoria.",
        "futuro": "Laser a fibra per i metalli e software di nesting riducono gli scarti. La sicurezza e la qualità dell'aria restano il punto critico.",
        "punti": [
          "Mai materiali sconosciuti o contenenti cloro sotto il laser.",
          "Prova sempre su uno scarto: il materiale non è mai identico.",
          "Il fuoco è un rischio reale: mai lasciare la macchina incustodita."
        ]
      },
      {
        "id": "d4",
        "titolo": "Scansione e restauro digitale",
        "storia": "La fotogrammetria nasce per la cartografia e arriva al patrimonio culturale negli anni Novanta: migliaia di fotografie diventano un modello tridimensionale misurabile.",
        "presente": "Le scansioni documentano lo stato di un'opera, permettono ricostruzioni virtuali e supportano la progettazione di supporti su misura. La stampa 3D produce dime e modelli di studio.",
        "futuro": "Archivi 3D condivisi e realtà aumentata permettono di studiare un oggetto senza spostarlo, riducendo rischi e costi.",
        "punti": [
          "La scansione documenta, non sostituisce l'opera.",
          "La mesh va pulita e verificata con misure reali.",
          "Le integrazioni digitali non devono ingannare sulla autenticità."
        ]
      },
      {
        "id": "d5",
        "titolo": "La bottega aumentata e il diritto d'autore",
        "storia": "La cultura maker ha diffuso progetti con licenze aperte, ma ha anche posto problemi nuovi: chi possiede il disegno di un oggetto? Che cosa si può copiare?",
        "presente": "Stampare un ricambio per riparare è diverso dal copiare un oggetto di design protetto. Le licenze Creative Commons e i brevetti convivono con la pratica quotidiana dell'artigiano.",
        "futuro": "La riparabilità diventa un valore riconosciuto e un diritto emergente. I laboratori si specializzano in ricambi su richiesta e piccole serie personalizzate.",
        "punti": [
          "Riparare un oggetto è tutelato; copiare un design protetto no.",
          "Controlla la licenza di ogni file scaricato.",
          "Documenta i tuoi progetti: sono il patrimonio della bottega."
        ]
      }
    ],
    "restauro": {
      "titolo": "Digitale e restauro: mani diverse, stesso rispetto",
      "testo": "Nel restauro il digitale entra come strumento di conoscenza, non come scorciatoia. La scansione 3D di una scultura permette di studiarne le deformazioni; la fotogrammetria documenta un intervento prima e dopo; la stampa 3D crea supporti su misura che non toccano l'originale.\n\nIl limite è chiaro: un pezzo mancante non si reinventa con la stampante. Si può ricostruire virtualmente per studio, si può proporre un'integrazione reversibile e riconoscibile, ma la decisione spetta al progetto di restauro e, sui beni tutelati, alla soprintendenza.",
      "punti": [
        "Il digitale documenta e supporta, non decide al posto del restauratore.",
        "Le ricostruzioni virtuali vanno dichiarate come ipotesi.",
        "I supporti stampati devono essere rimovibili e non invasivi.",
        "Conserva i file originali insieme alla documentazione.",
        "Rispetta autorizzazioni e professionalità richieste dalla legge."
      ],
      "avviso": "Un modello 3D non è un restauro: la materia originale resta insostituibile e protetta dalla legge."
    },
    "digitale": {
      "titolo": "Il laboratorio: attrezzi e software",
      "testo": "Un laboratorio digitale di base sta in pochi metri quadri: una stampante 3D, una macchina laser o CNC, un computer, un banco con aspirazione. Il software libero (FreeCAD, Blender, Inkscape, OrcaSlicer) permette di iniziare senza licenze costose.\n\nLa regola d'oro è la stessa della bottega tradizionale: prima si misura, poi si taglia. Un errore nel file diventa un pezzo sbagliato in pochi minuti, e il materiale non torna.",
      "strumenti": [
        {
          "nome": "CAD 3D",
          "testo": "FreeCAD o Fusion: modellazione parametrica per pezzi e assiemi."
        },
        {
          "nome": "Slicer",
          "testo": "Prepara il modello per la stampante: layer, supporti, temperature."
        },
        {
          "nome": "Software laser/CNC",
          "testo": "Trasforma un disegno vettoriale in percorsi e parametri macchina."
        },
        {
          "nome": "Scanner 3D",
          "testo": "Rileva forme reali per riparazioni, copie e archivio digitale."
        }
      ]
    },
    "quiz": [
      {
        "d": "Che cosa fa lo slicer?",
        "o": [
          "Disegna il modello",
          "Trasforma il modello in percorsi e parametri di stampa",
          "Lucidare il pezzo"
        ],
        "c": 1,
        "sp": "Lo slicer suddivide il modello in layer e genera i percorsi che la stampante seguirà, con supporti e riempimento."
      },
      {
        "d": "Quale materiale è più adatto a un pezzo resistente agli urti?",
        "o": [
          "PLA",
          "PETG",
          "Cera"
        ],
        "c": 1,
        "sp": "Il PETG è più tenace e resistente del PLA, adatto a staffe e componenti funzionali."
      },
      {
        "d": "Perché non si deve tagliare il PVC al laser?",
        "o": [
          "Perché è troppo duro",
          "Perché libera cloro e gas tossici",
          "Perché non si vede"
        ],
        "c": 1,
        "sp": "Il PVC produce acido cloridrico e fumi pericolosi: è uno dei materiali assolutamente vietati al taglio laser."
      },
      {
        "d": "Che cosa determina l'adesione della stampa al piano?",
        "o": [
          "Il colore del filamento",
          "Il primo layer e il livellamento del piano",
          "La marca della stampante"
        ],
        "c": 1,
        "sp": "Un primo layer ben schiacciato e un piano livellato sono la base di una stampa che non si stacca."
      },
      {
        "d": "La scansione 3D di un'opera permette di...",
        "o": [
          "Sostituire l'originale",
          "Documentarla e studiarla senza toccarla",
          "Venderla più facilmente"
        ],
        "c": 1,
        "sp": "La scansione è uno strumento di documentazione e studio: non sostituisce l'opera né autorizza interventi."
      },
      {
        "d": "Perché orientare bene il pezzo prima di stampare?",
        "o": [
          "Per usare meno colore",
          "Per ridurre supporti e migliorare la resistenza",
          "Per stampare più tardi"
        ],
        "c": 1,
        "sp": "L'orientamento influisce su supporti, tempo e direzione delle sollecitazioni: è una scelta di progetto."
      }
    ]
  },

  {
    "id": "ceramica",
    "numero": 8,
    "nome": "Ceramista",
    "titolo": "Ceramica e vetro",
    "icona": "🍶",
    "colore": "#a34a3c",
    "soft": "#f6e2dc",
    "claim": "L'argilla ricorda ogni gesto. Il fuoco decide che cosa resta.",
    "intro": "La ceramica è il mestiere della trasformazione: terra e acqua diventano forma, il fuoco la rende pietra. Chi lavora l'argilla impara la pazienza, perché ogni fase ha il suo tempo e non si può accelerare.",
    "durata": "6 ore di studio",
    "notaMateriali": "Argille, smalti e ossidi reagiscono al calore in modo imprevedibile: la conoscenza dei materiali è ciò che rende il risultato ripetibile.",
    "notaLavorazioni": "Plastica, cuoio, secca, biscotto, smaltata: la ceramica si lavora attraversando stati diversi della materia.",
    "materiali": [
      {
        "nome": "Argilla rossa",
        "testo": "Ricca di ossidi di ferro, si cuoce a temperature medio-basse. È la terracotta delle maioliche e dei laterizi, generosa e facile da modellare."
      },
      {
        "nome": "Gres",
        "testo": "Argilla compatta che cuoce ad alta temperatura: dopo la cottura è impermeabile e resistente. Adatto a stoviglie, rivestimenti e oggetti d'uso quotidiano."
      },
      {
        "nome": "Porcellana",
        "testo": "Contiene caolino, quarzo e feldspato: bianca, traslucida, si cuoce a temperature elevate. Difficile da lavorare ma capace di grande finezza."
      },
      {
        "nome": "Ingobbio",
        "testo": "Argilla liquida colorata applicata sulla superficie ancora umida. Copre il colore del corpo e prepara decorazioni graffite."
      },
      {
        "nome": "Smalti",
        "testo": "Vetri macinati applicati prima della cottura: fondono in una superficie lucida o opaca. La compatibilità con l'argilla evita crepe e distacchi."
      },
      {
        "nome": "Vetro",
        "testo": "Sabbia, soda e calce fusi ad alta temperatura. Nel laboratorio artigiano si lavora a caldo ( soffiatura) o a freddo (vetrofusione, taglio)."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Tornio",
        "testo": "La forza centrifuga e la mano danno simmetria al vaso. Centratura, apertura e assottigliamento sono i tre gesti fondamentali."
      },
      {
        "nome": "Colaggio",
        "testo": "Argilla liquida versata in stampi di gesso: lo stampo assorbe l'acqua e forma il pezzo. Ideale per forme complesse e serie."
      },
      {
        "nome": "Lastra e sfoglia",
        "testo": "L'argilla si stende e si taglia come una sfoglia, poi si compone a piacere. Per piastrelle, vassoi e forme geometriche."
      },
      {
        "nome": "Essiccazione e cottura",
        "testo": "L'acqua deve uscire lentamente, altrimenti il pezzo esplode in forno. Il biscotto prepara la superficie allo smalto."
      },
      {
        "nome": "Smaltatura e decorazione",
        "testo": "Immersione, spruzzo, pennello, decalcomania. Lo smalto cambia colore con la cottura: si impara con prove e quaderni di cottura."
      },
      {
        "nome": "Vetrofusione",
        "testo": "Lastre di vetro sovrapposte che fondono in forno. Il raffreddamento lento evita tensioni e rotture."
      }
    ],
    "sicurezza": [
      "La polvere di silice delle argille è dannosa per i polmoni: mai spazzare a secco, sempre acqua e aspirazione.",
      "I forni raggiungono oltre 1200 °C: guanti termici, distanza e nessun materiale infiammabile vicino.",
      "Alcuni smalti contengono piombo o metalli pesanti: usa solo smalti idonei al contatto alimentare e leggi le schede.",
      "Non aprire il forno caldo: lo shock termico può rompere i pezzi e la resistenza del forno.",
      "Ventila il laboratorio durante la cottura: possono svilupparsi fumi e monossido di carbonio.",
      "Non sigillare il forno per il raffreddamento se le istruzioni lo vietano."
    ],
    "dpi": "Guanti e occhiali per smalti, mascherina per polveri, grembiule. Guanti termici per il forno e calzature chiuse.",
    "schede": [
      {
        "id": "c1",
        "titolo": "La ceramica: dal villaggio al design",
        "storia": "La ceramica accompagna la storia umana: vasi per acqua, cibo e commercio. Le ceramiche greche dipinte e le porcellane cinesi sono capolavori che hanno viaggiato per secoli lungo le rotte commerciali.",
        "presente": "La ceramica vive in due mondi: produzione artistica e industria. Il ceramista artigiano lavora su piccole serie, restauro e pezzi unici, con forni elettrici e smalti controllati.",
        "futuro": "Ceramica tecnica per l'industria, stampa 3D di argilla e materiali riciclati aprono scenari nuovi. Il valore artigiano resta nel gesto e nell'unicità.",
        "punti": [
          "La ceramica è fragile ma eterna: resiste per millenni.",
          "Le tecniche di cottura determinano il risultato.",
          "Ogni tradizione locale ha forme e colori riconoscibili."
        ]
      },
      {
        "id": "c2",
        "titolo": "Argille e cotture: la materia cambia",
        "storia": "Le fornaci antiche a legna richiedevano giorni di fuoco e turni di guardia. Il forno elettrico ha reso la cottura controllabile, ma ha anche cambiato il rapporto con il caso.",
        "presente": "Si distinguono biscotto (prima cottura) e cottura dello smalto (seconda). La curva di cottura, con salite e soste, decide il risultato. Ogni forno ha il suo carattere.",
        "futuro": "Forni a bassa energia, recupero del calore e argille con materiali riciclati riducono l'impatto. Il quaderno di cottura resta lo strumento più prezioso.",
        "punti": [
          "Un pezzo secco più velocemente tende a creparsi.",
          "La temperatura di maturazione dipende dall'argilla.",
          "Annota sempre curva, atmosfera e risultati."
        ]
      },
      {
        "id": "c3",
        "titolo": "Smalti: chimica e colore",
        "storia": "Gli smalti nascono dalla ricerca di superfici impermeabili e colorate: piombo, stagno, rame e cobalto hanno scritto la storia della ceramica mediterranea.",
        "presente": "Gli smalti moderni sono formulati per essere sicuri, ma alcuni colori richiedono metalli pesanti. Fondamentale è la compatibilità con l'argilla: un coefficiente di dilatazione diverso provoca craquelé o distacchi.",
        "futuro": "Smalti senza piombo, colori digitali e cotture a bassa temperatura sono la direzione della ricerca. La stampa ceramica permette decorazioni precise.",
        "punti": [
          "Lo smalto è vetro: se non è compatibile, si crepa.",
          "I colori cambiano molto tra crudo e cotto.",
          "Per uso alimentare servono smalti certificati."
        ]
      },
      {
        "id": "c4",
        "titolo": "Restauro di ceramiche e maioliche",
        "storia": "Le maioliche antiche hanno spesso subito rotture e restauri: colle, stucchi e ridipinture. Il restauro moderno cerca di ricomporre senza nascondere la storia delle fratture.",
        "presente": "I frammenti si puliscono e si ricompongono con adesivi reversibili. Le lacune si integrano con resine o gessi colorati, riconoscibili e reversibili. Le ridipinture invasive si rimuovono con cautela.",
        "futuro": "Tecnologie di imaging e ricostruzioni 3D aiutano a capire forme mancanti senza toccare i frammenti. La stampa 3D può creare supporti su misura.",
        "punti": [
          "Non incollare con colle irreversibili.",
          "Documenta la posizione di ogni frammento.",
          "Le integrazioni devono essere riconoscibili.",
          "Un restauro invasivo può annullare il valore storico."
        ]
      },
      {
        "id": "c5",
        "titolo": "Il vetro: soffiare, fondere, tagliare",
        "storia": "La soffiatura del vetro nasce in Siria e si diffonde a Venezia, dove Murano diventa il centro mondiale. Il vetro è stato anche il primo materiale trasparente dell'architettura.",
        "presente": "Il vetro si lavora a caldo con la canna, a freddo con taglio, molatura e vetrofusione. La sicurezza è cruciale: temperature altissime e schegge taglienti.",
        "futuro": "Vetro riciclato, fusioni controllate e design digitale ampliano le possibilità. Il riciclo del vetro è uno dei più efficienti al mondo.",
        "punti": [
          "Il raffreddamento lento evita tensioni nel vetro.",
          "Il vetro si taglia con diamante e si rifinisce con mola.",
          "Il vetro riciclato mantiene le proprietà infinite volte."
        ]
      }
    ],
    "restauro": {
      "titolo": "Ceramica antica: ricomporre senza ingannare",
      "testo": "Una ceramica rotta racconta la sua storia anche attraverso le fratture. Il restauro non deve cancellarle: deve restituire leggibilità e stabilità. Si inizia con la pulizia dei frammenti, si studia la sequenza di ricomposizione e si sceglie un adesivo reversibile.\n\nLe lacune si integrano con materiali compatibili e distinguibili, colorati in tono ma non mimetizzati in modo ingannevole. Le decorazioni mancanti non si inventano: al massimo si propone un'ipotesi grafica documentata.\n\nLa protezione finale e un buon supporto espositivo completano il lavoro. Per i pezzi di valore storico, la valutazione e la direzione dell'intervento spettano a professionisti qualificati.",
      "punti": [
        "Fotografa i frammenti prima di incollarli.",
        "Usa adesivi reversibili e testati.",
        "Non inventare decorazioni mancanti.",
        "Integra le lacune in modo riconoscibile.",
        "Conserva i frammenti non utilizzati."
      ],
      "avviso": "Su ceramiche di interesse storico artistico servono restauratori qualificati e, se tutelate, autorizzazione della soprintendenza."
    },
    "digitale": {
      "titolo": "Ceramica digitale: stampa 3D e decorazione",
      "testo": "La stampa 3D di argilla permette forme impossibili al tornio: geometrie complesse, texture, prototipi. Il modello si progetta in CAD e si stampa con estrusori dedicati; poi si rifinisce a mano, perché la stampa lascia tracce da controllare.\n\nLa scansione 3D documenta una collezione e permette ricostruzioni virtuali di forme mancanti. La stampa di decalcomanie e la decorazione digitale consentono serie piccole ma precise, senza perdere il gesto artigiano.",
      "strumenti": [
        {
          "nome": "Stampa 3D di argilla",
          "testo": "Forme complesse e prototipi, da rifinire e cuocere con cura."
        },
        {
          "nome": "Scansione 3D",
          "testo": "Documenta collezioni e studia forme senza maneggiare gli originali."
        },
        {
          "nome": "Stampa di decalcomanie",
          "testo": "Decorazioni precise su piccole serie."
        },
        {
          "nome": "Quaderno digitale di cottura",
          "testo": "Registra curve, smalti e risultati per rendere il lavoro ripetibile."
        }
      ]
    },
    "quiz": [
      {
        "d": "Perché l'argilla va essiccata lentamente?",
        "o": [
          "Per risparmiare tempo",
          "Per evitare crepe e rotture in cottura",
          "Per cambiare colore"
        ],
        "c": 1,
        "sp": "Un'essiccazione troppo rapida crea tensioni e ritiri differenziati: il pezzo si crepa o esplode in forno."
      },
      {
        "d": "Che cos'è il biscotto?",
        "o": [
          "La prima cottura dell'argilla",
          "Lo smalto trasparente",
          "Un tipo di tornio"
        ],
        "c": 1,
        "sp": "Il biscotto è la prima cottura, che rende il pezzo maneggiabile e pronto per la smaltatura."
      },
      {
        "d": "Che cosa succede se smalto e argilla hanno dilatazioni diverse?",
        "o": [
          "Il colore cambia",
          "Si formano craquelé o distacchi",
          "Il pezzo diventa più leggero"
        ],
        "c": 1,
        "sp": "La differenza di dilatazione termica provoca crepe nello smalto o distacchi dopo la cottura."
      },
      {
        "d": "Perché non si spazza a secco la polvere di argilla?",
        "o": [
          "Perché si perde materiale",
          "Perché la silice inalata danneggia i polmoni",
          "Perché rovina la scopa"
        ],
        "c": 1,
        "sp": "La silice cristallina è pericolosa per i polmoni: si usa pulizia a umido e aspirazione."
      },
      {
        "d": "Nel restauro di una ceramica, le lacune vanno...",
        "o": [
          "Nascoste con una ridipintura completa",
          "Integrate in modo riconoscibile e reversibile",
          "Lasciate sempre aperte"
        ],
        "c": 1,
        "sp": "L'integrazione deve restituire leggibilità senza ingannare e deve poter essere rimossa."
      },
      {
        "d": "Perché il raffreddamento del vetro deve essere lento?",
        "o": [
          "Per non consumare energia",
          "Per evitare tensioni interne e rotture",
          "Per renderlo più trasparente"
        ],
        "c": 1,
        "sp": "Un raffreddamento rapido crea tensioni che possono far rompere il vetro anche a distanza di tempo."
      }
    ]
  }
]);
