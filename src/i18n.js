import { useLocation } from "react-router-dom";
import { REGIONI, PAESI } from "./data/regioni.js";
import { REGIONI_EN, PAESI_EN } from "./data/regioni.en.js";

/* ============================================================
   WINEXCITING — Multilingua
   Lingue attive: it (default, senza prefisso) ed en (prefisso /en).
   Per aggiungere una lingua: nuova voce in ROUTES, in TEXT,
   un file dati src/data/regioni.<lingua>.js e il caso in detectLang.
   ============================================================ */

export const LANGS = ["it", "en"];

export const ROUTES = {
  it: { home: "/", regions: "/regioni", italy: "/regioni/italia", tours: "/tour" },
  en: { home: "/en", regions: "/en/regions", italy: "/en/regions/italy", tours: "/en/tours" },
};

export function detectLang(pathname) {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "it";
}

/* Stessa pagina nell'altra lingua */
export function switchPath(pathname, to) {
  const from = detectLang(pathname);
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const order = ["italy", "regions", "tours"]; // dal più specifico
  for (const k of order) {
    const base = ROUTES[from][k];
    if (clean === base || clean.startsWith(base + "/")) {
      return ROUTES[to][k] + clean.slice(base.length);
    }
  }
  return ROUTES[to].home;
}

const TEXT = {
  it: {
    nav_regions: "Regioni",
    nav_tours: "Tour",
    nav_project: "Il progetto",
    nav_contact: "Contatti",

    hero_sub: "Racconti, tour enogastronomici e video dalle regioni vitivinicole del mondo. Si parte dall'Italia.",
    btn_explore: "Esplora le regioni",
    btn_tours: "Scopri i tour",

    regions_eyebrow: "Regioni del vino",
    regions_title: "L'Italia, una regione alla volta",
    all_regions: "Tutte le regioni del mondo",

    tours_eyebrow: "Tour enogastronomici",
    tours_title: "Esperienze tra le vigne",
    discover_more: "Scopri di più →",
    all_tours: "Tutti i tour",

    contact_eyebrow: "Scrivici",
    contact_title: "Hai una domanda o una proposta?",

    project_eyebrow: "Il progetto",
    project_title: "Diffondere la passione, un calice alla volta",
    project_text:
      "Winexciting nasce dal piacere semplice di stappare una bottiglia e condividerla con chi ami. Qui trovi territori raccontati con verità, tour selezionati per vivere le cantine da dentro e un punto di partenza affidabile per il tuo prossimo viaggio enogastronomico: si parte dall'Italia, con lo sguardo rivolto al mondo.",
    follow_ig: "Seguici su Instagram",

    form_name_ph: "Il tuo nome",
    form_name_aria: "Nome",
    form_email_ph: "la-tua-email@esempio.it",
    form_email_aria: "Email",
    form_msg_ph: "Il tuo messaggio",
    form_msg_aria: "Messaggio",
    form_send: "Invia messaggio",
    form_sending: "Invio…",
    form_ok: "Messaggio inviato, grazie! Ti risponderemo il prima possibile.",
    form_error: "Non siamo riusciti a inviare il messaggio. Riprova tra qualche istante.",

    idx_eyebrow: "Regioni del vino",
    idx_title: "Il mondo, un vigneto alla volta",
    idx_sub: "Ogni paese ha le sue colline, i suoi vitigni e le sue storie. Si parte dall'Italia: le altre destinazioni arrivano presto.",
    online: "Online",
    soon: "In arrivo",
    explore: "Esplora →",

    it_eyebrow: "Italia",
    it_title: "L'Italia, una regione alla volta",
    it_sub: "Dodici territori online, ognuno con i suoi vitigni, le sue denominazioni, un tour consigliato e le cantine da visitare.",
    wineries: "cantine",

    grapes: "Vitigni principali",
    appellations: "Denominazioni",
    tour_rec: "Tour consigliato",
    to_visit: "Da visitare",
    wineries_of: "Le cantine",
    website: "Sito web →",
    back_italy: "← Tutte le regioni d'Italia",

    tour_eyebrow: "Tour enogastronomici",
    tour_title: "Esperienze tra le vigne",
    tour_sub:
      "Itinerari di uno, due o tre giorni nelle regioni del vino: cantine, borghi, tavole e panorami. Ogni tour è legato alla sua regione.",
    go_region: "Vai alla regione →",
  },
  en: {
    nav_regions: "Regions",
    nav_tours: "Tours",
    nav_project: "The project",
    nav_contact: "Contact",

    hero_sub: "Stories, food and wine tours and videos from the world's wine regions. We start from Italy.",
    btn_explore: "Explore the regions",
    btn_tours: "Discover the tours",

    regions_eyebrow: "Wine regions",
    regions_title: "Italy, one region at a time",
    all_regions: "All the world's regions",

    tours_eyebrow: "Food and wine tours",
    tours_title: "Experiences among the vines",
    discover_more: "Discover more →",
    all_tours: "All tours",

    contact_eyebrow: "Get in touch",
    contact_title: "Have a question or a proposal?",

    project_eyebrow: "The project",
    project_title: "Spreading the passion, one glass at a time",
    project_text:
      "Winexciting was born from the simple pleasure of opening a bottle and sharing it with the people you love. Here you'll find territories told with honesty, curated tours to experience wineries from the inside, and a reliable starting point for your next food and wine trip: we start from Italy, with our eyes on the world.",
    follow_ig: "Follow us on Instagram",

    form_name_ph: "Your name",
    form_name_aria: "Name",
    form_email_ph: "your-email@example.com",
    form_email_aria: "Email",
    form_msg_ph: "Your message",
    form_msg_aria: "Message",
    form_send: "Send message",
    form_sending: "Sending…",
    form_ok: "Message sent, thank you! We'll get back to you as soon as possible.",
    form_error: "We couldn't send your message. Please try again in a moment.",

    idx_eyebrow: "Wine regions",
    idx_title: "The world, one vineyard at a time",
    idx_sub: "Every country has its own hills, grapes and stories. We start with Italy: the other destinations are coming soon.",
    online: "Online",
    soon: "Coming soon",
    explore: "Explore →",

    it_eyebrow: "Italy",
    it_title: "Italy, one region at a time",
    it_sub: "Twelve territories online, each with its grapes, appellations, a recommended tour and the wineries to visit.",
    wineries: "wineries",

    grapes: "Main grape varieties",
    appellations: "Appellations",
    tour_rec: "Recommended tour",
    to_visit: "To visit",
    wineries_of: "The wineries",
    website: "Website →",
    back_italy: "← All Italian regions",

    tour_eyebrow: "Food and wine tours",
    tour_title: "Experiences among the vines",
    tour_sub:
      "Itineraries of one, two or three days in wine regions: wineries, villages, tables and views. Every tour is tied to its region.",
    go_region: "Go to the region →",
  },
};

