import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, Navigate } from "react-router-dom";
import { C, GRAD, LogoSeal, GlobalStyle } from "./ui.jsx";
import { useI18n, detectLang, switchPath, pageMeta } from "./i18n.js";
import Home from "./pages/Home.jsx";
import { RegioniIndex, PaeseItalia, RegioneDetail, TourIndex } from "./pages/Regioni.jsx";

const SITE = "https://winexciting.com";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* Imposta la lingua della pagina e i tag hreflang (IT/EN) */
function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.lang = detectLang(pathname);
    document.querySelectorAll("link[data-alt]").forEach((n) => n.remove());
    const add = (hreflang, path) => {
      const l = document.createElement("link");
      l.rel = "alternate";
      l.hreflang = hreflang;
      l.href = SITE + path;
      l.setAttribute("data-alt", "1");
      document.head.appendChild(l);
    };
    const it = switchPath(pathname, "it");
    add("it", it);
    add("en", switchPath(pathname, "en"));
    add("x-default", it);

    /* Titolo, descrizione e anteprime social nella lingua della pagina */
    const meta = pageMeta(pathname);
    const lang = detectLang(pathname);
    const setMeta = (attr, key, value) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", SITE + (pathname === "/" ? "" : pathname.replace(/\/+$/, "")));
    setMeta("property", "og:locale", lang === "en" ? "en_US" : "it_IT");
  }, [pathname]);
  return null;
}

function FlagIT() {
  return (
    <svg viewBox="0 0 3 2" width="22" height="15" aria-hidden="true" style={{ display: "block", borderRadius: 2 }}>
      <rect width="1" height="2" x="0" fill="#009246" />
      <rect width="1" height="2" x="1" fill="#fff" />
      <rect width="1" height="2" x="2" fill="#CE2B37" />
    </svg>
  );
}

