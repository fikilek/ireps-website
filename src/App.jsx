import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import LandingExperience from "./components/LandingExperience";
import { recordWebsitePage } from "./websiteAnalytics";
import RevenueProtectionFilm from "./components/RevenueProtectionFilm";
import WebsiteEntryPreview from "./components/WebsiteEntryPreview";
import "./CinematicEntry.css";

const TemporaryHeroDesign = lazy(() => import("./hero-design/TemporaryHeroDesign"));

function App() {
  const [stage, setStage] = useState("opening");

  useEffect(() => {
    if (stage === "opening") recordWebsitePage("/");
  }, [stage]);

  const revealFilm = useCallback(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage((previous) => {
      if (previous !== "preparing-film") return previous;
      return reducedMotion ? "film" : "dissolving";
    });
  }, []);

  const finishDissolve = useCallback(() => {
    setStage((previous) => previous === "dissolving" ? "film" : previous);
  }, []);

  useEffect(() => {
    if (stage !== "dissolving") return;
    // Release the opening even if the animation end event is interrupted.
    const timeout = window.setTimeout(finishDissolve, 1500);
    return () => window.clearTimeout(timeout);
  }, [finishDissolve, stage]);

  if (stage === "website") {
    return (
      <Suspense fallback={<WebsiteEntryPreview />}>
        <TemporaryHeroDesign focusOnMount />
      </Suspense>
    );
  }

  return (
    <>
      {stage !== "opening" && (
        <div inert={stage === "preparing-film"}>
          <RevenueProtectionFilm active={stage === "film"} onReady={revealFilm} onEnter={() => setStage("website")} />
        </div>
      )}
      {stage !== "film" && (
        <div
          className="cinematic-entry__opening"
          data-dissolving={stage === "dissolving"}
          inert={stage !== "opening"}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) finishDissolve();
          }}
        >
          <LandingExperience onComplete={() => setStage("preparing-film")} />
        </div>
      )}
      {stage === "preparing-film" && (
        <p className="cinematic-entry__loading" role="status">Loading film…</p>
      )}
    </>
  );
}

export default App;
