import { useCallback, useEffect, useRef, useState } from "react";
import FilmSoundButton from "../../components/FilmSoundButton";
import LoungeFormPreview from "./LoungeFormPreview";
import movie from "../../assets/talk-to-us/opening.mp4";
import captions from "../../assets/talk-to-us/opening.en.vtt?url";
import entryPoster from "../../assets/talk-to-us/entry.webp";
import seatedPoster from "../../assets/talk-to-us/seated.webp";
import titleArt from "../../assets/talk-to-us/title.png";
import introArt from "../../assets/talk-to-us/intro.png";
import openArt from "../../assets/talk-to-us/open-form.png";
import voiceArt from "../../assets/talk-to-us/voice-clip.png";
import glassArt from "../../../docs/talk-to-us/references/talk-to-us-floating-invitation-v0.2.png";
import facebookArt from "../../assets/talk-to-us/facebook.png";
import instagramArt from "../../assets/talk-to-us/instagram.png";
import linkedInArt from "../../assets/talk-to-us/linkedin.png";
import soundLevels from "../../assets/talk-to-us/audio-levels.json";
import "../../components/RevenueProtectionFilm.css";
import "./TalkToUsLounge.css";

const sceneSixStart = 36;
const introduction = "Share your feedback, ask a question, request a demo, or simply start a conversation with the iREPS team.";
const socialPlatforms = [
  ["Facebook", facebookArt], ["Instagram", instagramArt], ["LinkedIn", linkedInArt],
];
const motionQuery = "(prefers-reduced-motion: reduce)";

export default function TalkToUsLounge() {
  const film = useRef(null);
  const opener = useRef(null);
  const activeForm = useRef(false);
  const resumeOnClose = useRef(false);
  const [start] = useState(() => window.location.hash === "#scene-06" ? sceneSixStart : 0);
  const [soundOn, setSoundOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [caption, setCaption] = useState("");
  const [emphasize, setEmphasize] = useState(false);
  const [failed, setFailed] = useState(false);
  const [formRequest, setFormRequest] = useState(null);
  const [formMounted, setFormMounted] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Talk to Us | iREPS";
    const player = film.current;
    const preference = window.matchMedia(motionQuery);
    function pauseWhenHidden() {
      if (document.hidden) {
        resumeOnClose.current = false;
        player.pause();
      }
    }
    function applyMotionSetting() {
      if (preference.matches) player.pause();
    }
    document.addEventListener("visibilitychange", pauseWhenHidden);
    preference.addEventListener("change", applyMotionSetting);
    return () => {
      document.title = previousTitle;
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      preference.removeEventListener("change", applyMotionSetting);
    };
  }, []);

  useEffect(() => {
    const player = film.current;
    const track = player.textTracks[0];
    function syncCaption() {
      setCaption(Array.from(track?.activeCues || [], cue => cue.text).join(" "));
    }
    function startFilm() {
      if (track) track.mode = "hidden";
      if (start) player.currentTime = start;
      if (!activeForm.current && !document.hidden && !window.matchMedia(motionQuery).matches) {
        player.play().catch(() => { /* Play remains available when autoplay is blocked. */ });
      }
    }
    if (track) {
      track.mode = "hidden";
      track.addEventListener("cuechange", syncCaption);
    }
    if (player.readyState >= 1) startFilm();
    else player.addEventListener("loadedmetadata", startFilm, { once: true });
    return () => {
      player.removeEventListener("loadedmetadata", startFilm);
      track?.removeEventListener("cuechange", syncCaption);
    };
  }, [start]);

  function togglePlayback() {
    const player = film.current;
    if (!player.paused && !player.ended) { player.pause(); return; }
    if (player.ended) player.currentTime = start;
    player.play().catch(() => { if (player.error) setFailed(true); });
  }

  function openForm(event, entry) {
    opener.current = event.currentTarget;
    activeForm.current = true;
    const player = film.current;
    resumeOnClose.current = !player.paused && !player.ended;
    player.pause();
    setFormMounted(true);
    setFormRequest(entry);
  }
  const closeForm = useCallback(() => {
    activeForm.current = false;
    setFormRequest(null);
    if (resumeOnClose.current && !document.hidden && !window.matchMedia(motionQuery).matches) {
      film.current.play().catch(() => {});
    }
    resumeOnClose.current = false;
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <main className="talk-lounge" data-emphasis={emphasize} aria-labelledby="lounge-heading">
      <video ref={film} className="lounge-film" src={movie}
        poster={start ? seatedPoster : entryPoster} muted={!soundOn || Boolean(formRequest)}
        playsInline preload="auto" aria-label="iREPS Talk to Us lounge movie"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onTimeUpdate={event => {
          const time = event.currentTarget.currentTime;
          setEmphasize(time >= sceneSixStart && time < 39.2);
        }}>
        <track kind="captions" src={captions} srcLang="en" label="English" />
      </video>

      <section className="lounge-copy" aria-labelledby="lounge-heading">
        <h1 id="lounge-heading"><img src={titleArt} alt="Talk to us" /></h1>
        <p className="lounge-intro"><img src={introArt} alt={introduction} /></p>
        <div className="lounge-actions">
          <button type="button" className="lounge-open" aria-haspopup="dialog"
            onClick={event => openForm(event, "form")}><img src={openArt} alt="Open Form" /></button>
          <button type="button" className="lounge-voice" aria-haspopup="dialog"
            onClick={event => openForm(event, "voice")}><img src={voiceArt} alt="Send Voice Clip" /></button>
        </div>
      </section>

      <button type="button" className="lounge-feedback" aria-haspopup="dialog"
        aria-label="Leave Feedback or Request a Discussion" onClick={event => openForm(event, "form")}>
        <span className="lounge-glass" aria-hidden="true">
          <span className="lounge-glass-back" /><img src={glassArt} alt="" />
        </span>
      </button>

      {showCaptions && caption && <p className="lounge-subtitles">{caption}</p>}
      {failed && <p className="lounge-media-error" role="status">The lounge movie could not load.</p>}

      <div className="lounge-footer">
        <div className="lounge-social" role="group" aria-label="Connect with iREPS">
          <p>Connect with <em>iREPS</em></p>
          <div className="lounge-social-buttons">{socialPlatforms.map(([name, art]) => (
            <button key={name} type="button" disabled aria-label={name} title={name}>
              <img src={art} alt="" />
            </button>
          ))}</div>
        </div>
        <div className="lounge-playback" role="group" aria-label="Movie playback">
          <button type="button" aria-label={playing ? "Pause" : "Play"} title={playing ? "Pause" : "Play"}
            onClick={togglePlayback} disabled={failed}>
            <span className="revenue-film__playback-icon" aria-hidden="true" data-action={playing ? "pause" : "play"} />
          </button>
          <button type="button" aria-label="Captions" title="Captions" aria-pressed={showCaptions}
            onClick={() => setShowCaptions(value => !value)}>CC</button>
        </div>
        <FilmSoundButton videoRef={film} muted={!soundOn} paused={!playing}
          onToggle={() => setSoundOn(value => !value)} audioLevels={soundLevels} />
      </div>
      {formMounted && <LoungeFormPreview request={formRequest} onClose={closeForm} />}
    </main>
  );
}
