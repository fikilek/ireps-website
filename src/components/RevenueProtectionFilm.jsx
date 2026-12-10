import { useEffect, useId, useRef, useState } from "react";
import FilmSoundBars from "./FilmSoundBars";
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

function supportsVolumeAdjustment() {
  const probe = document.createElement("video");
  try {
    probe.volume = 0.5;
    return probe.volume === 0.5;
  } catch {
    return false;
  }
}

function FilmVolumeControl({ volume, onVolumeChange }) {
  const [open, setOpen] = useState(false);
  const [supported, setSupported] = useState(null);
  const buttonRef = useRef(null);
  const panelId = useId();
  const sliderId = useId();

  return (
    <div
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          buttonRef.current.focus();
        }
      }}
    >
      <button
        type="button"
        className="revenue-film__icon-button"
        ref={buttonRef}
        aria-label="Volume"
        title="Volume"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (supported === null) setSupported(supportsVolumeAdjustment());
          setOpen(!open);
        }}
      >
        <span className="revenue-film__volume-icon" aria-hidden="true"><span /></span>
      </button>
      <div id={panelId} className="revenue-film__volume-panel" hidden={!open}>
        {supported ? (
          <>
            <div className="revenue-film__volume-level">
              <label htmlFor={sliderId}>Film volume</label>
              <span aria-hidden="true">{volume}%</span>
            </div>
            <input
              id={sliderId}
              type="range"
              min="0"
              max="100"
              step="1"
              value={volume}
              aria-valuetext={`${volume}%`}
              onChange={(event) => onVolumeChange(event.currentTarget.valueAsNumber)}
            />
          </>
        ) : (
          <p role="status">Use your device’s volume buttons to adjust the sound.</p>
        )}
      </div>
    </div>
  );
}

function FilmPlayback({ videoRef, onReady, onRetry }) {
  const lastAudibleLevel = useRef(1);
  const [playback, setPlayback] = useState("loading");
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [soundChosen, setSoundChosen] = useState(false);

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

  function toggleSound() {
    const video = videoRef.current;
    const wasPlaying = !video.paused;
    setSoundChosen(true);
    if (video.muted || video.volume === 0) {
      if (video.volume === 0) video.volume = lastAudibleLevel.current;
      video.muted = false;
      if (wasPlaying) resumeFilm();
    } else {
      video.muted = true;
    }
  }

  function changeVolume(level) {
    const video = videoRef.current;
    const wasPlaying = !video.paused;
    video.volume = level / 100;
    setSoundChosen(true);
    if (level > 0) lastAudibleLevel.current = video.volume;
    if (level > 0 && video.muted) {
      video.muted = false;
      if (wasPlaying) resumeFilm();
    }
  }

  function syncSound({ currentTarget: video }) {
    setMuted(video.muted || video.volume === 0);
    setVolume(Math.round(video.volume * 100));
    if (video.volume > 0) lastAudibleLevel.current = video.volume;
  }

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
        onVolumeChange={syncSound}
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
        <div
          className="revenue-film__controls"
          role="group"
          aria-label="Film controls"
          data-paused={paused}
        >
          <button
            type="button"
            className="revenue-film__icon-button"
            aria-label={paused ? "Play" : "Pause"}
            title={paused ? "Play" : "Pause"}
            onClick={togglePlayback}
          >
            <span
              className="revenue-film__playback-icon"
              data-action={paused ? "play" : "pause"}
              aria-hidden="true"
            />
          </button>
          <FilmVolumeControl volume={volume} onVolumeChange={changeVolume} />
          <button
            type="button"
            className="revenue-film__sound"
            aria-label={muted ? "Turn sound on" : "Mute"}
            title={muted ? "Turn sound on" : "Mute"}
            data-muted={muted}
            data-prompt={muted && !soundChosen}
            onClick={toggleSound}
          >
            {muted && !soundChosen && (
              <span className="revenue-film__sound-label" aria-hidden="true">Turn sound on</span>
            )}
            <span className="revenue-film__sound-face" aria-hidden="true">
              <span className="revenue-film__control-orbit" />
              <FilmSoundBars videoRef={videoRef} active={!muted && !paused} />
            </span>
          </button>
        </div>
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
