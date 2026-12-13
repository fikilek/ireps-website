import { useId, useRef, useState } from "react";
import FilmSoundButton from "./FilmSoundButton";
import "./RevenueProtectionFilm.css";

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

export default function FilmControls({
  videoRef, paused, onTogglePlayback, sound, audioLevels, disabled = false, promptWhenMuted = false,
}) {
  return (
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
        disabled={disabled}
        onClick={onTogglePlayback}
      >
        <span
          className="revenue-film__playback-icon"
          data-action={paused ? "play" : "pause"}
          aria-hidden="true"
        />
      </button>
      <FilmVolumeControl volume={sound.volume} onVolumeChange={sound.changeVolume} />
      <FilmSoundButton videoRef={videoRef} muted={sound.muted} paused={paused}
        prompt={promptWhenMuted && sound.muted && !sound.chosen} onToggle={sound.toggleSound} audioLevels={audioLevels} />
    </div>
  );
}