function FlagGB() {
  return (
    <svg viewBox="0 0 60 30" width="22" height="15" aria-hidden="true" style={{ display: "block", borderRadius: 2 }}>
      <clipPath id="gb-s"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <clipPath id="gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <g clipPath="url(#gb-s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#gb-t)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function LangSwitch() {
  const { pathname } = useLocation();
  const lang = detectLang(pathname);
  const item = (code, label, Flag) => (
    <Link
      key={code}
      to={switchPath(pathname, code)}
      className={`nav-link${lang === code ? " active" : ""}`}
      aria-label={code === "it" ? "Italiano" : "English"}
      hrefLang={code}
      style={{ display: "inline-flex", alignItems: "center", gap: 7, fontWeight: lang === code ? 700 : 400 }}
    >
      <span style={{ opacity: lang === code ? 1 : 0.6, display: "inline-flex" }}>
        <Flag />
      </span>
      {label}
    </Link>
  );
  return (
    <span style={{ display: "inline-flex", gap: 16, alignItems: "center" }}>
      {item("it", "IT", FlagIT)}
      {item("en", "EN", FlagGB)}
    </span>
  );
}

const HEADER_CSS = `
  .wx-header { background: ${C.carbone}; padding: 0 clamp(20px, 5vw, 64px); display: flex; align-items: center; justify-content: space-between; height: 80px; position: sticky; top: 0; z-index: 50; border-bottom: 1px solid rgba(166,212,47,0.15); }
  .wx-logo { display: flex; align-items: center; gap: 14px; }
  .wx-logo-text { font-family: 'Fraunces', serif; font-size: 23px; font-weight: 500; background: ${GRAD}; -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .wx-right { display: flex; align-items: center; gap: 26px; }
  .wx-nav { display: flex; align-items: center; gap: 26px; }
  .wx-burger { display: none; background: none; border: 1px solid rgba(242,241,234,0.3); border-radius: 6px; width: 44px; height: 44px; padding: 0; cursor: pointer; align-items: center; justify-content: center; flex-direction: column; gap: 5px; }
  .wx-burger span { display: block; width: 20px; height: 2px; background: ${C.crema}; border-radius: 2px; transition: transform .2s, opacity .2s; }
  .wx-burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .wx-burger.open span:nth-child(2) { opacity: 0; }
  .wx-burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  @media (max-width: 760px) {
    .wx-header { height: 64px; }
    .wx-logo { gap: 10px; }
    .wx-logo svg { width: 38px; height: 38px; }
    .wx-logo-text { font-size: 20px; }
    .wx-right { gap: 12px; }
    .wx-burger { display: inline-flex; }
    .wx-nav { display: none; position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; align-items: stretch; gap: 0; background: ${C.carbone}; padding: 4px clamp(20px, 5vw, 64px) 16px; border-bottom: 1px solid rgba(166,212,47,0.15); box-shadow: 0 16px 32px rgba(0,0,0,0.35); }
    .wx-nav.open { display: flex; }
    .wx-nav .nav-link { display: block; padding: 16px 0; font-size: 14px; border-top: 1px solid rgba(242,241,234,0.08); }
    .wx-nav .nav-link:first-child { border-top: none; }
    .region-card { height: 310px !important; }
  }
  @media (max-width: 380px) {
    .wx-logo-text { font-size: 18px; }
    .wx-right { gap: 8px; }
  }
`;

function Header() {
  const { t, p } = useI18n();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname, hash]);
  const nav = [
    { to: p.regions, label: t("nav_regions") },
    { to: p.tours, label: t("nav_tours") },
    { to: `${p.home}#il-progetto`, label: t("nav_project"), anchor: true },
    { to: `${p.home}#contatti`, label: t("nav_contact"), anchor: true },
  ];
  const close = () => setOpen(false);
  return (
    <header className="wx-header">
      <style>{HEADER_CSS}</style>
      <Link to={p.home} className="wx-logo" onClick={close}>
        <LogoSeal size={48} withText={false} />
        <span className="wx-logo-text">Winexciting</span>
      </Link>
      <div className="wx-right">
        <nav className={`wx-nav${open ? " open" : ""}`}>
          {nav.map((v) =>
            v.anchor ? (
              <a key={v.to} className="nav-link" href={v.to} onClick={close}>
                {v.label}
              </a>
            ) : (
              <NavLink key={v.to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to={v.to} onClick={close}>
                {v.label}
              </NavLink>
            )
          )}
        </nav>
        <LangSwitch />
        <button
          type="button"
          className={`wx-burger${open ? " open" : ""}`}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer
      style={{
        padding: "40px clamp(20px, 5vw, 64px)",
        background: C.crema,
        borderTop: "1px solid #DEDDD4",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          fontSize: 12,
          letterSpacing: "0.08em",
          color: C.grigio,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span>© {new Date().getFullYear()} Winexciting · Endless Passion · winexciting.com</span>
        <a href="https://instagram.com/winexciting" style={{ color: C.verde, fontWeight: 600 }}>
          Instagram
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <ScrollManager />
      <SeoManager />
      <div style={{ fontFamily: "'Work Sans', sans-serif", background: C.crema, color: C.ink, minHeight: "100vh" }}>
        <Header />
        <Routes>
          {/* Italiano */}
          <Route path="/" element={<Home />} />
          <Route path="/regioni" element={<RegioniIndex />} />
          <Route path="/regioni/italia" element={<PaeseItalia />} />
          <Route path="/regioni/italia/:slug" element={<RegioneDetail />} />
          <Route path="/tour" element={<TourIndex />} />
          {/* English */}
          <Route path="/en" element={<Home />} />
          <Route path="/en/regions" element={<RegioniIndex />} />
          <Route path="/en/regions/italy" element={<PaeseItalia />} />
          <Route path="/en/regions/italy/:slug" element={<RegioneDetail />} />
          <Route path="/en/tours" element={<TourIndex />} />
          <Route path="/en/*" element={<Navigate to="/en" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
