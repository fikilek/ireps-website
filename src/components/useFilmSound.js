import { useRef, useState } from "react";

export default function useFilmSound(videoRef, resumeFilm, initiallyMuted = false) {
  const lastAudibleLevel = useRef(1);
  const [muted, setMuted] = useState(initiallyMuted);
  const [volume, setVolume] = useState(100);
  const [chosen, setChosen] = useState(false);

  function toggleSound() {
    const video = videoRef.current;
    const wasPlaying = !video.paused;
    setChosen(true);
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
    setChosen(true);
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

  return { muted, volume, chosen, toggleSound, changeVolume, syncSound };
}
