import FilmSoundBars from "./FilmSoundBars";

export default function FilmSoundButton({ videoRef, muted, paused, onToggle, prompt = false, audioLevels }) {
  const label = muted ? "Turn sound on" : "Mute";
  return (
    <button type="button" className="revenue-film__sound" aria-label={label} title={label}
      aria-pressed={!muted} data-muted={muted} data-prompt={prompt} onClick={onToggle}>
      {prompt && <span className="revenue-film__sound-label" aria-hidden="true">Turn sound on</span>}
      <span className="revenue-film__sound-face" aria-hidden="true">
        <span className="revenue-film__control-orbit" />
        <FilmSoundBars videoRef={videoRef} active={!muted && !paused} audioLevels={audioLevels} />
      </span>
    </button>
  );
}
