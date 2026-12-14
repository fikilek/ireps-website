import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import RevenueProtectionFilm from "../components/RevenueProtectionFilm";
import TalkToUsDoor from "./TalkToUsDoor";
import TopicRibbon from "./TopicRibbon";
import { recordWebsitePage } from "../websiteAnalytics";
import "./TemporaryHeroDesign.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
const operationalAppUrl = "https://app.ireps.co.za/";

function subscribeToMotionPreference(notify) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

function HeroMark({ reducedMotion }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="temporary-hero__logo-halo">
      <div className="temporary-hero__logo-space" role="img" aria-label="Official iREPS logo">
        <div className="temporary-hero__logo-motion" data-playing={playing} aria-hidden="true">
          <img src="/images/01_triangle_black.png" alt="" />
          {!reducedMotion && (
            <video
              src="/videos/ireps-hero-logo-loop.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              onPlaying={() => setPlaying(true)}
              onError={() => setPlaying(false)}
            />
          )}
        </div>
        <div className="temporary-hero__wordmark" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function TemporaryHeroDesign({ focusOnMount = false }) {
  const [view, setView] = useState("hero");
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion);
  const heroRef = useRef(null);

  useEffect(() => {
    if (view === "hero") recordWebsitePage("/hero-design");
  }, [view]);

  useEffect(() => {
    if (focusOnMount) heroRef.current?.focus();
  }, [focusOnMount]);

  function returnToDesign() {
    setView("hero");
    requestAnimationFrame(() => heroRef.current?.focus());
  }

  const revealFilm = useCallback(() => {
    setView((current) => {
      if (current !== "preparing-film") return current;
      return prefersReducedMotion() ? "film" : "dissolving";
    });
  }, []);

  const finishDissolve = useCallback(() => {
    setView((current) => current === "dissolving" ? "film" : current);
  }, []);

  useEffect(() => {
    if (view !== "dissolving") return;
    const timeout = window.setTimeout(finishDissolve, 1200);
    return () => window.clearTimeout(timeout);
  }, [finishDissolve, view]);

  return (
    <>
      {view !== "hero" && (
        <div inert={view === "preparing-film"}>
          <RevenueProtectionFilm active={view === "film"} onReady={revealFilm} onEnter={returnToDesign} />
        </div>
      )}
      {view !== "film" && (
        <main
          ref={heroRef}
          className="temporary-hero"
          tabIndex={-1}
          aria-labelledby="temporary-hero-title"
          data-returning={view === "dissolving"}
          inert={view !== "hero"}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) finishDissolve();
          }}
        >
          <div className="temporary-hero__depth" aria-hidden="true" />
          <a className="temporary-hero__app-link" href={operationalAppUrl}>
            ireps-app
          </a>
          <header className="temporary-hero__intro">
            <HeroMark key={reducedMotion ? "static" : "moving"} reducedMotion={reducedMotion} />
            <h1 id="temporary-hero-title">iREPS WEBSITE LOADING...</h1>
            <div className="temporary-hero__indicator" aria-hidden="true"><span /></div>
            <TalkToUsDoor reducedMotion={reducedMotion} />
          </header>
          <TopicRibbon reducedMotion={reducedMotion} />
          <footer className="temporary-hero__footer">
            <button
              type="button"
              className="temporary-hero__control temporary-hero__return"
              aria-label="Return to Revenue Protection film"
              title="Return to Revenue Protection film"
              onClick={() => setView("preparing-film")}
            >
              <span className="revenue-film__control-orbit" aria-hidden="true" />
              <span className="temporary-hero__return-video" aria-hidden="true" />
            </button>
          </footer>
        </main>
      )}
      {view === "preparing-film" && (
        <p className="cinematic-entry__loading" role="status">Loading film…</p>
      )}
    </>
  );
}
