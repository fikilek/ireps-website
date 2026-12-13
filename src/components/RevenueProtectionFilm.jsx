import { useEffect, useRef, useState } from "react";
import FilmControls from "./FilmControls";
import useFilmSound from "./useFilmSound";
import "./RevenueProtectionFilm.css";

const filmUrl = import.meta.env.VITE_REVENUE_PROTECTION_VIDEO_URL
  || "/videos/ireps-revenue-protection-v6.mp4";
const loadingTimeoutMs = 25_000;

async function playWithFallback(video, signal) {
  try {
    await video.play();
  } catch (error) {
    if (signal?.aborted || error.name !== "NotAllowedError") throw error;
    video.muted = true;
    await video.play();
  }
}

function playErrorState(previous, error) {
  return previous === "failed" || error.name !== "NotAllowedError" ? "failed" : "blocked";
}

function FilmPlayback({ videoRef, onReady, onRetry }) {
  const [playback, setPlayback] = useState("loading");
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const attempt = new AbortController();
    playWithFallback(video, attempt.signal).catch((error) => {
      if (!attempt.signal.aborted) {
        setPlayback((previous) => playErrorState(previous, error));
      }
    });
    return () => {
      attempt.abort();
      video.pause();
    };
  }, [videoRef]);

  useEffect(() => {
    if (playback !== "loading") return;
    const timeout = window.setTimeout(() => {
      videoRef.current?.pause();
      setPlayback("failed");
    }, loadingTimeoutMs);
    return () => window.clearTimeout(timeout);
  }, [playback, videoRef]);

  useEffect(() => {
    if (playback !== "loading") onReady();
  }, [onReady, playback]);

  function resumeFilm() {
    playWithFallback(videoRef.current).catch((error) => {
      setPlayback((previous) => playErrorState(previous, error));
    });
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (video.paused) {
      resumeFilm();
    } else {
      video.pause();
    }
  }

  const sound = useFilmSound(videoRef, resumeFilm);

  if (playback === "failed") {
    return (
      <div className="revenue-film__message">
        <p role="status">The Revenue Protection film could not load.</p>
        <button type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }

  return (
    <>
      <video
        ref={videoRef}
        className="revenue-film__video"
        src={filmUrl}
        aria-label="iREPS Revenue Protection film"
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onVolumeChange={sound.syncSound}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onPlaying={() => setPlayback("playing")}
        onError={() => setPlayback("failed")}
      />
      {playback === "loading" && (
        <p className="revenue-film__message revenue-film__loading" role="status">Loading film…</p>
      )}
      {playback === "blocked" && (
        <button
          type="button"
          className="revenue-film__message"
          onClick={() => {
            setPlayback("loading");
            videoRef.current.muted = false;
            resumeFilm();
          }}
        >
          Play film
        </button>
      )}
      {playback === "playing" && (
        <FilmControls videoRef={videoRef} paused={paused} onTogglePlayback={togglePlayback}
          sound={sound} promptWhenMuted />
      )}
    </>
  );
}

export default function RevenueProtectionFilm({ onReady, onEnter }) {
  const videoRef = useRef(null);
  const [attempt, setAttempt] = useState(0);

  return (
    <main className="revenue-film" aria-label="Revenue Protection">
      <img className="revenue-film__brand" src="/images/01_triangle_black.png" alt="iREPS" />
      <button
        type="button"
        className="revenue-film__website-entry"
        aria-label="Enter iREPS website"
        onClick={() => {
          videoRef.current?.pause();
          onEnter();
        }}
      >
        <span className="revenue-film__control-orbit" aria-hidden="true" />
        <span className="revenue-film__doorway" aria-hidden="true">
          <img src="/images/01_triangle_black.png" alt="" />
          <span className="revenue-film__door-leaf" />
        </span>
      </button>
      <FilmPlayback
        key={attempt}
        videoRef={videoRef}
        onReady={onReady}
        onRetry={() => setAttempt((current) => current + 1)}
      />
    </main>
  );
}
