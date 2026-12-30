import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, Navigate } from "react-router-dom";
import { C, GRAD, LogoSeal, GlobalStyle } from "./ui.jsx";
import Home from "./pages/Home.jsx";
import { RegioniIndex, PaeseItalia, RegioneDetail, TourIndex } from "./pages/Regioni.jsx";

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

function Header() {
  const nav = [
    { to: "/regioni", label: "Regioni" },
    { to: "/tour", label: "Tour" },
    { to: "/#il-progetto", label: "Il progetto", anchor: true },
    { to: "/#contatti", label: "Contatti", anchor: true },
  ];
  return (
    <header
      style={{
        background: C.carbone,
        padding: "0 clamp(20px, 5vw, 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 80,
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid rgba(166,212,47,0.15)",
      }}
    >
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <LogoSeal size={48} withText={false} />
        <span
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 23,
            fontWeight: 500,
            background: GRAD,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Winexciting
        </span>
      </Link>
      <nav style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
        {nav.map((v) =>
          v.anchor ? (
            <a key={v.label} className="nav-link" href={v.to}>
              {v.label}
            </a>
          ) : (
            <NavLink key={v.label} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to={v.to}>
              {v.label}
            </NavLink>
          )
        )}
      </nav>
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
      <div style={{ fontFamily: "'Work Sans', sans-serif", background: C.crema, color: C.ink, minHeight: "100vh" }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/regioni" element={<RegioniIndex />} />
          <Route path="/regioni/italia" element={<PaeseItalia />} />
          <Route path="/regioni/italia/:slug" element={<RegioneDetail />} />
          <Route path="/tour" element={<TourIndex />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
