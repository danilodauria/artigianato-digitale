/* ==========================================================================
   Artigianato Digitale · Botteghe, parte prima
   Dati editoriali originali: storia, presente, futuro, materiali, lavorazioni,
   restauro, sicurezza e quiz.
   Licenza dei contenuti: CC BY-SA 4.0 · Danilo D'Auria
   ========================================================================== */

window.NP = window.NP || {};
NP.botteghe = NP.botteghe || [];

NP.botteghe.push(...[
  {
    "id": "legno",
    "numero": 1,
    "nome": "Falegname",
    "titolo": "Legno e arredi",
    "icona": "🪵",
    "colore": "#a9713a",
    "soft": "#f2e3cc",
    "claim": "Dalla tavola grezza al mobile che dura tre generazioni.",
    "intro": "Il legno è il materiale più generoso e più imprevedibile: vive, si muove, racconta gli anni. Imparare a leggerlo prima ancora di tagliarlo è il primo gesto del falegname.",
    "durata": "6 ore di studio",
    "notaMateriali": "Ogni essenza ha un carattere: durezza, venatura, stabilità, profumo. Scegliere il legno giusto è metà del lavoro.",
    "notaLavorazioni": "Le lavorazioni del legno seguono un ordine preciso: prima si prepara la materia, poi si costruisce, infine si protegge.",
    "materiali": [
      {
        "nome": "Abete e pino",
        "testo": "Legni teneri, chiari, facili da lavorare e economici. Ottimi per strutture, rivestimenti e mobili semplici. Hanno venatura marcata e nodi frequenti, che vanno asciugati bene per non fessurarsi."
      },
      {
        "nome": "Rovere",
        "testo": "Duro, pesante, ricco di tannini: resiste all'acqua e all'usura. È il legno dei mobili importanti, dei pavimenti e delle botti. La venatura larga e il colore caldo lo rendono riconoscibile a colpo d'occhio."
      },
      {
        "nome": "Faggio",
        "testo": "Duro e compatto, senza venature appariscenti: si presta alla curvatura a vapore e alla tornitura. Assorbe bene le vernici e le tinte, per questo è amato nella produzione di sedute."
      },
      {
        "nome": "Noce e ciliegio",
        "testo": "Legni nobili dal colore bruno-dorato che si scurisce con la luce. Il noce è stabile e si lavora con precisione; il ciliegio è più tenero e regala una patina calda nel tempo."
      },
      {
        "nome": "Compensato e multistrato",
        "testo": "Sfoglie di legno incollate a fibre incrociate: restano stabili e non si deformano come il legno massello. Sono l'ossatura nascosta di molti mobili moderni."
      },
      {
        "nome": "MDF e truciolare",
        "testo": "Pannelli di fibre o trucioli pressati con colla. Economici e uniformi, ideali per superfici laccate; temono l'umidità e vanno sempre protetti sui bordi."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Piallatura e squadratura",
        "testo": "Rendere una tavola piatta, diritta e a squadro. Si parte dalla faccia di riferimento, poi si lavora lo spessore e i bordi: se la prima faccia è sbagliata, tutto il resto è sbagliato."
      },
      {
        "nome": "Fresatura e profilatura",
        "testo": "Con la fresatrice si creano scanalature, incastri, bordi arrotondati e modanature. La velocità di avanzamento e la direzione del taglio decidono la qualità della finitura."
      },
      {
        "nome": "Tornitura",
        "testo": "Il legno gira e la mano guida lo scalpello. Gambe, colonne e manici nascono così: un gesto continuo che richiede occhio, polso fermo e molta prova."
      },
      {
        "nome": "Giunzioni",
        "testo": "Tenone e mortasa, coda di rondine, incastro a coda di topo, biscotto, domino. Ogni giunzione risponde a una forza diversa: trazione, compressione, torsione."
      },
      {
        "nome": "Incollaggio e levigatura",
        "testo": "La colla vinilica lavora meglio su superfici pulite e ben accostate. Si leviga per gradi, dalla grana grossa alla fine, sempre nel senso della venatura."
      },
      {
        "nome": "Finitura",
        "testo": "Olio, cera, gommalacca, vernice. La finitura non copre soltanto: protegge dall'umidità e dal tatto, e cambia il modo in cui la venatura risponde alla luce."
      }
    ],
    "sicurezza": [
      "Rispetta la direzione di taglio: il rinculo della sega circolare è la causa più frequente di incidenti gravi.",
      "Usa sempre il cuneo divisore e la protezione della lama, e non lavorare mai con le mani vicine alla linea di taglio.",
      "Le polveri di legno sono infiammabili e dannose per i polmoni: aspirazione accesa e mascherina con filtro adeguato.",
      "Nessun anello, orologio o manica larga vicino ad alberi rotanti e frese.",
      "Vernici e solventi si conservano lontano da fiamme e in locali ventilati, con i loro imballaggi originali.",
      "I ferri vanno affilati e registrati: un utensile spuntato richiede più forza e scivola più facilmente."
    ],
    "dpi": "Occhiali a maschera, mascherina antipolvere, cuffie o tappi per il rumore, calzature antinfortunistiche. Guanti solo per movimentare i materiali, mai per lavorare vicino a lame e frese.",
    "schede": [
      {
        "id": "l1",
        "titolo": "Dal tronco alla tavola: il viaggio del legno",
        "storia": "Per secoli il legno è stato il materiale universale: case, navi, attrezzi, mobili, ponti. Le corporazioni dei falegnami medievali custodivano i segreti degli incastri e il marchio della bottega. Nei cantieri delle cattedrali si costruivano impalcature e centine in legno, opere che oggi chiameremmo ingegneria.",
        "presente": "Oggi la filiera è industriale ma la logica è la stessa: il tronco viene abbattuto in inverno, segato in tavole, stagionato all'aria o in forno e poi selezionato. Un legno ben stagionato perde gran parte dell'acqua senza deformarsi: è il tempo che regala stabilità.",
        "futuro": "La sfida è la tracciabilità: legno certificato, filiere corte, recupero degli scarti e pannelli riciclati. Cresce anche il legno ingegnerizzato, come il CLT, che porta il materiale della bottega nei grattacieli.",
        "punti": [
          "Il legno è igroscopico: assorbe e rilascia umidità e cambia dimensione.",
          "La stagionatura lenta riduce crepe e deformazioni.",
          "Ogni tavola ha un centro e un esterno con comportamento diverso."
        ]
      },
      {
        "id": "l2",
        "titolo": "Leggere la venatura e il comportamento del legno",
        "storia": "I vecchi falegnami riconoscevano l'essenza dal profumo e dal peso prima ancora di guardarla. La conoscenza era orale, tramandata di bottega in bottega, e comprendeva i difetti del legno come parte del carattere del materiale.",
        "presente": "Oggi sappiamo che il legno si muove soprattutto in larghezza, molto poco in lunghezza. Per questo i pannelli larghi si costruiscono con listelli alternati o con impiallacciatura su supporto stabile. Nodi, cretti e fibre inclinate vanno valutati in base alla funzione del pezzo.",
        "futuro": "Sensori e simulazioni aiutano a prevedere le deformazioni, ma la lettura a occhio resta indispensabile in bottega. Materiali compositi e trattamenti termici ampliano la scelta senza eliminare la materia naturale.",
        "punti": [
          "Il legno lavora in larghezza: prevedi sempre un margine di movimento.",
          "La fibra inclinata indebolisce il pezzo e va evitata in punti critici.",
          "La tavola tagliata al cuore si muove di più di quella tagliata in periferia."
        ]
      },
      {
        "id": "l3",
        "titolo": "Giunzioni: la forza senza chiodi",
        "storia": "Gli incastri sono la firma del falegname. La coda di rondine compare già in mobili egizi e cinesi antichi, e nelle casse medievali era simbolo di maestria. Un buon incastro tiene senza colla: la colla serve a fissarlo, non a salvare il lavoro.",
        "presente": "Accanto agli incastri tradizionali convivono sistemi moderni come biscotto, domino e minifix. La scelta dipende da forze in gioco, estetica e possibilità di smontaggio. Un mobile progettato bene prevede il movimento del legno anche nelle giunzioni.",
        "futuro": "La falegnameria digitale unisce precisione a memoria: macchine CNC tagliano incastri complessi, ma il progetto resta una scelta di chi conosce il comportamento del materiale. Cresce il mobile smontabile e riparabile.",
        "punti": [
          "La coda di rondine resiste alla trazione, il tenone alla compressione.",
          "Un incastro preciso richiede misurazione, tracciatura e tagli di riferimento.",
          "La vite tiene, la giunzione strutturale fa durare."
        ]
      },
      {
        "id": "l4",
        "titolo": "La struttura del mobile e la sua geometria",
        "storia": "Dalla cassa a mobilio alle cassettoni rinascimentali, il mobile è sempre stato un problema di geometria: squadro, paralleli, piani che portano peso. I maestri usavano false squadre e dime di legno costruite per ogni lavoro.",
        "presente": "Oggi si progetta su CAD e si taglia con macchine a controllo numerico, ma il montaggio resta manuale. Un mobile stabile ha una struttura portante chiara, schiene che irrigidiscono, e appoggi che distribuiscono il carico.",
        "futuro": "La stampa 3D del legno e i pannelli stampati ampliano le forme possibili. Il focus si sposta sulla riparabilità: viti accessibili, ricambi disponibili, giunzioni smontabili.",
        "punti": [
          "Lo squadro si verifica sulle diagonali, non a occhio.",
          "La schiena del mobile è un elemento strutturale, non un dettaglio.",
          "Progettare la manutenzione significa rendere accessibili viti e incastri."
        ]
      },
      {
        "id": "l5",
        "titolo": "Il restauro del mobile antico",
        "storia": "Il restauro moderno nasce nel Novecento con il principio del minimo intervento: conservare prima di ripristinare. Per il legno significa rispettare patine, vecchie riparazioni e la storia dell'oggetto, evitando di trasformarlo in un mobile nuovo.",
        "presente": "Si studia la struttura, si verifica la presenza di tarlo, si consolidano le parti fragili e si pulisce senza aggredire. Le integrazioni si fanno con legno simile, riconoscibili a un esame ravvicinato, e la finitura deve essere compatibile con l'originale.",
        "futuro": "La diagnostica digitale (raggi X, scansioni, fotografia multispettrale) aiuta a vedere sotto la superficie. Crescono anche i materiali reversibili e i documenti di restauro che accompagnano l'opera nel tempo.",
        "punti": [
          "Prima si conserva, poi si integra: la patina è parte dell'opera.",
          "Ogni intervento deve essere reversibile e documentato.",
          "Attenzione ai trattamenti anti-tarlo aggressivi: possono danneggiare il legno e chi lo lavora."
        ]
      }
    ],
    "restauro": {
      "titolo": "Legno antico: diagnosi, pulitura, consolidamento",
      "testo": "Un mobile antico si presenta con una storia fatta di strati: vernici, cere, riparazioni, chiodi aggiunti. Il primo passo non è pulire, ma capire. Si osserva la struttura, si cercano segni di tarlo, si verifica se le parti sono originali o sostituite, si studia la finitura con luce radente.\n\nLa pulizia si fa per gradi, partendo dalla polvere e dai depositi superficiali, con prodotti delicati e prove in zona nascosta. Il consolidamento serve a restituire solidità senza cambiare forma: iniezioni di colla, inserti di legno, tasselli nelle parti mancanti. Le integrazioni devono essere riconoscibili e reversibili, mai mimetizzate in modo ingannevole.\n\nLa finitura è l'ultimo atto: proteggere senza cancellare. Una cera morbida o una gommalacca leggera rispettano la patina; una vernice nuova e lucida può distruggere il valore storico dell'oggetto.",
      "punti": [
        "Documenta con foto prima di toccare qualsiasi cosa.",
        "Prova sempre i prodotti in una zona poco visibile.",
        "Non sostituire parti originali se possono essere consolidate.",
        "Distingui il restauro dalla semplice riparazione funzionale.",
        "Per mobili di valore storico chiedi il parere di un restauratore abilitato."
      ],
      "avviso": "Su beni riconosciuti di interesse culturale servono autorizzazione e professionisti abilitati: il fai-da-te può causare la perdita definitiva del valore storico."
    },
    "digitale": {
      "titolo": "La falegnameria aumentata",
      "testo": "Il laboratorio digitale non sostituisce la mano: elimina le operazioni ripetitive e rende possibile ciò che a mano sarebbe troppo lento. Un disegno CAD diventa un percorso utensile, una dima, un pezzo unico. Il falegname resta il regista: decide materiale, tolleranze, senso della venatura.\n\nLa stampa 3D serve per dime, maniglie di prova, ricambi introvabili e prototipi di giunzioni. Il taglio laser incide nomi, crea intarsi e prepara cartoni per la curvatura. La scansione 3D permette di rilevare un mobile antico e progettare un inserto che si adatti alla sua forma reale.",
      "strumenti": [
        {
          "nome": "Disegno CAD 2D/3D",
          "testo": "Disegnare il mobile in scala, verificare ingombri e quote prima di tagliare: meno errori, meno spreco."
        },
        {
          "nome": "Fresatrice CNC",
          "testo": "Esegue fori, incastri e sagome complesse con precisione ripetibile. Richiede progetto, fissaggio e controllo del percorso."
        },
        {
          "nome": "Taglio e incisione laser",
          "testo": "Per intarsi, timbri, etichette e piccoli pezzi. Attenzione ai materiali: alcuni adesivi e vernici producono fumi tossici."
        },
        {
          "nome": "Scansione 3D",
          "testo": "Rileva forme irregolari e permette di ricostruire un pezzo mancante partendo dai frammenti originali."
        }
      ]
    },
    "quiz": [
      {
        "d": "Che cosa significa che il legno è igroscopico?",
        "o": [
          "Che è infiammabile",
          "Che assorbe e rilascia umidità cambiando dimensione",
          "Che non si può verniciare"
        ],
        "c": 1,
        "sp": "Il legno scambia umidità con l'aria e si dilata o ritira, soprattutto in larghezza: per questo si lasciano margini di movimento."
      },
      {
        "d": "In quale direzione il legno si muove di più?",
        "o": [
          "In lunghezza",
          "In larghezza e spessore",
          "Non si muove mai"
        ],
        "c": 1,
        "sp": "Il movimento è minimo lungo la fibra e massimo in larghezza: è il motivo per cui i pannelli larghi si costruiscono con listelli o sfoglie incrociate."
      },
      {
        "d": "Quale incastro resiste meglio alla trazione?",
        "o": [
          "La coda di rondine",
          "Il chiodo",
          "Il giunto a pettine semplice"
        ],
        "c": 0,
        "sp": "La coda di rondine si allarga verso l'estremità e si oppone allo sfilamento: è la giunzione storica per cassetti e casse."
      },
      {
        "d": "A cosa serve la stagionatura?",
        "o": [
          "A colorare il legno",
          "A ridurre l'umidità e stabilizzare il materiale",
          "A renderlo più pesante"
        ],
        "c": 1,
        "sp": "Stagionando, il legno perde acqua lentamente e riduce il rischio di crepe e deformazioni dopo la lavorazione."
      },
      {
        "d": "Qual è la prima regola del restauro di un mobile antico?",
        "o": [
          "Riverniciare tutto",
          "Conservare e documentare prima di intervenire",
          "Sostituire le parti rovinate"
        ],
        "c": 1,
        "sp": "Il minimo intervento e la documentazione vengono prima di ogni azione: si conserva la patina e si integra solo ciò che serve."
      },
      {
        "d": "Perché la direzione del taglio è importante con la sega circolare?",
        "o": [
          "Per risparmiare energia",
          "Perché un taglio nel verso sbagliato provoca rinculo",
          "Per ottenere un colore diverso"
        ],
        "c": 1,
        "sp": "Il rinculo è il rischio principale della sega circolare: si controlla con la corretta direzione di avanzamento e le protezioni."
      }
    ]
  },

  {
    "id": "fabbro",
    "numero": 2,
    "nome": "Fabbro",
    "titolo": "Ferro e metalli",
    "icona": "⚒️",
    "colore": "#5c6570",
    "soft": "#e6e9ec",
    "claim": "Il metallo non perdona: ma se lo capisci, ti ubbidisce.",
    "intro": "Il fabbro è l'artigiano che cambia forma al metallo con fuoco, forza e precisione. Dalla ringhiera al cancello, dall'attrezzo al restauro, il mestiere unisce fisica dei materiali e gesto artigiano.",
    "durata": "6 ore di studio",
    "notaMateriali": "La differenza tra un ferro e un acciaio non è estetica: è la quantità di carbonio e il modo in cui viene trattato.",
    "notaLavorazioni": "Scaldare, deformare, unire, proteggere: quattro verbi che riassumono la fucina.",
    "materiali": [
      {
        "nome": "Ferro dolce",
        "testo": "Basso contenuto di carbonio, morbido e saldabile: è il metallo classico del fabbro artistico. Si forgia con facilità e si presta a ringhiere, cancelli e ferramenta decorativa."
      },
      {
        "nome": "Acciaio al carbonio",
        "testo": "Più duro e resistente del ferro dolce, si tempra e si rinvenisce. Con più carbonio diventa più duro ma anche più fragile: la scelta dipende dall'uso."
      },
      {
        "nome": "Acciaio inossidabile",
        "testo": "Contiene cromo che forma una pellicola protettiva. Resiste alla ruggine ma va saldato con procedure dedicate: il calore eccessivo può togliergli la protezione."
      },
      {
        "nome": "Alluminio",
        "testo": "Leggero, tenero, ottimo per strutture e arredi moderni. Non arrugginisce ma si ossida; si salda con tecniche specifiche come il TIG."
      },
      {
        "nome": "Rame e ottone",
        "testo": "Metalli non ferrosi dal colore caldo, usati per decori, lampade, serramenti e restauri. Il rame si ossida in verde, l'ottone si lucida o si lascia patinare."
      },
      {
        "nome": "Ghisa",
        "testo": "Ferro con molto carbonio, fuso in forme complesse: pesante e rigido, tipico di radiatori, panchine e macchine antiche. Si salda con difficoltà e va trattata con rispetto."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Forgiatura",
        "testo": "Il metallo scaldato diventa plastico e si deforma con martello e incudine. La temperatura giusta si riconosce dal colore: dal rosso scuro al giallo chiaro."
      },
      {
        "nome": "Tempra e rinvenimento",
        "testo": "Riscaldare e raffreddare rapidamente indurisce l'acciaio; il rinvenimento successivo riduce la fragilità. È il cuore della metallurgia del fabbro."
      },
      {
        "nome": "Saldatura",
        "testo": "Elettrodo, MIG/MAG, TIG: ogni tecnica ha il suo campo. La giunzione è forte se il metallo è pulito, la corrente giusta e la mano costante."
      },
      {
        "nome": "Taglio termico",
        "testo": "La fiamma ossiacetilenica o il plasma separano il metallo. Il taglio plasma è veloce e preciso, il cannello è insostituibile in cantiere su spessori elevati."
      },
      {
        "nome": "Piega e calandratura",
        "testo": "Presse e calandre curvano lamiere e profilati. Si calcola il ritorno elastico: il metallo, dopo la piega, tende a tornare indietro di qualche grado."
      },
      {
        "nome": "Protezione e finitura",
        "testo": "Zincatura, brunitura, verniciatura a polvere. Proteggere il ferro significa prima pulirlo: la ruggine sotto la vernice torna sempre."
      }
    ],
    "sicurezza": [
      "Mai saldare o tagliare vicino a materiali infiammabili: le scintille viaggiano lontano.",
      "Schermo facciale con vetro attivo o maschera da saldatura: la luce dell'arco danneggia la retina.",
      "Guanti da saldatore, grembiule di cuoio e calzature chiuse: le scintille bruciano anche i vestiti.",
      "Aspirazione dei fumi di saldatura: i fumi metallici sono tossici e vanno allontanati dalla zona di respiro.",
      "Bombole sempre in verticale, legate e lontane dal calore; mai oliare i riduttori di ossigeno.",
      "Prima di saldare un serbatoio o un tubo chiuso, verifica che sia vuoto e ventilato: il rischio di esplosione è reale."
    ],
    "dpi": "Maschera o schermo da saldatura, guanti di cuoio, grembiule, maniche lunghe, calzature antinfortunistiche. Protezioni acustiche per molatura e taglio.",
    "schede": [
      {
        "id": "f1",
        "titolo": "La fucina: fuoco, aria e metallo",
        "storia": "La forgiatura è una delle tecniche più antiche dell'umanità: già nell'età del ferro si scaldavano i metalli in forni a carbone e si battevano sull'incudine. Le fucine medievali producevano attrezzi, armi, ferri per cavalli e chiodi, e ogni villaggio aveva la sua.",
        "presente": "Oggi la fucina artigiana convive con macchine industriali. Il fabbro usa forgia a gas, martinetti, presse e saldatrici, ma conserva il gesto della forgiatura per elementi decorativi e restauri. La ringhiera di un palazzo storico può richiedere un pezzo riforgiato a mano.",
        "futuro": "La forgiatura artistica resta un presidio di qualità. Crescono le tecniche a basso impatto, il recupero del ferro storico e l'uso del digitale per progettare elementi ornamentali e calcolare le strutture.",
        "punti": [
          "Il colore del metallo indica la temperatura e quindi la lavorabilità.",
          "La forgiatura allunga la fibra del metallo e ne migliora la resistenza.",
          "Un pezzo forgiato a mano ha segni unici: sono parte del valore."
        ]
      },
      {
        "id": "f2",
        "titolo": "Conoscere l'acciaio: tempra e rinvenimento",
        "storia": "La scoperta della tempra cambiò la storia delle armi e degli attrezzi: un acciaio raffreddato bruscamente diventa durissimo. Per secoli la ricetta era un segreto di bottega, tramandato con prove e errori.",
        "presente": "Oggi conosciamo la struttura cristallina: scaldando e raffreddando si trasforma la martensite, e il rinvenimento riduce le tensioni interne. Il fabbro esperto riconosce il colore di rinvenimento sulla superficie lucidata.",
        "futuro": "Forni a induzione e controlli di temperatura rendono il trattamento più ripetibile. Nuovi acciai e trattamenti superficiali permettono lame e attrezzi più tenaci, ma la logica resta la stessa: durezza contro tenacità.",
        "punti": [
          "Troppa durezza significa fragilità: la lama si scheggia.",
          "Il rinvenimento è obbligatorio dopo la tempra.",
          "Ogni acciaio ha la sua curva di trattamento: non si improvvisa."
        ]
      },
      {
        "id": "f3",
        "titolo": "Saldare: unire due metalli",
        "storia": "Dalla fucina a forgia, la saldatura moderna nasce con l'elettricità: l'arco elettrico permette di fondere i metalli con precisione. Nel Novecento la saldatura diventa la tecnica che tiene insieme ponti, navi e grattacieli.",
        "presente": "Elettrodo rivestito per l'officina e il cantiere, MIG/MAG per produzioni veloci, TIG per precisione e metalli sottili. Ogni tecnica richiede preparazione del bordo, pulizia e controllo della giunzione.",
        "futuro": "Saldatura robotizzata e monitoraggio in tempo reale convivono con il lavoro artigiano. La saldatura laser si diffonde su spessori sottili e su materiali difficili.",
        "punti": [
          "Metallo pulito, corrente giusta, mano costante: tre condizioni per una buona saldatura.",
          "Il TIG è lento ma preciso, il MIG è veloce ma meno controllabile.",
          "Una saldatura va controllata visivamente: porosità e cricche non si nascondono."
        ]
      },
      {
        "id": "f4",
        "titolo": "Ferro battuto, arte e restauro",
        "storia": "Il ferro battuto ha lasciato capolavori in cancelli, lanterni, ringhiere e insegne. Le botteghe artigiane europee del Seicento e Settecento svilupparono un repertorio di volute e foglie che ancora oggi identifica interi centri storici.",
        "presente": "Il restauro di un cancello antico richiede di capire la tecnica originale, pulire la ruggine senza rovinare la superficie, riforgiare i pezzi mancanti e proteggere con prodotti compatibili. La zincatura a caldo è efficace ma cambia l'aspetto: va valutata con cautela.",
        "futuro": "Tecnologie come la pulitura laser e i rivestimenti trasparenti permettono di conservare la patina. Il digitale aiuta a rilevare le forme e a ricostruire elementi decorativi complessi.",
        "punti": [
          "La ruggine è una malattia del ferro: va fermata, non solo coperta.",
          "La sabbiatura aggressiva cancella i segni della forgiatura.",
          "La protezione trasparente conserva la lettura storica del manufatto."
        ]
      },
      {
        "id": "f5",
        "titolo": "Metalli, energia e ambiente",
        "storia": "La metallurgia ha accompagnato l'industrializzazione e con essa l'aumento dei consumi energetici. Il ferro è ancora oggi il metallo più prodotto al mondo, e il riciclo dell'acciaio è una pratica consolidata da decenni.",
        "presente": "L'acciaio è riciclabile all'infinito senza perdere qualità. Le officine artigiane recuperano sfridi e rottami, ma devono gestire fumi, polveri e bagni di trattamento secondo norme precise.",
        "futuro": "Acciaio prodotto con idrogeno, forni elettrici e filiere di recupero riducono le emissioni. Il fabbro del futuro sarà anche un progettista attento al ciclo di vita del manufatto.",
        "punti": [
          "L'acciaio è uno dei materiali più riciclati al mondo.",
          "Sfridi e polveri metalliche vanno smaltiti o recuperati correttamente.",
          "Progettare per smontaggio facilita il recupero a fine vita."
        ]
      }
    ],
    "restauro": {
      "titolo": "Metalli antichi: ruggine, patina, conservazione",
      "testo": "Il restauro del metallo parte dalla diagnosi: che metallo è, come è stato lavorato, quale corrosione lo aggredisce. Il ferro arrugginisce, il rame si copre di verde, l'ottone si annerisce, l'alluminio forma una pellicola opaca. Trattare tutti allo stesso modo è l'errore più comune.\n\nLa pulitura si fa per gradi, con metodi meccanici controllati o chimici specifici, sempre su piccole zone di prova. La patina nobile di un bronzo non è sporco: è parte della storia dell'opera e va conservata. Le integrazioni devono essere riconoscibili e reversibili.\n\nLa protezione finale deve essere compatibile con il metallo e con l'ambiente: cere microcristalline, oli specifici, vernici trasparenti reversibili. Su opere di interesse storico la scelta va condivisa con un restauratore.",
      "punti": [
        "Identifica il metallo prima di scegliere il trattamento.",
        "La patina può essere valore, non difetto.",
        "Evita prodotti acidi forti su superfici antiche.",
        "Documenta ogni fase con fotografie.",
        "Su beni tutelati serve l'autorizzazione della soprintendenza."
      ],
      "avviso": "I fumi e i bagni chimici per la pulitura dei metalli sono pericolosi: vanno usati con aspirazione, guanti e smaltimento corretto."
    },
    "digitale": {
      "titolo": "Officina digitale: progettare il ferro prima di scaldarlo",
      "testo": "Il fabbro digitale disegna in 3D la ringhiera, verifica gli ingombri e produce una dima di montaggio. La piegatrice a controllo numerico ripete angoli al decimo di grado, mentre il taglio laser prepara elementi decorativi da rifinire a mano.\n\nLa stampa 3D in metallo è ancora costosa per la piccola bottega, ma la stampa in plastica è utilissima per prototipi, mascherine di verniciatura e modelli in scala da mostrare al cliente. La scansione 3D rileva un cancello antico e permette di ricostruire la parte mancante senza toccare l'originale.",
      "strumenti": [
        {
          "nome": "CAD 3D e calcolo strutturale",
          "testo": "Dimensionare telai e staffe, verificare pesi e ancoraggi prima della realizzazione."
        },
        {
          "nome": "Taglio laser e plasma CNC",
          "testo": "Sagome ripetibili e precise, con bordi da rifinire a mano."
        },
        {
          "nome": "Piegatrice CNC",
          "testo": "Angoli costanti su serie di pezzi, con compensazione del ritorno elastico."
        },
        {
          "nome": "Scansione e reverse engineering",
          "testo": "Rilevare forme antiche e ricostruire ricambi introvabili."
        }
      ]
    },
    "quiz": [
      {
        "d": "Che cosa distingue principalmente un acciaio dal ferro dolce?",
        "o": [
          "Il colore",
          "Il contenuto di carbonio",
          "La lucidatura"
        ],
        "c": 1,
        "sp": "Il carbonio determina durezza, temprabilità e fragilità: è il parametro che guida la scelta del metallo."
      },
      {
        "d": "A cosa serve il rinvenimento dopo la tempra?",
        "o": [
          "A rendere il metallo più lucido",
          "A ridurre la fragilità e le tensioni interne",
          "A saldarlo meglio"
        ],
        "c": 1,
        "sp": "La tempra indurisce ma rende fragile: il rinvenimento riduce le tensioni e restituisce tenacità."
      },
      {
        "d": "Quale saldatura è più adatta a metalli sottili e di precisione?",
        "o": [
          "Elettrodo rivestito",
          "TIG",
          "Ossiacetilenica a grande fiamma"
        ],
        "c": 1,
        "sp": "Il TIG offre controllo fine dell'arco e del calore, ideale su spessori sottili e su acciaio inox."
      },
      {
        "d": "Che cos'è il ritorno elastico nella piegatura?",
        "o": [
          "La tendenza del metallo a tornare leggermente indietro dopo la piega",
          "Un difetto della saldatura",
          "Il rumore della piegatrice"
        ],
        "c": 0,
        "sp": "Il metallo si deforma in modo elastico oltre la piega: bisogna compensate l'angolo in più."
      },
      {
        "d": "Perché non si deve sabbiare in modo aggressivo un ferro battuto antico?",
        "o": [
          "Perché costa troppo",
          "Perché cancella i segni della forgiatura e la patina",
          "Perché rovina la sabbia"
        ],
        "c": 1,
        "sp": "La superficie racconta la tecnica: una pulitura troppo energica distrugge informazioni storiche e finitura."
      },
      {
        "d": "Qual è il rischio principale quando si salda un contenitore chiuso?",
        "o": [
          "Il raffreddamento troppo lento",
          "L'esplosione per gas o vapori residui",
          "La perdita di colore"
        ],
        "c": 1,
        "sp": "Serbatoi e tubi chiusi possono contenere vapori infiammabili: vanno svuotati, ventilati e verificati prima di scaldarli."
      }
    ]
  },

  {
    "id": "idraulico",
    "numero": 3,
    "nome": "Idraulico",
    "titolo": "Acqua e impianti",
    "icona": "🔧",
    "colore": "#2f6f86",
    "soft": "#e0eef2",
    "claim": "L'acqua trova sempre la strada. Il mestiere è darle quella giusta.",
    "intro": "L'idraulico governa un elemento che non si vede e non si ferma: l'acqua. Pressione, pendenza, tenuta e materiali sono le regole di un impianto che deve durare decenni senza perdere una goccia.",
    "durata": "6 ore di studio",
    "notaMateriali": "Il materiale giusto dipende da acqua, temperatura, pressione e luogo di posa. Non esiste un tubo buono per tutto.",
    "notaLavorazioni": "Un impianto ben fatto si riconosce dalla geometria: curve ampie, sostegni regolari, pendenze corrette e giunzioni accessibili.",
    "materiali": [
      {
        "nome": "Rame",
        "testo": "Storico, resistente e igienico. Si salda o si pressa, sopporta bene il calore ed è ideale per acqua sanitaria e riscaldamento. Costa più di altri materiali ma dura molto."
      },
      {
        "nome": "Multistrato (PEX-AL-PEX)",
        "testo": "Tubo in polietilene con anima di alluminio: mantiene la forma, si curva a mano e si collega a pressare. Ottimo compromesso tra flessibilità e rigidità."
      },
      {
        "nome": "PPR",
        "testo": "Polipropilene termosaldata: economico, adatto all'acqua calda, richiede attrezzi specifici e tempi di saldatura corretti. Sensibile ai raggi UV."
      },
      {
        "nome": "PVC",
        "testo": "Usato soprattutto per gli scarichi: leggero, economico, resistente agli agenti chimici. Si incolla con solvente o si giunta con anelli."
      },
      {
        "nome": "PE-X e polietilene",
        "testo": "Flessibile e resistente, usato per acquedotti e impianti a pavimento. Non va esposto al sole e richiede raccordi meccanici o a pressare."
      },
      {
        "nome": "Ottone e ghisa",
        "testo": "L'ottone è il metallo dei raccordi e delle valvole; la ghisa resiste allo scarico pesante e all'acustica negli edifici storici."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Filettatura",
        "testo": "Si taglia la filettatura sul tubo con filiera e si avvita il raccordo con canapa o teflon. La tenuta nasce dal filetto, non dalla forza."
      },
      {
        "nome": "Pressatura",
        "testo": "Raccordi a pressare con guarnizione interna: veloci e affidabili se il tubo è inserito a fondo e la pinza è corretta. Ogni raccordo va controllato."
      },
      {
        "nome": "Saldobrasatura",
        "testo": "Il rame si unisce con lega e flusso. La fiamma scalda il giunto, non la lega: la capillarità tira il metallo fuso dentro il raccordo."
      },
      {
        "nome": "Curvatura",
        "testo": "Curvare il tubo senza schiacciarlo: la curva ampia riduce le perdite di carico e le vibrazioni. Si usa la molla o la curvatrice."
      },
      {
        "nome": "Dimensionamento",
        "testo": "Diametro e portata vanno calcolati in base ai punti di erogazione e alla pressione disponibile. Un tubo troppo piccolo fa calare la pressione."
      },
      {
        "nome": "Prova di tenuta",
        "testo": "Si prova l'impianto in pressione prima di chiuderlo. Ogni giunto va ispezionato: meglio una prova in più che un muro da rompere."
      }
    ],
    "sicurezza": [
      "Prima di intervenire chiudi l'acqua e verifica che non ci sia pressione residua.",
      "Mai saldare vicino a materiali infiammabili: la fiamma del cannello è invisibile in piena luce.",
      "Attenzione all'acqua calda: prima di aprire, lascia raffreddare l'impianto o usa guanti termici.",
      "Il gas non è acqua: gli impianti gas richiedono abilitazione specifica e prove di tenuta dedicate.",
      "Ventila i locali quando usi solventi e colle per PVC.",
      "Verifica che il sifone e gli scarichi siano accessibili per la manutenzione."
    ],
    "dpi": "Guanti da lavoro, occhiali di protezione (soprattutto per saldatura e taglio), calzature antiscivolo, ginocchiere per posa a terra. Mascherina per vapori di solvente.",
    "schede": [
      {
        "id": "i1",
        "titolo": "L'acqua in città: acquedotti e fognature",
        "storia": "Gli acquedotti romani portavano l'acqua per decine di chilometri con pendenze calcolate a mano, usando gravità e pietra. Le fognature di Roma, come la Cloaca Maxima, sono un esempio di ingegneria idraulica antica ancora studiata.",
        "presente": "Oggi l'acqua arriva con reti in pressione, serbatoi e stazioni di sollevamento. Ogni edificio ha un allacciamento, un contatore e una rete interna che separa acqua potabile e scarichi.",
        "futuro": "Reti intelligenti con sensori di perdita, recupero delle acque piovane e separazione delle acque grigie riducono i consumi. Il mestiere diventa sempre più manutenzione e diagnosi.",
        "punti": [
          "L'acqua potabile e quella di scarico devono restare separate.",
          "La pressione di rete non è costante: va verificata prima di progettare.",
          "Una perdita nascosta può consumare più di un intero condominio."
        ]
      },
      {
        "id": "i2",
        "titolo": "L'impianto idrico di casa",
        "storia": "Fino al Novecento l'acqua in casa era un lusso: pozzi, fontane e secchi. La diffusione dei bagni interni ha trasformato il mestiere e ha imposto regole di igiene e sicurezza.",
        "presente": "L'impianto parte dal contatore, passa da un riduttore di pressione, alimenta i punti di erogazione e termina con scarichi e sifoni. La scelta dei diametri e la posizione dei collettori determinano comfort e consumi.",
        "futuro": "Impianti a collettore con tubi dedicati, docce a basso consumo e recupero del calore dell'acqua di scarico sono le direzioni più interessanti.",
        "punti": [
          "Ogni punto di erogazione dovrebbe avere una valvola di intercettazione.",
          "Il riduttore di pressione protegge tubi e rubinetti.",
          "Un impianto ben progettato riduce i tempi di attesa dell'acqua calda."
        ]
      },
      {
        "id": "i3",
        "titolo": "Scarichi: pendenza, sifone, ventilazione",
        "storia": "Gli scarichi antichi erano canali a cielo aperto; la svolta arriva con i sifoni, che con un semplice tappo d'acqua bloccano i gas. La ventilazione delle colonne è diventata una regola fondamentale dell'igiene urbana.",
        "presente": "Le acque nere e grigie scorrono per gravità con pendenze minime stabilite dalle norme. Il sifone deve restare pieno, la colonna va ventilata e gli scarichi non devono mai scaricare in fogna senza trattamento.",
        "futuro": "Separazione alla fonte, recupero di calore e sistemi di filtrazione locale stanno cambiando il modo di progettare gli scarichi.",
        "punti": [
          "Senza ventilazione il sifone si svuota e risalgono gli odori.",
          "La pendenza corretta evita depositi e rumore.",
          "Unisci solo ciò che è compatibile: grassi e solidi non vanno in fogna."
        ]
      },
      {
        "id": "i4",
        "titolo": "Acqua calda e riscaldamento",
        "storia": "Dalla stufa a legna ai termosifoni, il riscaldamento centralizzato ha cambiato le case del Novecento. Le caldaie murali hanno poi portato acqua calda e calore in ogni appartamento.",
        "presente": "Caldaie a condensazione, pompe di calore e impianti a pavimento lavorano a temperature più basse e consumano meno. Il bilanciamento dei circuiti è la parte più trascurata e più importante.",
        "futuro": "Pompe di calore, accumuli e domotica spingono verso impianti ibridi e autoconsumo. La manutenzione periodica resta obbligatoria e decisiva.",
        "punti": [
          "Un impianto sbilanciato scalda male anche se la caldaia è potente.",
          "La temperatura di mandata bassa è amica delle pompe di calore.",
          "La manutenzione della caldaia è obbligatoria per legge."
        ]
      },
      {
        "id": "i5",
        "titolo": "Bagni storici: restauro e compatibilità",
        "storia": "Palazzi e alberghi storici conservano vasche in ghisa smaltata, rubinetterie in ottone e tubazioni in piombo. Il restauro di questi ambienti richiede di conciliare comfort moderno e conservazione.",
        "presente": "Si recuperano rubinetti e vasche, si sostituiscono le tubazioni mantenendo i passaggi, si aggiungono valvole e sicurezze. Materiali nuovi e antichi convivono con raccordi dedicati.",
        "futuro": "Componenti su misura stampati in 3D e finiture compatibili permettono di conservare l'aspetto storico con prestazioni moderne.",
        "punti": [
          "Il piombo è pericoloso: va rimosso o incapsulato da professionisti.",
          "Conserva rubinetteria e ceramiche originali quando possibile.",
          "Ogni modifica in edifici vincolati richiede autorizzazione."
        ]
      }
    ],
    "restauro": {
      "titolo": "Impianti antichi: cosa conservare e cosa sostituire",
      "testo": "In un edificio storico l'impianto idraulico è spesso un mosaico di epoche: tubi in piombo, ferro zincato, rame. Il restauro impiantistico non significa distruggere: significa capire cosa è recuperabile e cosa è un rischio.\n\nIl piombo e l'amianto vanno riconosciuti e trattati da professionisti. Le tubazioni in ferro zincato possono essere pulite ma spesso sono ostruite: la diagnosi con telecamera evita interventi inutili. Rubinetti e sanitari storici si smontano, si puliscono e si riparano con guarnizioni nuove.\n\nLa compatibilità è la parola chiave: un impianto nuovo deve dialogare con i muri, i passaggi e le finiture esistenti, senza tagliare travi o indebolire strutture.",
      "punti": [
        "Riconosci i materiali pericolosi prima di intervenire.",
        "La telecamera ispeziona senza demolire.",
        "Conserva i componenti di valore, sostituisci ciò che è irrecuperabile.",
        "Documenta i passaggi esistenti prima di rifare un bagno.",
        "Su immobili vincolati servono autorizzazioni e professionalità."
      ],
      "avviso": "Piombo, amianto e gas richiedono abilitazioni specifiche: non sono interventi da fai-da-te."
    },
    "digitale": {
      "titolo": "Idraulica digitale: misurare prima di rompere",
      "testo": "Termocamere e sonde acustiche trovano le perdite senza demolire. Il rilievo con laser o fotogrammetria ricostruisce il bagno in 3D e permette di progettare il nuovo impianto senza sorprese. Il CAD calcola diametri e pendenze, mentre il preventivo digitale mostra al cliente cosa si paga.\n\nNel restauro, la scansione 3D di un ambiente storico consente di progettare percorsi impiantistici nascosti e di documentare lo stato di fatto prima e dopo l'intervento.",
      "strumenti": [
        {
          "nome": "Termocamera",
          "testo": "Individua dispersioni e perdite dalle differenze di temperatura, senza aprire muri."
        },
        {
          "nome": "Sonda acustica",
          "testo": "Ascolta il rumore della perdita e ne stima la posizione."
        },
        {
          "nome": "Rilievo 3D",
          "testo": "Riproduce l'ambiente con misure reali per progettare impianti e rivestimenti."
        },
        {
          "nome": "CAD impiantistico",
          "testo": "Disegna percorsi, diametri e pendenze con verifiche automatiche."
        }
      ]
    },
    "quiz": [
      {
        "d": "Perché gli scarichi devono avere una ventilazione?",
        "o": [
          "Per raffreddare l'acqua",
          "Per evitare che il sifone si svuoti e risalgano gli odori",
          "Per aumentare la pressione"
        ],
        "c": 1,
        "sp": "La ventilazione mantiene in equilibrio le pressioni nella colonna: senza di essa il sifone si svuota e i gas risalgono."
      },
      {
        "d": "Quale materiale è più adatto per acqua calda sanitaria e riscaldamento?",
        "o": [
          "PVC",
          "Rame",
          "Polietilene non trattato"
        ],
        "c": 1,
        "sp": "Il rame resiste bene ad alta temperatura e pressione ed è igienico; il PVC è tipico degli scarichi."
      },
      {
        "d": "Quando va fatta la prova di tenuta?",
        "o": [
          "Dopo aver chiuso i muri",
          "Prima di chiudere tracce e muri",
          "Solo dopo un anno"
        ],
        "c": 1,
        "sp": "La prova in pressione si fa a impianto aperto e ispezionabile: è l'unico modo per intervenire senza demolire."
      },
      {
        "d": "Che cosa fa il riduttore di pressione?",
        "o": [
          "Aumenta la portata",
          "Riduce la pressione in ingresso a un valore sicuro",
          "Filtra le impurità"
        ],
        "c": 1,
        "sp": "Protegge tubi, rubinetti e apparecchi da pressioni eccessive, frequenti ai piani bassi."
      },
      {
        "d": "Quale intervento richiede sempre un professionista abilitato?",
        "o": [
          "Sostituire un flessibile della doccia",
          "Modificare un impianto a gas",
          "Pulire un sifone"
        ],
        "c": 1,
        "sp": "Gli impianti gas sono soggetti ad abilitazione e prove specifiche: non sono lavori fai-da-te."
      },
      {
        "d": "Che cosa caratterizza il tubo multistrato?",
        "o": [
          "È solo plastica",
          "Ha anima di alluminio tra strati di polietilene",
          "È rigido come il ferro"
        ],
        "c": 1,
        "sp": "L'anima di alluminio mantiene la forma e limita la dilatazione, unendo flessibilità e stabilità."
      }
    ]
  },

  {
    "id": "elettricista",
    "numero": 4,
    "nome": "Elettricista",
    "titolo": "Impianti elettrici",
    "icona": "⚡",
    "colore": "#b08a1e",
    "soft": "#f6edd4",
    "claim": "L'elettricità non si vede. Per questo va capita, non solo collegata.",
    "intro": "Un impianto elettrico è un sistema di sicurezza prima che di luce. Sezioni dei cavi, protezioni, messa a terra e verifiche sono ciò che separa un impianto che funziona da un impianto che protegge.",
    "durata": "6 ore di studio",
    "notaMateriali": "Cavi, tubi, quadri e protezioni si scelgono in base a potenza, percorso e ambiente. La norma di riferimento è la serie CEI 64-8.",
    "notaLavorazioni": "Un impianto si progetta prima di tracciare. Poi si posa, si cabla, si misura e si documenta.",
    "materiali": [
      {
        "nome": "Cavi elettrici",
        "testo": "Rame con isolamento in PVC o gomma. La sezione (1,5 - 2,5 - 4 - 6 mm²) dipende dalla corrente e dalla caduta di tensione. Il colore identifica funzione e fase."
      },
      {
        "nome": "Tubi corrugati",
        "testo": "Proteggono i cavi e permettono la sostituzione futura. Si posano nei muri o sotto traccia con curve ampie e scatole di derivazione accessibili."
      },
      {
        "nome": "Quadro elettrico",
        "testo": "Il cuore dell'impianto: contiene interruttori, differenziali, barre e morsetti. Deve essere ordinato, etichettato e accessibile."
      },
      {
        "nome": "Magnetotermico",
        "testo": "Protegge i cavi da sovraccarico e cortocircuito. Il valore va coordinato con la sezione del cavo: non è un interruttore qualsiasi."
      },
      {
        "nome": "Differenziale",
        "testo": "Interrompe il circuito quando una corrente dispersa supera la soglia (tipicamente 30 mA). È la protezione contro le scosse indirette."
      },
      {
        "nome": "Scaricatore SPD",
        "testo": "Protegge l'impianto e gli apparecchi dai picchi di tensione, sempre più frequenti con temporali e fotovoltaico."
      }
    ],
    "lavorazioni": [
      {
        "nome": "Progettazione e tracciatura",
        "testo": "Si definiscono punti luce, prese, carichi e percorsi. La tracciatura segue la struttura e prevede scatole accessibili."
      },
      {
        "nome": "Posa delle tubazioni",
        "testo": "Tubi fissati, curve ampie, nessuno schiacciamento. Il raggio di curva rispetta il diametro del tubo per permettere lo sfilaggio."
      },
      {
        "nome": "Sfilaggio dei conduttori",
        "testo": "Si infilano i cavi con la sonda e si lasciano margini nelle scatole. Rame danneggiato significa surriscaldamento."
      },
      {
        "nome": "Cablaggio del quadro",
        "testo": "Ordine, sezioni corrette, morsetti serrati e schema aggiornato. Un quadro disordinato è un rischio per chi ci mette le mani."
      },
      {
        "nome": "Misure elettriche",
        "testo": "Continuità di terra, resistenza di isolamento, impedenza dell'anello di guasto, prova del differenziale. Si misura, non si presume."
      },
      {
        "nome": "Documentazione e verifica",
        "testo": "Schema, relazione e dichiarazione di conformità accompagnano l'impianto. Senza documenti, un impianto non è finito."
      }
    ],
    "sicurezza": [
      "Togli tensione e verifica con il tester prima di lavorare: non fidarti dell'interruttore.",
      "Non lavorare mai da solo su impianti energizzati: le scariche possono essere fatali.",
      "Usa utensili isolati e guanti dielettrici per le verifiche in tensione.",
      "Il differenziale da 30 mA è una protezione, non una licenza a improvvisare.",
      "Non sovraccaricare prese e ciabatte: il surriscaldamento è la prima causa di incendio domestico.",
      "L'impianto di terra deve essere efficiente e verificato: senza terra il differenziale non protegge come deve."
    ],
    "dpi": "Guanti isolanti per lavori in tensione, calzature antinfortunistiche non conduttive, occhiali, indumenti non infiammabili. Utensili con isolamento certificato.",
    "schede": [
      {
        "id": "e1",
        "titolo": "Dalla lampadina alla rete elettrica",
        "storia": "L'illuminazione elettrica pubblica arriva alla fine dell'Ottocento: le città cambiano volto e nascono le prime reti in corrente alternata. In Italia l'elettrificazione delle case si completa nel secondo dopoguerra, con impianti semplici e spesso oggi da rifare.",
        "presente": "La rete funziona a corrente alternata con sistemi di protezione coordinati. Ogni abitazione ha un contatore, un impianto di terra e un quadro con protezioni differenziali e magnetotermiche.",
        "futuro": "Fotovoltaico, accumuli, colonnine di ricarica e domotica spostano l'attenzione sulla gestione dei carichi e sull'autoconsumo. L'elettricista diventa anche progettista di energia.",
        "punti": [
          "La corrente alternata permette di trasportare energia a distanza con perdite contenute.",
          "La terra è il riferimento di sicurezza di tutto l'impianto.",
          "La domotica non sostituisce le protezioni: le governa."
        ]
      },
      {
        "id": "e2",
        "titolo": "L'impianto civile e le norme",
        "storia": "Le norme elettriche nascono dall'incendio e dagli infortuni: i primi regolamenti imponevano sezioni minime e isolamenti. Oggi la serie CEI 64-8 definisce come progettare e verificare un impianto.",
        "presente": "Un impianto civile prevede circuiti separati per luce, prese, cucina e altri carichi, con protezioni coordinate. La dichiarazione di conformità è obbligatoria per legge e accompagna l'immobile.",
        "futuro": "Norme sempre più orientate a sicurezza, efficienza e ricarica dei veicoli. Crescono i dispositivi di monitoraggio che segnalano guasti prima che diventino pericoli.",
        "punti": [
          "Il DM 37/08 regola gli impianti negli edifici e richiede la dichiarazione di conformità.",
          "Ogni circuito ha la sua protezione coordinata con il cavo.",
          "Le scatole di derivazione devono restare accessibili."
        ]
      },
      {
        "id": "e3",
        "titolo": "Il differenziale salva la vita",
        "storia": "Il differenziale nasce per proteggere le persone, non gli apparecchi. Misura la differenza tra corrente entrante e uscente: se una parte va verso terra attraverso un corpo, scatta in pochi millisecondi.",
        "presente": "Il differenziale da 30 mA è lo standard per le prese e i circuiti accessibili. Va provato periodicamente con il tasto di test e verificato con strumento. Il magnetotermico da solo non protegge dalle scosse.",
        "futuro": "Differenziali di tipo A, F, B per inverter e ricariche, con autotest e comunicazione. La protezione diventa intelligente ma il principio resta lo stesso.",
        "punti": [
          "Il differenziale misura la dispersione verso terra.",
          "Il tasto di test va premuto periodicamente.",
          "Differenziale e magnetotermico hanno compiti diversi e complementari."
        ]
      },
      {
        "id": "e4",
        "titolo": "Fotovoltaico, accumulo e domotica",
        "storia": "Il fotovoltaico nasce per i satelliti e arriva sui tetti negli anni Novanta. Con gli incentivi e il calo dei prezzi diventa accessorio comune, cambiando il rapporto tra casa e rete.",
        "presente": "Un impianto fotovoltaico richiede inverter, protezioni, scaricatori e coordinamento con la rete. L'accumulo permette di usare l'energia prodotta la sera, ma va dimensionato sui consumi reali.",
        "futuro": "Comunità energetiche, ricarica bidirezionale e gestione automatica dei carichi sono le frontiere. La qualità dell'installazione conta più della potenza dichiarata.",
        "punti": [
          "L'inverter va protetto con SPD e differenziale adeguato.",
          "L'accumulo si dimensiona sui consumi serali, non sulla moda.",
          "Le comunità energetiche richiedono progetti e regole condivise."
        ]
      },
      {
        "id": "e5",
        "titolo": "Impianti in edifici storici",
        "storia": "Chiese, palazzi e musei hanno impianti aggiunti in epoche diverse, spesso con tubi visti e quadri nascosti. L'elettrificazione di un monumento è un equilibrio tra sicurezza e rispetto dell'architettura.",
        "presente": "Si usano percorsi invisibili, canaline in colore, apparecchi a bassa tensione e protezioni selettive. Le verifiche periodiche sono fondamentali: un guasto in un luogo affollato ha conseguenze gravi.",
        "futuro": "Illuminazione LED a basso impatto, sensori e gestione remota riducono consumi e manutenzione, con particolare attenzione alla conservazione delle superfici.",
        "punti": [
          "Nei beni culturali ogni foro e passaggio va autorizzato.",
          "Illuminare un'opera significa anche non danneggiarla con il calore.",
          "La selettività delle protezioni evita blackout in ambienti affollati."
        ]
      }
    ],
    "restauro": {
      "titolo": "Rifare un impianto senza cancellare la storia",
      "testo": "In un edificio antico l'impianto elettrico è spesso il documento delle abitudini di chi lo ha abitato: punti luce aggiunti, campanelli, vecchie prese in bachelite. Conservare non significa lasciare tutto com'è: significa scegliere cosa ha valore e cosa è pericoloso.\n\nLe vecchie prese e interruttori in porcellana o bachelite possono essere recuperati e resi sicuri, oppure conservati come memoria e disattivati. I cavi in tessuto e gomma sono spesso degradati e vanno sostituiti. Le tracce nuove vanno fatte con criteri che rispettino intonaci e affreschi.\n\nIl progetto impiantistico deve essere integrato con la diagnostica architettonica: dove passano i cavi, cosa si può forare, quali superfici sono vincolate.",
      "punti": [
        "Distingui i componenti storici di valore da quelli pericolosi.",
        "Non riattivare cavi in tessuto o gomma degradata.",
        "Documenta i percorsi prima di chiudere le tracce.",
        "Su immobili vincolati serve autorizzazione preventiva.",
        "Prevedi verifiche periodiche, non solo l'installazione."
      ],
      "avviso": "Gli impianti elettrici richiedono progetto e dichiarazione di conformità da parte di professionisti abilitati: non sono materia di fai-da-te."
    },
    "digitale": {
      "titolo": "Impianti intelligenti, mestiere concreto",
      "testo": "Il CAD elettrico disegna schemi e quadri, calcola le sezioni e produce la documentazione. Le pinze amperometriche e i tester con memoria registrano le misure e le trasmettono allo smartphone. La termocamera trova i morsetti allentati prima che diventino un incendio.\n\nLa domotica permette di controllare luci, clima e consumi, ma va progettata con lo stesso rigore degli impianti tradizionali: se la rete cade, la casa deve restare sicura. Nell'artigianato digitale, l'elettricista è spesso chi alimenta e controlla le macchine del laboratorio.",
      "strumenti": [
        {
          "nome": "CAD elettrico",
          "testo": "Schemi, distinte materiali e quadri leggibili, aggiornati a ogni modifica."
        },
        {
          "nome": "Strumenti di misura digitali",
          "testo": "Tester, pinza, megaohmmetro e verificatore di differenziali con registrazione delle prove."
        },
        {
          "nome": "Termocamera",
          "testo": "Rivela surriscaldamenti in quadri e morsetti prima del guasto."
        },
        {
          "nome": "Domotica",
          "testo": "Gestione di luci, clima e carichi con protocolli affidabili e fallback manuale."
        }
      ]
    },
    "quiz": [
      {
        "d": "Qual è la funzione del differenziale?",
        "o": [
          "Proteggere i cavi dal sovraccarico",
          "Interrompere il circuito in caso di dispersione verso terra",
          "Aumentare la tensione"
        ],
        "c": 1,
        "sp": "Il differenziale confronta le correnti in entrata e uscita: una differenza indica dispersione, tipicamente attraverso un corpo o un guasto."
      },
      {
        "d": "Che cosa protegge il magnetotermico?",
        "o": [
          "Le persone dalle scosse",
          "Il cavo da sovraccarico e cortocircuito",
          "Gli apparecchi dalle sovratensioni"
        ],
        "c": 1,
        "sp": "Il magnetotermico interviene su sovracorrenti; la protezione dalle scosse è affidata al differenziale e all'impianto di terra."
      },
      {
        "d": "Quale documento è obbligatorio al termine di un impianto?",
        "o": [
          "Un preventivo",
          "La dichiarazione di conformità",
          "Una foto del quadro"
        ],
        "c": 1,
        "sp": "Il DM 37/08 richiede la dichiarazione di conformità rilasciata dall'installatore abilitato, con allegati progetto e schema."
      },
      {
        "d": "Perché la messa a terra è fondamentale?",
        "o": [
          "Per ridurre la bolletta",
          "Per offrire un percorso sicuro alla corrente di guasto",
          "Per migliorare la ricezione TV"
        ],
        "c": 1,
        "sp": "La terra porta la corrente di guasto verso il dispersore, facendo scattare le protezioni e limitando la tensione sulle masse."
      },
      {
        "d": "Prima di lavorare su un circuito, che cosa devi fare?",
        "o": [
          "Toccare il filo per sentire",
          "Togliere tensione e verificare con lo strumento",
          "Chiamare il vicino"
        ],
        "c": 1,
        "sp": "La verifica di assenza di tensione con strumento idoneo è obbligatoria: l'interruttore aperto non è una garanzia sufficiente."
      },
      {
        "d": "Perché non si deve sovraccaricare una ciabatta?",
        "o": [
          "Perché consuma più energia",
          "Perché il surriscaldamento può provocare un incendio",
          "Perché si scarica"
        ],
        "c": 1,
        "sp": "Prese multiple economiche e carichi elevati surriscaldano contatti e cavi: è una delle principali cause di incendio domestico."
      }
    ]
  }
]);
