import { useCallback, useEffect, useRef, useState } from "react";
import FilmControls from "../../components/FilmControls";
import WebsiteDoor from "../../components/WebsiteDoor";
import useFilmSound from "../../components/useFilmSound";
import LoungeFormPreview from "./LoungeFormPreview";
import { recordTalkToUsEntry } from "../../talkToUsEntryAnalytics";
import movie from "../../assets/talk-to-us/opening.mp4";
import captions from "../../assets/talk-to-us/opening.en.vtt?url";
import entryPoster from "../../assets/talk-to-us/entry.webp";
import seatedPoster from "../../assets/talk-to-us/seated.webp";
import introArt from "../../assets/talk-to-us/intro-upright.png";
import glassArt from "../../assets/talk-to-us/glass-face-flat.png";
import facebookArt from "../../assets/talk-to-us/facebook.png";
import instagramArt from "../../assets/talk-to-us/instagram.png";
import linkedInArt from "../../assets/talk-to-us/linkedin.png";
import soundLevels from "../../assets/talk-to-us/audio-levels.json";
import "../../components/RevenueProtectionFilm.css";
import "./TalkToUsLounge.css";

const sceneSixStart = 36;
const soundCueKey = "ireps.talkToUs.soundCueSeen";

function firstLoungeVisitInTab() {
  try {
    return sessionStorage.getItem(soundCueKey) !== "1";
  } catch {
    return true;
  }
}

const introduction = "Share your feedback, ask a question, request a demo, or simply start a conversation with the iREPS team.";
const socialPlatforms = [
  ["Facebook", facebookArt], ["Instagram", instagramArt], ["LinkedIn", linkedInArt],
];
const motionQuery = "(prefers-reduced-motion: reduce)";

export default function TalkToUsLounge() {
  useEffect(recordTalkToUsEntry, []);

  const film = useRef(null);
  const opener = useRef(null);
  const activeForm = useRef(false);
  const resumeOnClose = useRef(false);
  const [start] = useState(() => window.location.hash === "#scene-06" ? sceneSixStart : 0);
  const [showEntryCue] = useState(firstLoungeVisitInTab);
  const mutedBeforeForm = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [caption, setCaption] = useState("");
  const [emphasize, setEmphasize] = useState(false);
  const [failed, setFailed] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [formMounted, setFormMounted] = useState(false);

  useEffect(() => {
    if (showEntryCue) {
      try {
        sessionStorage.setItem(soundCueKey, "1");
      } catch {
        // The cue still works for this visit when browser storage is unavailable.
      }
    }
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
  }, [showEntryCue]);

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

  function playFilm() {
    const player = film.current;
    player.play().catch(() => { if (player.error) setFailed(true); });
  }
  const sound = useFilmSound(film, playFilm, true);

  function togglePlayback() {
    const player = film.current;
    if (!player.paused && !player.ended) { player.pause(); return; }
    if (player.ended) player.currentTime = start;
    playFilm();
  }

  function openForm(event) {
    opener.current = event.currentTarget;
    activeForm.current = true;
    const player = film.current;
    resumeOnClose.current = !player.paused && !player.ended;
    mutedBeforeForm.current = player.muted;
    player.pause();
    player.muted = true;
    setFormMounted(true);
    setFormOpen(true);
  }
  const closeForm = useCallback(() => {
    activeForm.current = false;
    setFormOpen(false);
    film.current.muted = mutedBeforeForm.current;
    if (resumeOnClose.current && !document.hidden && !window.matchMedia(motionQuery).matches) {
      film.current.play().catch(() => {});
    }
    resumeOnClose.current = false;
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }, []);

  return (
    <main className="talk-lounge" data-emphasis={emphasize} aria-labelledby="lounge-heading">
      <video ref={film} className="lounge-film" src={movie}
        poster={start ? seatedPoster : entryPoster} muted onVolumeChange={sound.syncSound}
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

      <div className="lounge-content-area">
        <section className="lounge-copy" aria-labelledby="lounge-heading">
          <div className="lounge-glass-frame">
            <div className="lounge-glass-plane">
              <h1 id="lounge-heading">Talk <span>to us</span></h1>
              <p className="lounge-intro">
                <img src={introArt} alt="" />
                <span className="lounge-intro-text">{introduction}</span>
              </p>
              <button type="button" className="lounge-feedback" aria-haspopup="dialog"
                aria-label="Leave Feedback or Request a Discussion" onClick={openForm}>
                <span className="lounge-glass" aria-hidden="true"><img src={glassArt} alt="" /></span>
              </button>
              <div className="lounge-social" role="group" aria-label="iREPS social media">
                {socialPlatforms.map(([name, art]) => (
                  <button key={name} type="button" disabled aria-label={name} title={name}>
                    <span className="lounge-social-face" aria-hidden="true"><img src={art} alt="" /></span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {showCaptions && caption && <p className="lounge-subtitles">{caption}</p>}
      {failed && <p className="lounge-media-error" role="status">The lounge movie could not load.</p>}

      <div className="lounge-footer">
        <WebsiteDoor href="/hero-design" label="Back to website" />
        <button type="button" className="lounge-captions" aria-label="Captions" title="Captions"
          aria-pressed={showCaptions} onClick={() => setShowCaptions(value => !value)}>CC</button>
        <FilmControls videoRef={film} paused={!playing} onTogglePlayback={togglePlayback}
          sound={sound} audioLevels={soundLevels} disabled={failed} promptWhenMuted={showEntryCue} />
      </div>
      {formMounted && <LoungeFormPreview open={formOpen} onClose={closeForm} />}
    </main>
  );
}
