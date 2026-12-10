import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import OpeningParticleField from "./OpeningParticleField";
import "./LandingExperience.css";

const openingVideo = "/videos/06_complete_animation_space_travel_v2.mp4";
const officialLogo = "/images/04_triangle_with_ireps.png";
const motionQuery = "(prefers-reduced-motion: reduce)";
const loadingTimeoutMs = 20_000;

function subscribeToMotionPreference(notify) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function prefersReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

function StillOpening({ unavailable = false, onRetry, onComplete }) {
  return (
    <div className="cinematic-opening__fallback">
      <img
        className="cinematic-opening__logo"
        src={officialLogo}
        alt="iREPS"
      />
      {unavailable && <p role="status">The opening animation could not play.</p>}
      <div className="cinematic-opening__actions">
        {unavailable && <button onClick={onRetry}>Try again</button>}
        <button onClick={onComplete}>Continue</button>
      </div>
    </div>
  );
}

function OpeningVideo({ onComplete, onRetry }) {
  const videoRef = useRef(null);
  const [playback, setPlayback] = useState("loading");

  useEffect(() => {
    let active = true;
    videoRef.current.play().catch((error) => {
      if (active) {
        setPlayback(error.name === "NotAllowedError" ? "blocked" : "unavailable");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (playback !== "loading") return;
    const timeout = window.setTimeout(() => setPlayback("unavailable"), loadingTimeoutMs);
    return () => window.clearTimeout(timeout);
  }, [playback]);

  function playFromButton() {
    setPlayback("loading");
    videoRef.current.play().catch(() => setPlayback("unavailable"));
  }

  if (playback === "unavailable") {
    return <StillOpening unavailable onRetry={onRetry} onComplete={onComplete} />;
  }

  return (
    <>
      <OpeningParticleField videoRef={videoRef} />
      <video
        ref={videoRef}
        className="cinematic-opening__video"
        src={openingVideo}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        onPlaying={() => setPlayback("playing")}
        onWaiting={() => setPlayback((state) => state === "playing" ? "loading" : state)}
        onError={() => setPlayback("unavailable")}
        onEnded={onComplete}
      />
      {playback === "loading" && (
        <p className="cinematic-opening__status cinematic-opening__loading" role="status">
          Loading opening…
        </p>
      )}
      {playback === "blocked" && (
        <div className="cinematic-opening__actions cinematic-opening__start">
          <button onClick={playFromButton}>Play opening</button>
          <button onClick={onComplete}>Continue</button>
        </div>
      )}
    </>
  );
}

export default function LandingExperience({ onComplete }) {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion);
  const [attempt, setAttempt] = useState(0);

  return (
    <main className="cinematic-opening" aria-label="iREPS opening experience">
      {reducedMotion ? (
        <StillOpening onComplete={onComplete} />
      ) : (
        <OpeningVideo
          key={attempt}
          onComplete={onComplete}
          onRetry={() => setAttempt((current) => current + 1)}
        />
      )}
    </main>
  );
}
