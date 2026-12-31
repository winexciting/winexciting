/* ============================================================
   WINEXCITING — Dati delle regioni
   Per aggiungere una regione: copiare un blocco e compilarlo.
   Ordine delle regioni: da nord-ovest a sud (l'ordine nel file è quello del sito).
   Per le foto: aggiungere il file in /public/images e indicare
   il nome (senza estensione) nel campo "img".
   ============================================================ */

export const REGIONI = [
  {
    slug: "langhe",
    nome: "Langhe",
    zona: "Piemonte",
    paese: "italia",
    img: "langhe",
    coord: [44.62, 7.99],
    vitigni: ["Nebbiolo", "Barbera", "Dolcetto", "Moscato"],
    denominazioni: ["Barolo DOCG", "Barbaresco DOCG", "Langhe DOC", "Barbera d'Alba DOC"],
    intro: [
      "Colline patrimonio UNESCO, nebbie autunnali e il tartufo bianco d'Alba: le Langhe sono il cuore nobile del vino italiano. Qui il Nebbiolo dà vita a Barolo e Barbaresco, rossi capaci di attraversare i decenni, prodotti da una costellazione di piccoli cru che i langhetti chiamano 'sorì'.",
      "È una terra di contadini diventati leggenda, dove ogni paese — La Morra, Serralunga, Castiglione Falletto, Neive — racconta una sfumatura diversa dello stesso vitigno. Da vivere lentamente, tra una cantina scavata nel tufo e una merenda sinoira al tramonto.",
    ],
    tour: {
      titolo: "Langhe: Barolo e nocciole",
      durata: "2 giorni",
      descrizione:
        "Tra La Morra e Serralunga d'Alba: tre cantine storiche, una verticale di Barolo e una merenda sinoira con vista sui vigneti patrimonio UNESCO.",
      tappe: [
        "Giorno 1 — La Morra: belvedere, pranzo in osteria e visita con degustazione in una cantina storica del Barolo",
        "Giorno 1 — Barolo: il borgo, il castello e il Museo del Vino (WiMu)",
        "Giorno 2 — Serralunga d'Alba e Castiglione Falletto: due cru a confronto, verticale guidata",
        "Giorno 2 — Alba: passeggiata nel centro storico e merenda sinoira di congedo",
      ],
    },
    cantine: [
      { nome: "Marchesi di Barolo", comune: "Barolo (CN)", visite: "Visite e degustazioni su prenotazione", sito: "marchesibarolo.com" },
      { nome: "Fontanafredda", comune: "Serralunga d'Alba (CN)", visite: "Tour del villaggio storico e degustazioni", sito: "fontanafredda.it" },
      { nome: "Ceretto", comune: "Alba (CN)", visite: "Visite su prenotazione, architettura contemporanea tra i filari", sito: "ceretto.com" },
      { nome: "Vietti", comune: "Castiglione Falletto (CN)", visite: "Degustazioni su appuntamento", sito: "vietti.com" },
      { nome: "Pio Cesare", comune: "Alba (CN)", visite: "Cantina storica nel centro di Alba, su prenotazione", sito: "piocesare.it" },
    ],
  },
  {
    slug: "franciacorta",
    nome: "Franciacorta",
    zona: "Lombardia",
    paese: "italia",
    img: "franciacorta",
    coord: [45.6, 10.02],
    vitigni: ["Chardonnay", "Pinot Nero", "Pinot Bianco", "Erbamat"],
    denominazioni: ["Franciacorta DOCG", "Curtefranca DOC", "Sebino IGT"],
    intro: [
      "A meno di un'ora da Milano, tra il lago d'Iseo e le colline moreniche, la Franciacorta è la patria del metodo classico italiano: rifermentazione in bottiglia, lunghi affinamenti sui lieviti e uno stile che non teme il confronto con la Champagne.",
      "Il territorio è compatto e perfetto da esplorare in bicicletta: maison eleganti, vigneti curati come giardini e il lago sempre all'orizzonte. Ideale per un weekend di bollicine, anche per chi parte da zero.",
    ],
    tour: {
      titolo: "Franciacorta in bicicletta",
      durata: "1 giorno",
      descrizione:
        "Pedalata dolce tra Erbusco e il lago d'Iseo, con soste in due maison per capire il metodo classico italiano, calice alla mano.",
      tappe: [
        "Mattina — Erbusco: visita e degustazione in una grande maison, con focus sul metodo classico",
        "Pranzo — Trattoria tra i vigneti con abbinamento Franciacorta",
        "Pomeriggio — Pedalata verso le Torbiere del Sebino e sosta in una cantina biologica",
        "Tramonto — Aperitivo sul lago d'Iseo",
      ],
    },
    cantine: [
      { nome: "Ca' del Bosco", comune: "Erbusco (BS)", visite: "Percorso tra arte e cantina, su prenotazione", sito: "cadelbosco.com" },
      { nome: "Bellavista", comune: "Erbusco (BS)", visite: "Visite e degustazioni su prenotazione", sito: "bellavistawine.it" },
      { nome: "Guido Berlucchi", comune: "Corte Franca (BS)", visite: "Le cantine storiche di palazzo Lana, su prenotazione", sito: "berlucchi.it" },
      { nome: "Barone Pizzini", comune: "Provaglio d'Iseo (BS)", visite: "Pioniere del biologico in Franciacorta, visite guidate", sito: "baronepizzini.it" },
      { nome: "Contadi Castaldi", comune: "Adro (BS)", visite: "Degustazioni nella ex fornace, su prenotazione", sito: "contadicastaldi.it" },
    ],
  },
  {
    slug: "alto-adige",
    nome: "Alto Adige",
    zona: "Trentino-Alto Adige",
    paese: "italia",
    img: "altoadige",
    coord: [46.45, 11.3],
    vitigni: ["Lagrein", "Schiava", "Gewürztraminer", "Pinot Bianco"],
    denominazioni: ["Alto Adige DOC", "Santa Maddalena", "Terlano", "Valle Isarco"],
    intro: [
      "Vigneti tra le Alpi: dalle colline di Bolzano alle terrazze della Valle Isarco, l'Alto Adige è uno dei territori più vari del vino italiano.",
      "L'Alto Adige DOC si divide in sottozone — Colli di Bolzano, Meranese, Santa Maddalena, Terlano, Valle Isarco e Valle Venosta — e racconta tre vitigni autoctoni: Schiava, Lagrein e Gewürztraminer, che prende il nome da Termeno (Tramin in tedesco). Accanto a loro Pinot Bianco, Sauvignon e Riesling, per bianchi freschi e longevi. La Strada del Vino dell'Alto Adige, fondata nel 1964 e una delle più antiche d'Italia, scende da Bolzano verso sud tra Caldaro, Termeno e Magrè; più a nord, in Valle Isarco, l'Abbazia di Novacella produce vino dal 1142.",
    ],
    tour: {
      titolo: "Alto Adige: la Strada del Vino",
      durata: "3 giorni",
      descrizione:
        "Da Terlano a Magrè lungo la Strada del Vino, con una salita finale in Valle Isarco: bianchi longevi, Lagrein, Gewürztraminer e una cantina monastica del 1142.",
      tappe: [
        "Giorno 1 — Terlano: la cantina cooperativa e i suoi bianchi da invecchiamento",
        "Giorno 1 — Bolzano: il centro storico e un calice di Lagrein",
        "Giorno 2 — Caldaro: il lago, il Museo del Vino e la tenuta biodinamica di Manincor",
        "Giorno 2 — Termeno: il paese del Gewürztraminer e la sua cantina cooperativa",
        "Giorno 2 — Magrè: la tenuta Löwengang di Alois Lageder, al sud della Strada del Vino",
        "Giorno 3 — Valle Isarco: l'Abbazia di Novacella, i suoi vigneti e i bianchi di montagna",
      ],
    },
    cantine: [
      { nome: "Cantina Terlano", comune: "Terlano (BZ)", visite: "Cooperativa del 1893 nota per i bianchi longevi, visite guidate su richiesta", sito: "cantina-terlano.com" },
      { nome: "Manincor", comune: "Caldaro (BZ)", visite: "Tenuta biodinamica con la cantina costruita sotto le vigne, visite su prenotazione", sito: "manincor.com" },
      { nome: "Cantina Tramin", comune: "Termeno (BZ)", visite: "Cooperativa del 1898 nel paese del Gewürztraminer, wine shop e visite guidate", sito: "cantinatramin.it" },
      { nome: "Alois Lageder", comune: "Magrè (BZ)", visite: "Tenuta Löwengang tra arte e biodinamica, visite su richiesta", sito: "aloislageder.eu" },
      { nome: "Abbazia di Novacella", comune: "Varna (BZ)", visite: "Cantina monastica attiva dal 1142, visite ai vigneti con degustazione su prenotazione", sito: "kloster-neustift.it" },
    ],
  },
  {
    slug: "valpolicella",
    nome: "Valpolicella",
    zona: "Veneto",
    paese: "italia",
    img: "valpolicella",
    coord: [45.53, 10.9],
    vitigni: ["Corvina", "Corvinone", "Rondinella", "Molinara"],
    denominazioni: ["Amarone della Valpolicella DOCG", "Recioto DOCG", "Valpolicella Ripasso DOC", "Valpolicella DOC"],
    intro: [
      "Alle spalle di Verona, tra marogne (i muretti a secco) e ciliegi, la Valpolicella è la terra dell'appassimento: le uve riposano per mesi nei fruttai prima di diventare Amarone, uno dei rossi più celebri e potenti d'Italia.",
      "Le tre valli — Fumane, Marano e Negrar — custodiscono ville venete, pievi romaniche e cantine che vanno dal garage artigianale alla grande maison. E Verona, con la sua Arena, è a un quarto d'ora.",
    ],
    tour: {
      titolo: "Valpolicella: la via dell'Amarone",
      durata: "2 giorni",
      descrizione:
        "Dai fruttai dove riposano le uve alle cantine storiche di Fumane e Negrar: un viaggio nell'appassimento, con Verona come gran finale.",
      tappe: [
        "Giorno 1 — Fumane e Marano: visita a un fruttaio e degustazione verticale di Amarone",
        "Giorno 1 — Cena in agriturismo tra i vigneti con Ripasso e piatti veronesi",
        "Giorno 2 — Negrar e San Giorgio di Valpolicella: pieve romanica e cantina artigianale",
        "Giorno 2 — Verona: passeggiata nel centro storico e calice di congedo in enoteca",
      ],
    },
    cantine: [
      { nome: "Allegrini", comune: "Fumane (VR)", visite: "Visite a Villa della Torre e degustazioni", sito: "allegrini.it" },
      { nome: "Masi", comune: "Sant'Ambrogio di Valpolicella (VR)", visite: "Wine experience e visite su prenotazione", sito: "masi.it" },
      { nome: "Tommasi", comune: "Pedemonte (VR)", visite: "Visite alla cantina storica di famiglia", sito: "tommasi.com" },
      { nome: "Bertani", comune: "Grezzana (VR)", visite: "Villa storica e cantine ottocentesche, su prenotazione", sito: "bertani.net" },
      { nome: "Speri", comune: "Pedemonte (VR)", visite: "Storica famiglia della Valpolicella Classica, visite su prenotazione", sito: "speri.com" },
    ],
  },
  {
    slug: "prosecco",
    nome: "Prosecco",
    zona: "Veneto",
    paese: "italia",
    img: "prosecco",
    coord: [45.9, 12.04],
    vitigni: ["Glera", "Verdiso", "Bianchetta Trevigiana", "Perera"],
    denominazioni: ["Conegliano Valdobbiadene Prosecco Superiore DOCG", "Rive", "Cartizze"],
    intro: [
      "Le colline UNESCO: tra Conegliano e Valdobbiadene i vigneti si arrampicano su pendii ripidissimi e il Prosecco Superiore diventa un paesaggio da percorrere.",
      "Qui nasce il Conegliano Valdobbiadene Prosecco Superiore DOCG (DOC dal 1969, DOCG dal 2009), da uve Glera coltivate su pendii ripidi: le Rive, dalle vigne più scoscese, e il Cartizze, il grand cru del territorio, appena 108 ettari tra Santo Stefano e Saccol. Dal 2019 le colline sono Patrimonio UNESCO. La Strada del Prosecco, istituita nel 1966 e prima strada del vino riconosciuta in Italia, collega Conegliano, dove nel 1876 è nata la prima Scuola Enologica italiana, a Valdobbiadene, passando per Refrontolo, Follina e Cison di Valmarino.",
    ],
    tour: {
      titolo: "Prosecco: la Strada del Prosecco",
      durata: "2 giorni",
      descrizione:
        "Da Conegliano a Valdobbiadene lungo la prima strada del vino d'Italia: borghi, un mulino del Seicento, un'abbazia cistercense e le cantine dove nasce il Prosecco Superiore.",
      tappe: [
        "Giorno 1 — Conegliano: il centro storico e la partenza della Strada del Prosecco",
        "Giorno 1 — Refrontolo: il Molinetto della Croda, mulino del Seicento nella roccia, e un pranzo con prodotti locali",
        "Giorno 1 — Follina e Cison di Valmarino: l'abbazia cistercense e il borgo di Castel Brando",
        "Giorno 2 — Valdobbiadene: visita e degustazione in una cantina storica e i vigneti del Cartizze",
        "Giorno 2 — Parco della Filandetta: l'ex filanda con cantina, vigneto biologico e sala degustazione (su prenotazione)",
      ],
    },
    cantine: [
      { nome: "Nino Franco", comune: "Valdobbiadene (TV)", visite: "Una delle cantine più antiche di Valdobbiadene (1919), visite su prenotazione", sito: "ninofranco.it" },
      { nome: "Bisol", comune: "Santo Stefano di Valdobbiadene (TV)", visite: "Cantina storica nella zona del Cartizze, visite e degustazioni su prenotazione", sito: "bisol.it" },
      { nome: "Bortolomiol", comune: "Valdobbiadene (TV)", visite: "Parco della Filandetta: ex filanda con cantina e vigneto biologico, su prenotazione", sito: "bortolomiol.com" },
      { nome: "Ruggeri", comune: "Valdobbiadene (TV)", visite: "Cantina del 1950 con un piccolo vigneto di Cartizze, visite e degustazioni", sito: "ruggeri.it" },
      { nome: "Adami", comune: "Colbertaldo di Vidor (TV)", visite: "Prosecco da singolo vigneto (Vigneto Giardino), visite su prenotazione", sito: "adamiprosecco.it" },
    ],
  },
  {
    slug: "chianti-classico",
    nome: "Chianti Classico",
    zona: "Toscana",
    paese: "italia",
    img: "chianti",
    coord: [43.47, 11.32],
    vitigni: ["Sangiovese", "Canaiolo", "Colorino"],
    denominazioni: ["Chianti Classico DOCG", "Chianti Classico Riserva", "Gran Selezione"],
    intro: [
      "Tra Firenze e Siena, il Chianti Classico è l'immagine stessa della Toscana: colline a onde, cipressi, borghi in pietra e il Gallo Nero che dal Trecento marchia i vini di questo territorio.",
      "Il Sangiovese qui trova la sua espressione più elegante, tra castelli medievali trasformati in cantine e pievi immerse nei boschi. Greve, Panzano, Radda, Gaiole e Castellina sono le tappe di un itinerario senza tempo.",
    ],
    tour: {
      titolo: "Chianti Classico: la via del Gallo Nero",
      durata: "2 giorni",
      descrizione:
        "Da Greve a Castellina tra pievi, castelli e cantine simbolo del Sangiovese, con degustazione verticale e cena in fattoria.",
      tappe: [
        "Giorno 1 — Greve in Chianti: la piazza, il mercato e una cantina storica",
        "Giorno 1 — Panzano: degustazione al tramonto sulla 'conca d'oro'",
        "Giorno 2 — Radda e Gaiole: castello-cantina e verticale di Gran Selezione",
        "Giorno 2 — Castellina: passeggiata etrusca e cena in fattoria",
      ],
    },
    cantine: [
      { nome: "Barone Ricasoli — Castello di Brolio", comune: "Gaiole in Chianti (SI)", visite: "Castello, giardini e degustazioni", sito: "ricasoli.com" },
      { nome: "Antinori nel Chianti Classico", comune: "San Casciano V.P. (FI)", visite: "Cantina d'autore, visite su prenotazione", sito: "antinori.it" },
      { nome: "Castello di Ama", comune: "Gaiole in Chianti (SI)", visite: "Vino e arte contemporanea tra i vigneti", sito: "castellodiama.com" },
      { nome: "Fontodi", comune: "Panzano in Chianti (FI)", visite: "Biologico nella conca d'oro, su appuntamento", sito: "fontodi.com" },
      { nome: "Badia a Coltibuono", comune: "Gaiole in Chianti (SI)", visite: "Abbazia millenaria, visite e corsi di cucina", sito: "coltibuono.com" },
    ],
  },
  {
    slug: "bolgheri",
    nome: "Bolgheri",
    zona: "Toscana",
    paese: "italia",
    img: "bolgheri",
    coord: [43.23, 10.64],
    vitigni: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc", "Vermentino"],
    denominazioni: ["Bolgheri DOC", "Bolgheri Sassicaia DOC"],
    intro: [
      "Un viale di cipressi lungo cinque chilometri, il mare a un passo e i vigneti che hanno riscritto la storia del vino italiano: Bolgheri è la patria dei Supertuscan, nati negli anni Settanta dall'intuizione di piantare vitigni bordolesi sulla costa toscana.",
      "Sassicaia, Ornellaia, Masseto: nomi che hanno portato l'Italia sulle mappe dei collezionisti di tutto il mondo. Ma Bolgheri è anche un borgo minuscolo e romantico, perfetto per un weekend tra vino e Maremma.",
    ],
    tour: {
      titolo: "Bolgheri: i Supertuscan e il mare",
      durata: "2 giorni",
      descrizione:
        "Il viale dei cipressi, le cantine che hanno fatto la storia dei Supertuscan e la costa degli Etruschi: eleganza bordolese in salsa toscana.",
      tappe: [
        "Giorno 1 — Il viale dei cipressi e il borgo di Bolgheri",
        "Giorno 1 — Visita e degustazione in una cantina simbolo dei Supertuscan",
        "Giorno 2 — Castagneto Carducci e una cantina di nuova generazione",
        "Giorno 2 — Tramonto sulla costa degli Etruschi con Vermentino",
      ],
    },
    cantine: [
      { nome: "Tenuta San Guido", comune: "Bolgheri (LI)", visite: "La casa del Sassicaia, visite su prenotazione", sito: "tenutasanguido.com" },
      { nome: "Ornellaia", comune: "Bolgheri (LI)", visite: "Visite e degustazioni su appuntamento", sito: "ornellaia.com" },
      { nome: "Guado al Tasso — Antinori", comune: "Bolgheri (LI)", visite: "Tenuta nella piana bolgherese, su prenotazione", sito: "antinori.it" },
      { nome: "Le Macchiole", comune: "Bolgheri (LI)", visite: "Cantina familiare di culto, su appuntamento", sito: "lemacchiole.it" },
      { nome: "Grattamacco", comune: "Castagneto Carducci (LI)", visite: "Storica collina tra bosco e mare, su prenotazione", sito: "collemassari.it" },
    ],
  },
  {
    slug: "montalcino",
    nome: "Montalcino",
    zona: "Toscana",
    paese: "italia",
    img: "montalcino",
    coord: [43.06, 11.49],
    vitigni: ["Sangiovese Grosso", "Moscadello"],
    denominazioni: ["Brunello di Montalcino DOCG", "Rosso di Montalcino DOC", "Sant'Antimo DOC", "Moscadello di Montalcino DOC"],
    intro: [
      "Sopra la Val d'Orcia: il borgo del Brunello, con la Rocca del Trecento e i vigneti di Sangiovese che arrivano fino all'orizzonte.",
      "Il Brunello nasce a metà Ottocento dagli studi di Clemente Santi e del nipote Ferruccio Biondi Santi sul Sangiovese Grosso, e nel 1980 è tra i primi vini italiani a ottenere la DOCG. Si fa solo con uve Sangiovese e arriva in vendita almeno cinque anni dopo la vendemmia; il Rosso di Montalcino, dallo stesso vitigno, è la versione da bere prima. Tutto intorno, la Val d'Orcia: l'Abbazia romanica di Sant'Antimo, i borghi di Sant'Angelo in Colle e Castelnuovo dell'Abate, i cipressi sulle colline.",
    ],
    tour: {
      titolo: "Montalcino: Brunello e Val d'Orcia",
      durata: "2 giorni",
      descrizione:
        "Dal borgo alla culla del Brunello, dalle colline di Sant'Angelo in Colle all'abbazia di Sant'Antimo: due giorni tra cantine storiche, panorami e tavole toscane.",
      tappe: [
        "Giorno 1 — Montalcino: la Rocca, i vicoli e un'enoteca per confrontare Rosso e Brunello",
        "Giorno 1 — Tenuta Greppo: visita alla cantina storica dove è nato il Brunello (su prenotazione)",
        "Giorno 2 — Sant'Angelo in Colle: la tenuta rinascimentale di Argiano e pranzo in trattoria nel borgo",
        "Giorno 2 — Castelnuovo dell'Abate: l'Abbazia di Sant'Antimo, capolavoro del romanico, e la cantina Mastrojanni",
        "Giorno 2 — Podere Le Ripi: visita privata e degustazione di vini biodinamici (su prenotazione)",
      ],
    },
    cantine: [
      { nome: "Biondi Santi — Tenuta Greppo", comune: "Montalcino (SI)", visite: "La cantina storica dove è nato il Brunello, visite su prenotazione", sito: "biondisanti.it" },
      { nome: "Mastrojanni", comune: "Castelnuovo dell'Abate (SI)", visite: "Cantina vicino all'Abbazia di Sant'Antimo, con wine resort e ristorante", sito: "mastrojanni.com" },
      { nome: "Podere Le Ripi", comune: "Montalcino (SI)", visite: "Cantina biodinamica, visite private e degustazioni su prenotazione", sito: "podereleripi.com" },
      { nome: "Argiano", comune: "Sant'Angelo in Colle (SI)", visite: "Tenuta rinascimentale con villa e cantine, visite su prenotazione", sito: "argiano.net" },
      { nome: "Casanova di Neri", comune: "Montalcino (SI)", visite: "Brunello di singola vigna a Podere Fiesole, degustazioni su prenotazione", sito: "casanovadineri.wine" },
      { nome: "Castiglion del Bosco", comune: "Montalcino (SI)", visite: "Wine Experience tra il vigneto Capanna e la cantina", sito: "castigliondelbosco.com" },
    ],
  },
  {
    slug: "irpinia",
    nome: "Irpinia",
    zona: "Campania",
    paese: "italia",
    img: "irpinia",
    coord: [40.95, 14.9],
    vitigni: ["Aglianico", "Fiano", "Greco", "Falanghina"],
    denominazioni: ["Taurasi DOCG", "Fiano di Avellino DOCG", "Greco di Tufo DOCG", "Irpinia DOC"],
    intro: [
      "L'Irpinia dei tre DOCG: nell'entroterra campano, tra colline e borghi in pietra, nascono Taurasi, Fiano di Avellino e Greco di Tufo.",
      "L'Irpinia corrisponde grosso modo alla provincia di Avellino ed è il cuore del vino campano: il Taurasi, da Aglianico, ha un disciplinare che richiede almeno 36 mesi di affinamento, di cui 12 in legno, mentre Fiano di Avellino e Greco di Tufo sono bianchi antichi, capaci di invecchiare. Accanto alle tre DOCG c'è l'Irpinia DOC, riconosciuta nel 2005, che comprende anche Falanghina e Coda di Volpe. Le cantine si trovano nei paesi collinari tra la valle del Sabato e quella del Calore, a pochi chilometri l'una dall'altra.",
    ],
    tour: {
      titolo: "Irpinia: la terra dei tre DOCG",
      durata: "2 giorni",
      descrizione:
        "Da Atripalda a Mirabella Eclano tra cantine storiche e tenute d'autore: Fiano, Greco e Aglianico nei luoghi in cui nascono.",
      tappe: [
        "Giorno 1 — Atripalda: le antiche cantine Mastroberardino e il museo d'impresa",
        "Giorno 1 — Sorbo Serpico: Feudi di San Gregorio e Borgo San Gregorio",
        "Giorno 1 — San Michele di Serino: la terrazza di Villa Raiano sulla valle del Sabato",
        "Giorno 2 — Montefusco: il borgo e la cantina Terredora, al centro delle tre DOCG",
        "Giorno 2 — Mirabella Eclano: la villa-cantina Quintodecimo tra i vigneti di Aglianico",
      ],
    },
    cantine: [
      { nome: "Mastroberardino", comune: "Atripalda (AV)", visite: "Famiglia storica dell'Irpinia, antiche cantine e museo d'impresa, visite su prenotazione", sito: "mastroberardino.com" },
      { nome: "Feudi di San Gregorio", comune: "Sorbo Serpico (AV)", visite: "Cantina del 1986 con architettura contemporanea e Borgo San Gregorio, visite con degustazione", sito: "feudi.it" },
      { nome: "Villa Raiano", comune: "San Michele di Serino (AV)", visite: "Cantina su una collina sopra la valle del Sabato, con terrazza panoramica e degustazioni", sito: "villaraiano.com" },
      { nome: "Terredora", comune: "Montefusco (AV)", visite: "Cantina di famiglia a Montefusco, al centro delle tre DOCG irpine", sito: "terredora.com" },
      { nome: "Quintodecimo", comune: "Mirabella Eclano (AV)", visite: "Villa-cantina di Luigi Moio circondata dai vigneti, visite su prenotazione", sito: "quintodecimo.it" },
    ],
  },
  {
    slug: "salento",
    nome: "Salento",
    zona: "Puglia",
    paese: "italia",
    img: "salento",
    coord: [40.4, 17.85],
    vitigni: ["Primitivo", "Negroamaro", "Susumaniello", "Malvasia Nera"],
    denominazioni: [
      "Primitivo di Manduria DOC",
      "Primitivo di Manduria Dolce Naturale DOCG",
      "Salice Salentino DOC",
      "Brindisi DOC",
      "Salento IGT",
    ],
    intro: [
      "Il tacco d'Italia tra Ionio e Adriatico: terra rossa, ulivi secolari e il Primitivo di Manduria.",
      "Il Salento è il regno del Primitivo, che attorno a Manduria dà rossi pieni e generosi, fino alla versione dolce naturale DOCG, e del Negroamaro, che a Salice Salentino diventa vino morbido e vellutato, con un fondo leggermente amarognolo. È anche un territorio di storie da visitare: una cooperativa del 1932 con un museo dedicato al Primitivo, palazzi seicenteschi che custodiscono cantine storiche, masserie restaurate e vitigni riscoperti come il Susumaniello, che a Brindisi ha trovato i suoi interpreti.",
    ],
    tour: {
      titolo: "Salento: Primitivo e Negroamaro",
      durata: "2 giorni",
      descrizione:
        "Dal Primitivo di Manduria al Negroamaro di Salice Salentino, fino al Susumaniello di Brindisi: due giorni tra museo del vino, palazzi storici e cantine di famiglia.",
      tappe: [
        "Giorno 1 — Manduria: Museo della Civiltà del Vino Primitivo e degustazione in cantina, poi passeggiata nel centro storico",
        "Giorno 1 — Cena in masseria con Primitivo in abbinamento ai piatti della tradizione salentina",
        "Giorno 2 — Salice Salentino: la cantina in un palazzo del Seicento e il Five Roses, il primo rosato imbottigliato in Italia",
        "Giorno 2 — Guagnano: visita e degustazione di Negroamaro e Primitivo in una cantina di famiglia",
        "Giorno 2 — Brindisi: Susumaniello da Tenute Rubino e calice di congedo vicino al porto",
      ],
    },
    cantine: [
      { nome: "Produttori di Manduria", comune: "Manduria (TA)", visite: "Cooperativa del 1932 con il Museo della Civiltà del Vino Primitivo, visite e degustazioni", sito: "www.produttoridimanduria.it" },
      { nome: "Leone de Castris", comune: "Salice Salentino (LE)", visite: "Cantine storiche in un palazzo del Seicento, visite su prenotazione", sito: "leonedecastris.com" },
      { nome: "Cantele", comune: "Guagnano (LE)", visite: "Cantina di famiglia, visite e degustazioni su prenotazione", sito: "cantele.it" },
      { nome: "Tenute Rubino", comune: "Brindisi (BR)", visite: "Visita in cantina con degustazione, focus sul Susumaniello", sito: "tenuterubino.com" },
      { nome: "Masseria Li Veli", comune: "Cellino San Marco (BR)", visite: "Masseria ottocentesca restaurata, progetto sui vitigni autoctoni", sito: "liveli.it" },
    ],
  },
  {
    slug: "marsala",
    nome: "Marsala",
    zona: "Sicilia",
    paese: "italia",
    img: "marsala",
    coord: [37.8, 12.45],
    vitigni: ["Grillo", "Catarratto", "Inzolia", "Nero d'Avola"],
    denominazioni: ["Marsala DOC", "Sicilia DOC"],
    intro: [
      "Il vino delle saline: all'estremo ovest della Sicilia, tra bagli ottocenteschi e vasche di sale, nasce il Marsala, il vino che dal 1773 viaggia per il mondo.",
      "La storia comincia nel 1773, quando il mercante inglese John Woodhouse approda nel porto di Marsala e scopre il vino perpetuo; dopo di lui arrivano Ingham e Whitaker e, nel 1833, Vincenzo Florio. Il Marsala nasce da uve bianche locali come Grillo, Catarratto, Inzolia e Damaschino, con la versione Rubino da uve rosse, e si affina per anni in botti di rovere. Il Grillo, incrocio tra Catarratto e Zibibbo, è oggi il vitigno simbolo della rinascita del territorio. Intorno alla città si trovano la laguna dello Stagnone, le saline con i mulini a vento e l'isola di Mozia.",
    ],
    tour: {
      titolo: "Marsala: tra saline e bagli",
      durata: "2 giorni",
      descrizione:
        "Dalle cantine storiche sul mare alle saline dello Stagnone, fino a Mozia e al baglio di Samperi: il Marsala nei luoghi in cui è nato.",
      tappe: [
        "Giorno 1 — Marsala: il centro storico, Porta Garibaldi e le cantine Florio sul mare",
        "Giorno 1 — Cantine Pellegrino: le botti storiche e la terrazza sulle Egadi",
        "Giorno 1 — Saline dello Stagnone: mulini a vento e tramonto sulle vasche",
        "Giorno 2 — Mozia: l'isola fenicia di San Pantaleo, nella laguna dello Stagnone",
        "Giorno 2 — Contrada Samperi: il baglio di Marco De Bartoli e il Vecchio Samperi",
        "Giorno 2 — Cantine storiche Donnafugata: botti, degustazione e ultimo assaggio",
      ],
    },
    cantine: [
      { nome: "Cantine Florio", comune: "Marsala (TP)", visite: "Fondata nel 1833, cantina in un baglio ottocentesco sul mare, visite guidate con degustazione", sito: "cantineflorio.it" },
      { nome: "Cantine Pellegrino", comune: "Marsala (TP)", visite: "Fondata nel 1880, botti storiche e terrazza sulle Egadi, visite e degustazioni", sito: "carlopellegrino.it" },
      { nome: "Donnafugata", comune: "Marsala (TP)", visite: "Cantine storiche della famiglia Rallo in città, visite e degustazioni tutto l'anno", sito: "donnafugata.it" },
      { nome: "Marco De Bartoli", comune: "Marsala (TP)", visite: "Baglio di Contrada Samperi, Vecchio Samperi e vino perpetuo, visite e degustazioni", sito: "marcodebartoli.com" },
    ],
  },
  {
    slug: "etna",
    nome: "Etna",
    zona: "Sicilia",
    paese: "italia",
    img: "etna",
    coord: [37.77, 15.05],
    vitigni: ["Nerello Mascalese", "Nerello Cappuccio", "Carricante"],
    denominazioni: ["Etna DOC (Rosso, Bianco, Rosato)"],
    intro: [
      "Vigneti fino a mille metri di quota, terrazze di pietra lavica e alberelli centenari sopravvissuti alla fillossera: sull'Etna si fa viticoltura eroica sul vulcano attivo più alto d'Europa.",
      "I Nerello danno rossi di eleganza quasi borgognona, il Carricante bianchi verticali e salini. Le contrade — Passopisciaro, Solicchiata, Milo — sono i 'cru' di una delle zone più entusiasmanti del vino mondiale, tra colate laviche e paesi barocchi.",
    ],
    tour: {
      titolo: "Etna: vini di fuoco",
      durata: "3 giorni",
      descrizione:
        "I vigneti più alti d'Europa, alberelli centenari su terrazze di pietra lavica e i Nerello che stanno conquistando il mondo.",
      tappe: [
        "Giorno 1 — Versante nord: le contrade di Castiglione di Sicilia e una verticale di Etna Rosso",
        "Giorno 2 — Randazzo e Passopisciaro: alberelli centenari e pranzo in vigna",
        "Giorno 2 — Milo: il regno del Carricante, degustazione di Etna Bianco Superiore",
        "Giorno 3 — Salita ai crateri sommitali (con guida) e calice di congedo a Taormina",
      ],
    },
    cantine: [
      { nome: "Benanti", comune: "Viagrande (CT)", visite: "Storica famiglia dell'Etna, visite e degustazioni", sito: "benanti.it" },
      { nome: "Tenuta delle Terre Nere", comune: "Randazzo (CT)", visite: "Contrade del versante nord, su prenotazione", sito: "tenutaterrenere.com" },
      { nome: "Passopisciaro — Vini Franchetti", comune: "Castiglione di Sicilia (CT)", visite: "Le contrade in purezza, su appuntamento", sito: "vinifranchetti.com" },
      { nome: "Pietradolce", comune: "Castiglione di Sicilia (CT)", visite: "Cantina contemporanea tra gli alberelli, su prenotazione", sito: "pietradolce.it" },
      { nome: "Barone di Villagrande", comune: "Milo (CT)", visite: "La più antica dell'Etna, visite e wine resort", sito: "villagrande.it" },
    ],
  },
];

/* Paesi per l'indice mondiale: quelli senza "attivo" appaiono come "in arrivo" */
export const PAESI = [
  { slug: "italia", nome: "Italia", attivo: true, descr: "12 regioni online — si cresce" },
  { slug: "francia", nome: "Francia", attivo: false, descr: "Borgogna, Bordeaux, Champagne, Rodano, Loira, Alsazia" },
  { slug: "spagna", nome: "Spagna", attivo: false, descr: "Rioja, Ribera del Duero, Priorat, Jerez" },
  { slug: "usa", nome: "Stati Uniti", attivo: false, descr: "Napa Valley, Sonoma, Willamette Valley" },
  { slug: "argentina", nome: "Argentina", attivo: false, descr: "Mendoza, Salta" },
  { slug: "cile", nome: "Cile", attivo: false, descr: "Maipo, Colchagua, Casablanca" },
  { slug: "australia", nome: "Australia", attivo: false, descr: "Barossa Valley, Yarra Valley, Margaret River" },
];