/* Dati regioni nella lingua richiesta.
   Se manca una traduzione per un campo, si usa l'italiano. */
export function getRegioni(lang) {
  if (lang === "it") return REGIONI;
  const tr = lang === "en" ? REGIONI_EN : {};
  return REGIONI.map((r) => {
    const e = tr[r.slug];
    if (!e) return r;
    return {
      ...r,
      zona: e.zona ?? r.zona,
      denominazioni: e.denominazioni ?? r.denominazioni,
      intro: e.intro ?? r.intro,
      tour: e.tour ?? r.tour,
      cantine: r.cantine.map((c, i) => ({ ...c, visite: e.visite?.[i] ?? c.visite })),
    };
  });
}

export function getPaesi(lang) {
  if (lang === "it") return PAESI;
  const tr = lang === "en" ? PAESI_EN : {};
  return PAESI.map((p) => ({ ...p, ...(tr[p.slug] || {}) }));
}

/* ============================================================
   Titolo e descrizione per Google, per lingua e per pagina
   ============================================================ */
const trunc = (txt, n = 155) => {
  if (txt.length <= n) return txt;
  const cut = txt.slice(0, n).replace(/\s+\S*$/, "");
  return cut.replace(/[,;:.\s]+$/, "") + "…";
};

const META = {
  it: {
    home: {
      title: "Winexciting · Endless Passion — Tour enogastronomici e regioni del vino",
      description:
        "Racconti, tour enogastronomici e video dalle regioni vitivinicole del mondo, partendo dall'Italia. Langhe, Chianti Classico, Franciacorta, Etna e molto altro.",
    },
    regions: {
      title: "Regioni del vino del mondo | Winexciting",
      description:
        "Ogni paese ha le sue colline, i suoi vitigni e le sue storie. Si parte dall'Italia: scopri le regioni del vino e i territori da visitare.",
    },
    italy: {
      title: "Regioni del vino in Italia: vitigni, cantine e tour | Winexciting",
      description:
        "Dodici territori del vino italiano con vitigni, denominazioni, un tour consigliato e le cantine da visitare: Langhe, Alto Adige, Prosecco, Chianti Classico, Irpinia e altri.",
    },
    tours: {
      title: "Tour enogastronomici in Italia | Winexciting",
      description:
        "Itinerari di uno, due o tre giorni nelle regioni del vino: cantine, borghi, tavole e panorami.",
    },
    region: (r) => ({
      title: `${r.nome} — cantine, vitigni e tour | Winexciting`,
      description: trunc(r.intro[0]),
    }),
  },
  en: {
    home: {
      title: "Winexciting · Endless Passion — Food and wine tours and wine regions",
      description:
        "Stories, food and wine tours and videos from the world's wine regions, starting from Italy. Langhe, Chianti Classico, Franciacorta, Etna and much more.",
    },
    regions: {
      title: "Wine regions of the world | Winexciting",
      description:
        "Every country has its own hills, grapes and stories. We start with Italy: discover the wine regions and territories to visit.",
    },
    italy: {
      title: "Italian wine regions: grapes, wineries and tours | Winexciting",
      description:
        "Twelve Italian wine territories with grapes, appellations, a recommended tour and wineries to visit: Langhe, Alto Adige, Prosecco, Chianti Classico, Irpinia and more.",
    },
    tours: {
      title: "Food and wine tours in Italy | Winexciting",
      description:
        "Itineraries of one, two or three days in wine regions: wineries, villages, tables and views.",
    },
    region: (r) => ({
      title: `${r.nome} wine region — wineries, grapes and tour | Winexciting`,
      description: trunc(r.intro[0]),
    }),
  },
};

export function pageMeta(pathname) {
  const lang = detectLang(pathname);
  const m = META[lang];
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const R = ROUTES[lang];
  if (clean === R.home) return m.home;
  if (clean === R.regions) return m.regions;
  if (clean === R.italy) return m.italy;
  if (clean === R.tours) return m.tours;
  if (clean.startsWith(R.italy + "/")) {
    const slug = clean.slice(R.italy.length + 1);
    const r = getRegioni(lang).find((x) => x.slug === slug);
    if (r) return m.region(r);
  }
  return m.home;
}

export function useI18n() {
  const { pathname } = useLocation();
  const lang = detectLang(pathname);
  const t = (k) => TEXT[lang][k] ?? TEXT.it[k] ?? k;
  return { lang, t, p: ROUTES[lang], regioni: getRegioni(lang), paesi: getPaesi(lang) };
}
