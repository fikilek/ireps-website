import { useEffect, useRef, useState } from "react";
import { talkToUsDoorHref } from "../talkToUsEntryAnalytics";

export default function TalkToUsDoor({ reducedMotion }) {
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const showMovie = !reducedMotion && !failed;

  useEffect(() => {
    if (!showMovie) return;
    let active = true;
    const video = videoRef.current;
    video.play().catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
      video.pause();
    };
  }, [showMovie]);

  function enterDoor(event) {
    // The film and hero can share /. Give this history entry the hero's permalink
    // so Back returns here even when the browser has discarded the page.
    if (window.location.pathname === "/" && !event.defaultPrevented &&
        !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      const heroUrl = new URL(window.location.href);
      heroUrl.pathname = "/hero-design";
      window.history.replaceState(window.history.state, "", heroUrl);
    }
  }

  return (
    <a className="temporary-hero__door" href={talkToUsDoorHref} aria-label="Talk to Us" onClick={enterDoor}>
      {showMovie ? (
        <video ref={videoRef} aria-hidden="true" tabIndex={-1} muted loop playsInline
          preload="auto" disablePictureInPicture disableRemotePlayback onError={() => setFailed(true)}>
          <source src="/videos/talk-to-us-door-v0.2.webm" type="video/webm" />
          <source src="/videos/talk-to-us-door-v0.2.mp4" type="video/mp4" onError={() => setFailed(true)} />
        </video>
      ) : (
        <img src="/images/talk-to-us-door-v0.2.jpg" alt="" />
      )}
    </a>
  );
}
