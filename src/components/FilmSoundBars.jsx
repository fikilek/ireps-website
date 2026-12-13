import { useEffect, useRef } from "react";
import revenueSoundLevels from "../data/revenueProtectionAudioLevels.json";

const bandCount = 4;

export default function FilmSoundBars({ videoRef, active, audioLevels = revenueSoundLevels }) {
  const barsRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const video = videoRef.current;
    const levels = audioLevels.frames.join("");
    const lastFrame = levels.length / bandCount - 1;
    const bars = Array.from(barsRef.current.children);
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId;
    let previousTime = -1;
    let previousVolume = -1;

    function draw() {
      const time = video.currentTime;
      const volume = video.volume;
      if (time !== previousTime || volume !== previousVolume) {
        const position = Math.min(lastFrame, time * audioLevels.framesPerSecond);
        const before = Math.floor(position);
        const after = Math.min(before + 1, lastFrame);
        const fraction = position - before;
        const gain = Math.sqrt(volume);

        bars.forEach((bar, band) => {
          const start = Number.parseInt(levels[before * bandCount + band], 16) / 15;
          const end = Number.parseInt(levels[after * bandCount + band], 16) / 15;
          const level = start + (end - start) * fraction;
          bar.style.setProperty("--audio-level", 0.14 + 0.86 * level * gain);
        });
        previousTime = time;
        previousVolume = volume;
      }
      frameId = requestAnimationFrame(draw);
    }

    function stopDrawing() {
      cancelAnimationFrame(frameId);
      bars.forEach((bar) => bar.style.removeProperty("--audio-level"));
    }

    function applyMotionPreference() {
      stopDrawing();
      previousTime = -1;
      if (!motionPreference.matches) draw();
    }

    applyMotionPreference();
    motionPreference.addEventListener("change", applyMotionPreference);
    return () => {
      stopDrawing();
      motionPreference.removeEventListener("change", applyMotionPreference);
    };
  }, [active, videoRef, audioLevels]);

  return (
    <span ref={barsRef} className="revenue-film__sound-bars">
      <i /><i /><i /><i />
    </span>
  );
}
