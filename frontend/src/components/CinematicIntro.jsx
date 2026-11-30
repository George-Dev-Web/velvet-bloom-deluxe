import { useEffect, useState } from "react";
import "./CinematicIntro.css";

const INTRO_KEY = "vbd_intro_seen";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem(INTRO_KEY);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasSeen && !reducedMotion) {
      setVisible(true);
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => finish(), 4200);
      return () => clearTimeout(timer);
    }
  }, []);

  function finish() {
    setClosing(true);
    sessionStorage.setItem(INTRO_KEY, "true");
    document.body.style.overflow = "";
    setTimeout(() => setVisible(false), 800);
  }

  if (!visible) return null;

  return (
    <div className={`intro ${closing ? "intro--closing" : ""}`}>
      <div className="intro__glow" aria-hidden="true" />
      <div className="intro__content">
        <img
          className="intro__logo"
          src="/brand/vb-logo.svg"
          alt="Velvet Bloom Deluxe monogram"
        />
        <h1 className="intro__title">VELVET BLOOM</h1>
        <p className="intro__subtitle">DELUXE</p>
      </div>
      <button className="intro__skip" onClick={finish}>
        Skip introduction
      </button>
    </div>
  );
}
