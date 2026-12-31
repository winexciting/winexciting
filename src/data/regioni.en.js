/* ============================================================
   WINEXCITING — Traduzioni inglesi delle regioni
   Chiave = slug della regione in regioni.js.
   Campi: denominazioni (opzionale), intro[2], tour{...},
   visite[5] = descrizioni delle 5 cantine, nello stesso ordine.
   Se una regione non è qui, il sito mostra l'italiano.
   Nota: la card in home mostra intro[0] fino ai due punti (:).
   ============================================================ */

export const REGIONI_EN = {
  langhe: {
    intro: [
      "UNESCO-listed hills, autumn fog and the white truffle of Alba: the Langhe are the noble heart of Italian wine. Here Nebbiolo gives life to Barolo and Barbaresco, reds able to age for decades, made from a constellation of small crus that locals call 'sorì'.",
      "It is a land of farmers turned legends, where every village — La Morra, Serralunga, Castiglione Falletto, Neive — tells a different shade of the same grape. Best enjoyed slowly, between a cellar carved into the tufa and a merenda sinoira, the Piedmontese evening snack, at sunset.",
    ],
    tour: {
      titolo: "Langhe: Barolo and hazelnuts",
      durata: "2 days",
      descrizione:
        "Between La Morra and Serralunga d'Alba: three historic wineries, a vertical tasting of Barolo and a merenda sinoira overlooking the UNESCO-listed vineyards.",
      tappe: [
        "Day 1 — La Morra: viewpoint, lunch at an osteria and a tasting visit at a historic Barolo winery",
        "Day 1 — Barolo: the village, the castle and the WiMu wine museum",
        "Day 2 — Serralunga d'Alba and Castiglione Falletto: two crus compared, guided vertical tasting",
        "Day 2 — Alba: a stroll through the old town and a farewell merenda sinoira",
      ],
    },
    visite: [
      "Visits and tastings by reservation",
      "Tour of the historic village and tastings",
      "Visits by reservation, contemporary architecture among the vines",
      "Tastings by appointment",
      "Historic winery in the centre of Alba, by reservation",
    ],
  },

  franciacorta: {
    intro: [
      "Less than an hour from Milan, between Lake Iseo and the moraine hills, Franciacorta is the home of Italian metodo classico: second fermentation in the bottle, long ageing on the lees and a style that holds its own against Champagne.",
      "The area is compact and perfect to explore by bike: elegant maisons, vineyards kept like gardens and the lake always on the horizon. Ideal for a sparkling weekend, even for those starting from scratch.",
    ],
    tour: {
      titolo: "Franciacorta by bike",
      durata: "1 day",
      descrizione:
        "A gentle ride between Erbusco and Lake Iseo, with stops at two maisons to understand the Italian metodo classico, glass in hand.",
      tappe: [
        "Morning — Erbusco: visit and tasting at a major maison, focusing on metodo classico",
        "Lunch — Trattoria among the vineyards with a Franciacorta pairing",
        "Afternoon — Ride towards the Torbiere del Sebino nature reserve and a stop at an organic winery",
        "Sunset — Aperitivo on Lake Iseo",
      ],
    },
    visite: [
      "A path through art and winery, by reservation",
      "Visits and tastings by reservation",
      "The historic cellars of Palazzo Lana, by reservation",
      "Organic pioneer in Franciacorta, guided visits",
      "Tastings in a former brick kiln, by reservation",
    ],
  },

  valpolicella: {
    intro: [
      "Behind Verona, among marogne (dry-stone walls) and cherry trees, Valpolicella is the land of appassimento: grapes rest for months in fruttai (drying lofts) before becoming Amarone, one of Italy's most celebrated and powerful reds.",
      "The three valleys — Fumane, Marano and Negrar — hold Venetian villas, Romanesque parish churches and wineries ranging from artisanal garages to large maisons. And Verona, with its Arena, is a quarter of an hour away.",
    ],
    tour: {
      titolo: "Valpolicella: the Amarone route",
      durata: "2 days",
      descrizione:
        "From the fruttai where the grapes rest to the historic wineries of Fumane and Negrar: a journey into appassimento, with Verona as the grand finale.",
      tappe: [
        "Day 1 — Fumane and Marano: visit to a fruttaio (drying loft) and a vertical tasting of Amarone",
        "Day 1 — Dinner at an agriturismo among the vineyards with Ripasso and Veronese dishes",
        "Day 2 — Negrar and San Giorgio di Valpolicella: Romanesque parish church and an artisanal winery",
        "Day 2 — Verona: a walk through the old town and a farewell glass at a wine bar",
      ],
    },
    visite: [
      "Visits to Villa della Torre and tastings",
      "Wine experience and visits by reservation",
      "Visits to the historic family winery",
      "Historic villa and 19th-century cellars, by reservation",
      "Historic family of Valpolicella Classica, visits by reservation",
    ],
  },

  "chianti-classico": {
    intro: [
      "Between Florence and Siena, Chianti Classico is the very image of Tuscany: rolling hills, cypresses, stone villages and the Gallo Nero (the Black Rooster) that has marked the wines of this territory since the 14th century.",
      "Here Sangiovese finds its most elegant expression, among medieval castles turned into wineries and parish churches hidden in the woods. Greve, Panzano, Radda, Gaiole and Castellina are the stops of a timeless itinerary.",
    ],
    tour: {
      titolo: "Chianti Classico: the Gallo Nero route",
      durata: "2 days",
      descrizione:
        "From Greve to Castellina among parish churches, castles and wineries that are symbols of Sangiovese, with a vertical tasting and dinner at a farm.",
      tappe: [
        "Day 1 — Greve in Chianti: the square, the market and a historic winery",
        "Day 1 — Panzano: tasting at sunset over the 'conca d'oro'",
        "Day 2 — Radda and Gaiole: castle-winery and a vertical of Gran Selezione",
        "Day 2 — Castellina: an Etruscan walk and dinner at a farm",
      ],
    },
    visite: [
      "Castle, gardens and tastings",
      "Signature winery, visits by reservation",
      "Wine and contemporary art among the vineyards",
      "Organic in the 'conca d'oro', by appointment",
      "Thousand-year-old abbey, visits and cooking classes",
    ],
  },

  bolgheri: {
    intro: [
      "A five-kilometre avenue of cypresses, the sea a step away and vineyards that rewrote the history of Italian wine: Bolgheri is the home of the Super Tuscans, born in the 1970s from the idea of planting Bordeaux varieties on the Tuscan coast.",
      "Sassicaia, Ornellaia, Masseto: names that put Italy on the maps of collectors worldwide. But Bolgheri is also a tiny, romantic village, perfect for a weekend of wine and Maremma.",
    ],
    tour: {
      titolo: "Bolgheri: Super Tuscans and the sea",
      durata: "2 days",
      descrizione:
        "The avenue of cypresses, the wineries that made Super Tuscan history and the Etruscan Coast: Bordeaux elegance with a Tuscan twist.",
      tappe: [
        "Day 1 — The cypress avenue and the village of Bolgheri",
        "Day 1 — Visit and tasting at a landmark Super Tuscan winery",
        "Day 2 — Castagneto Carducci and a new-generation winery",
        "Day 2 — Sunset on the Etruscan Coast with Vermentino",
      ],
    },
    visite: [
      "Home of Sassicaia, visits by reservation",
      "Visits and tastings by appointment",
      "Estate on the Bolgheri plain, by reservation",
      "Cult family winery, by appointment",
      "Historic hill between woods and sea, by reservation",
    ],
  },

  marsala: {
    intro: [
      "The wine of the salt pans: in the far west of Sicily, among nineteenth-century bagli and salt pools, Marsala is born, the wine that has travelled the world since 1773.",
      "The story begins in 1773, when the English merchant John Woodhouse landed in the port of Marsala and discovered the perpetual wine; after him came Ingham and Whitaker and, in 1833, Vincenzo Florio. Marsala is made from local white grapes such as Grillo, Catarratto, Inzolia and Damaschino, with the Rubino version from red grapes, and ages for years in oak casks. Grillo, a cross between Catarratto and Zibibbo, is today the symbol of the area's revival. Around the town lie the Stagnone lagoon, the salt pans with their windmills and the island of Mozia.",
    ],
    tour: {
      titolo: "Marsala: between salt pans and bagli",
      durata: "2 days",
      descrizione:
        "From the historic cellars by the sea to the Stagnone salt pans, then Mozia and the Samperi baglio: Marsala where it was born.",
      tappe: [
        "Day 1 — Marsala: the old town, Porta Garibaldi and the Florio cellars by the sea",
        "Day 1 — Cantine Pellegrino: the historic casks and the terrace over the Egadi islands",
        "Day 1 — Stagnone salt pans: windmills and sunset over the pools",
        "Day 2 — Mozia: the Phoenician island of San Pantaleo, in the Stagnone lagoon",
        "Day 2 — Contrada Samperi: Marco De Bartoli's baglio and the Vecchio Samperi",
        "Day 2 — Donnafugata's historic cellars: casks, tasting and a last glass",
      ],
    },
    visite: [
      "Founded in 1833, winery in a nineteenth-century baglio by the sea, guided visits with tasting",
      "Founded in 1880, historic casks and a terrace over the Egadi islands, visits and tastings",
      "The Rallo family's historic cellars in town, visits and tastings all year round",
      "Baglio in Contrada Samperi, Vecchio Samperi and perpetual wine, visits and tastings",
    ],
  },
  etna: {
    intro: [
      "Vineyards up to a thousand metres above sea level, lava-stone terraces and centuries-old bush vines that survived phylloxera: on Etna, heroic viticulture is practised on Europe's tallest active volcano.",
      "The Nerello grapes give reds of almost Burgundian elegance, Carricante vertical, saline whites. The contrade — Passopisciaro, Solicchiata, Milo — are the 'crus' of one of the most exciting areas in world wine, among lava flows and Baroque towns.",
    ],
    tour: {
      titolo: "Etna: wines of fire",
      durata: "3 days",
      descrizione:
        "Europe's highest vineyards, centuries-old bush vines on lava-stone terraces and the Nerello grapes that are conquering the world.",
      tappe: [
        "Day 1 — North slope: the contrade of Castiglione di Sicilia and a vertical of Etna Rosso",
        "Day 2 — Randazzo and Passopisciaro: centuries-old bush vines and lunch in the vineyard",
        "Day 2 — Milo: the kingdom of Carricante, tasting of Etna Bianco Superiore",
        "Day 3 — Ascent to the summit craters (with a guide) and a farewell glass in Taormina",
      ],
    },
    visite: [
      "Historic Etna family, visits and tastings",
      "North-slope contrade, by reservation",
      "Single contrade in purity, by appointment",
      "Contemporary winery among the bush vines, by reservation",
      "The oldest on Etna, visits and wine resort",
    ],
  },

  irpinia: {
    intro: [
      "Irpinia of the three DOCGs: in inland Campania, among hills and stone villages, Taurasi, Fiano di Avellino and Greco di Tufo are born.",
      "Irpinia corresponds roughly to the province of Avellino and is the heart of Campanian wine: Taurasi, from Aglianico, must age for at least 36 months, 12 of them in wood, while Fiano di Avellino and Greco di Tufo are ancient whites that can age. Alongside the three DOCGs comes the Irpinia DOC, recognised in 2005, which also covers Falanghina and Coda di Volpe. The wineries sit in hill villages between the Sabato and Calore valleys, a few kilometres from one another.",
    ],
    tour: {
      titolo: "Irpinia: the land of the three DOCGs",
      durata: "2 days",
      descrizione:
        "From Atripalda to Mirabella Eclano among historic cellars and signature estates: Fiano, Greco and Aglianico where they are born.",
      tappe: [
        "Day 1 — Atripalda: the old Mastroberardino cellars and the company museum",
        "Day 1 — Sorbo Serpico: Feudi di San Gregorio and Borgo San Gregorio",
        "Day 1 — San Michele di Serino: the terrace of Villa Raiano over the Sabato valley",
        "Day 2 — Montefusco: the village and the Terredora winery, at the centre of the three DOCGs",
        "Day 2 — Mirabella Eclano: the Quintodecimo villa-winery among the Aglianico vineyards",
      ],
    },
    visite: [
      "Historic Irpinian family, old cellars and company museum, visits by reservation",
      "Winery founded in 1986 with contemporary architecture and Borgo San Gregorio, visits with tasting",
      "Winery on a hilltop above the Sabato valley, with a panoramic terrace and tastings",
      "Family winery in Montefusco, at the centre of the three Irpinian DOCGs",
      "Luigi Moio's villa-winery surrounded by vineyards, visits by reservation",
    ],
  },
  salento: {
    intro: [
      "Italy's heel between the Ionian and the Adriatic: red earth, centuries-old olive trees and the Primitivo of Manduria.",
      "Salento is the kingdom of Primitivo, which around Manduria gives full, generous reds, up to the DOCG sweet natural version, and of Negroamaro, which in Salice Salentino becomes a soft, velvety wine with a slightly bitter finish. It is also a land of stories to visit: a cooperative founded in 1932 with a museum devoted to Primitivo, 17th-century palaces housing historic cellars, restored masserie and rediscovered grapes such as Susumaniello, which found its interpreters in Brindisi.",
    ],
    tour: {
      titolo: "Salento: Primitivo and Negroamaro",
      durata: "2 days",
      descrizione:
        "From the Primitivo of Manduria to the Negroamaro of Salice Salentino, all the way to the Susumaniello of Brindisi: two days among a wine museum, historic palaces and family wineries.",
      tappe: [
        "Day 1 — Manduria: the Museo della Civiltà del Vino Primitivo and a tasting at the winery, then a walk through the old town",
        "Day 1 — Dinner at a masseria with Primitivo paired with traditional Salento dishes",
        "Day 2 — Salice Salentino: the winery in a 17th-century palace and Five Roses, the first rosé bottled in Italy",
        "Day 2 — Guagnano: visit and tasting of Negroamaro and Primitivo at a family winery",
        "Day 2 — Brindisi: Susumaniello at Tenute Rubino and a farewell glass near the port",
      ],
    },
    visite: [
      "Cooperative founded in 1932 with the Museo della Civiltà del Vino Primitivo, visits and tastings",
      "Historic cellars in a 17th-century palace, visits by reservation",
      "Family winery, visits and tastings by reservation",
      "Winery visit with tasting, focus on Susumaniello",
      "Restored 19th-century masseria, project on native grape varieties",
    ],
  },
  "alto-adige": {
    intro: [
      "Vineyards in the Alps: from the hills of Bolzano to the terraces of the Valle Isarco, Alto Adige is one of the most varied wine territories in Italy.",
      "Alto Adige DOC is divided into subzones — Colli di Bolzano, Meranese, Santa Maddalena, Terlano, Valle Isarco and Valle Venosta — and tells the story of three native grapes: Schiava, Lagrein and Gewürztraminer, which takes its name from Termeno (Tramin in German). Alongside them come Pinot Bianco, Sauvignon and Riesling, for fresh, long-lived whites. The Strada del Vino dell'Alto Adige, founded in 1964 and one of the oldest wine roads in Italy, runs south from Bolzano through Caldaro, Termeno and Magrè; further north, in the Valle Isarco, the Abbey of Novacella has been making wine since 1142.",
    ],
    tour: {
      titolo: "Alto Adige: the Strada del Vino",
      durata: "3 days",
      descrizione:
        "From Terlano to Magrè along the Strada del Vino, with a final climb into the Valle Isarco: long-lived whites, Lagrein, Gewürztraminer and a monastic winery founded in 1142.",
      tappe: [
        "Day 1 — Terlano: the cooperative winery and its ageworthy whites",
        "Day 1 — Bolzano: the old town and a glass of Lagrein",
        "Day 2 — Caldaro: the lake, the Museo del Vino and the biodynamic estate of Manincor",
        "Day 2 — Termeno: the village of Gewürztraminer and its cooperative winery",
        "Day 2 — Magrè: Alois Lageder's Löwengang estate, at the southern end of the Strada del Vino",
        "Day 3 — Valle Isarco: the Abbey of Novacella, its vineyards and the mountain whites",
      ],
    },
    visite: [
      "Cooperative founded in 1893, known for long-lived whites, guided visits on request",
      "Biodynamic estate with the winery built beneath the vineyards, visits by reservation",
      "Cooperative founded in 1898 in the village of Gewürztraminer, wine shop and guided tours",
      "Löwengang estate between art and biodynamics, visits on request",
      "Monastic winery active since 1142, vineyard visits with tasting by reservation",
    ],
  },
  prosecco: {
    intro: [
      "The UNESCO hills: between Conegliano and Valdobbiadene the vineyards climb impossibly steep slopes, and Prosecco Superiore becomes a landscape to travel through.",
      "This is the home of Conegliano Valdobbiadene Prosecco Superiore DOCG (DOC since 1969, DOCG since 2009), made from Glera grown on steep hillsides: the Rive, from the most precipitous vineyards, and Cartizze, the area's grand cru, just 108 hectares between Santo Stefano and Saccol. Since 2019 the hills have been a UNESCO World Heritage Site. The Strada del Prosecco, created in 1966 as the first wine road recognised in Italy, links Conegliano, where Italy's first School of Oenology was founded in 1876, with Valdobbiadene, passing through Refrontolo, Follina and Cison di Valmarino.",
    ],
    tour: {
      titolo: "Prosecco: the Strada del Prosecco",
      durata: "2 days",
      descrizione:
        "From Conegliano to Valdobbiadene along Italy's first wine road: villages, a 17th-century mill, a Cistercian abbey and the wineries where Prosecco Superiore is born.",
      tappe: [
        "Day 1 — Conegliano: the old town and the starting point of the Strada del Prosecco",
        "Day 1 — Refrontolo: the Molinetto della Croda, a 17th-century mill set in the rock, and a lunch of local products",
        "Day 1 — Follina and Cison di Valmarino: the Cistercian abbey and the village of Castel Brando",
        "Day 2 — Valdobbiadene: a visit and tasting at a historic winery and the vineyards of Cartizze",
        "Day 2 — Parco della Filandetta: the former silk mill with winery, organic vineyard and tasting room (by reservation)",
      ],
    },
    visite: [
      "One of the oldest wineries in Valdobbiadene (1919), visits by reservation",
      "Historic winery in the Cartizze area, visits and tastings by reservation",
      "Parco della Filandetta: a former silk mill with winery and organic vineyard, by reservation",
      "Winery founded in 1950 with a small Cartizze vineyard, visits and tastings",
      "Single-vineyard Prosecco (Vigneto Giardino), visits by reservation",
    ],
  },
  montalcino: {
    intro: [
      "Above the Val d'Orcia: the home of Brunello, with a 14th-century fortress and Sangiovese vines stretching to the horizon.",
      "Brunello was born in the mid-19th century from the studies of Clemente Santi and his grandson Ferruccio Biondi Santi on Sangiovese Grosso, and in 1980 it was among the first Italian wines to earn the DOCG. It is made only from Sangiovese and reaches the market at least five years after the harvest; Rosso di Montalcino, from the same grape, is the version to drink earlier. All around lies the Val d'Orcia: the Romanesque abbey of Sant'Antimo, the villages of Sant'Angelo in Colle and Castelnuovo dell'Abate, cypress trees on the hills.",
    ],
    tour: {
      titolo: "Montalcino: Brunello and the Val d'Orcia",
      durata: "2 days",
      descrizione:
        "From the hill town to the cradle of Brunello, from the slopes of Sant'Angelo in Colle to the abbey of Sant'Antimo: two days among historic wineries, views and Tuscan tables.",
      tappe: [
        "Day 1 — Montalcino: the fortress, the lanes and a wine bar to compare Rosso and Brunello",
        "Day 1 — Tenuta Greppo: a visit to the historic winery where Brunello was born (by reservation)",
        "Day 2 — Sant'Angelo in Colle: the Renaissance estate of Argiano and lunch in a village trattoria",
        "Day 2 — Castelnuovo dell'Abate: the Abbey of Sant'Antimo, a Romanesque masterpiece, and the Mastrojanni winery",
        "Day 2 — Podere Le Ripi: private visit and tasting of biodynamic wines (by reservation)",
      ],
    },
    visite: [
      "The historic winery where Brunello was born, visits by reservation",
      "Winery near the Abbey of Sant'Antimo, with wine resort and restaurant",
      "Biodynamic winery, private visits and tastings by reservation",
      "Renaissance estate with villa and cellars, visits by reservation",
      "Single-vineyard Brunello at Podere Fiesole, tastings by reservation",
      "Wine Experience between the Capanna vineyard and the cellar",
    ],
  },
};

/* Paesi per l'indice mondiale (nome e descrizione in inglese) */
export const PAESI_EN = {
  italia: { nome: "Italy", descr: "12 regions online — and growing" },
  francia: { nome: "France", descr: "Burgundy, Bordeaux, Champagne, Rhône, Loire, Alsace" },
  spagna: { nome: "Spain", descr: "Rioja, Ribera del Duero, Priorat, Jerez" },
  usa: { nome: "United States", descr: "Napa Valley, Sonoma, Willamette Valley" },
  argentina: { nome: "Argentina", descr: "Mendoza, Salta" },
  cile: { nome: "Chile", descr: "Maipo, Colchagua, Casablanca" },
  australia: { nome: "Australia", descr: "Barossa Valley, Yarra Valley, Margaret River" },
};
