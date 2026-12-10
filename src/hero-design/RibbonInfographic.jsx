import { useEffect, useRef, useState } from "react";

const zoomLevels = [1, 1.5, 2, 2.5, 3];

function isBackdrop(event) {
  const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
  return event.clientX < left || event.clientX >= right ||
    event.clientY < top || event.clientY >= bottom;
}

export default function RibbonInfographic({ topic, onClose }) {
  const { src, width, height, alt } = topic.infographic;
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const imageRef = useRef(null);
  const backdropPress = useRef(null);
  const backdropClick = useRef(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [atFullWidth, setAtFullWidth] = useState(false);
  const [failed, setFailed] = useState(false);
  const [assetUrl, setAssetUrl] = useState(src);
  const zoom = zoomLevels[zoomIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
      closeRef.current.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const image = imageRef.current;
    if (!image) return;

    function updateZoomLimit() {
      const { left, right } = getComputedStyle(dialog);
      const availableWidth = document.documentElement.clientWidth - parseFloat(left) - parseFloat(right);
      setAtFullWidth(
        dialog.getBoundingClientRect().width >= availableWidth - 1 &&
        image.getBoundingClientRect().width >= image.parentElement.clientWidth - 1,
      );
    }

    const observer = new ResizeObserver(updateZoomLimit);
    observer.observe(dialog);
    observer.observe(image);
    window.addEventListener("resize", updateZoomLimit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateZoomLimit);
    };
  }, [failed]);

  function retryImage() {
    const retryUrl = new URL(src, window.location.href);
    retryUrl.searchParams.set("retry", String(Date.now()));
    setAssetUrl(retryUrl.href);
    setFailed(false);
  }

  return (
    <dialog
      ref={dialogRef}
      className="temporary-hero__infographic"
      aria-labelledby="ribbon-infographic-title"
      style={{ "--infographic-ratio": width / height, "--infographic-zoom": zoom }}
      onClose={onClose}
      onPointerDown={(event) => {
        if (!event.isPrimary) return;
        backdropClick.current = false;
        backdropPress.current = event.button === 0 && isBackdrop(event)
          ? { id: event.pointerId, x: event.clientX, y: event.clientY }
          : null;
      }}
      onPointerUp={(event) => {
        if (!event.isPrimary) return;
        const press = backdropPress.current;
        backdropClick.current = press?.id === event.pointerId && isBackdrop(event) &&
          Math.hypot(event.clientX - press.x, event.clientY - press.y) <= 8;
        backdropPress.current = null;
      }}
      onPointerCancel={() => {
        backdropPress.current = null;
        backdropClick.current = false;
      }}
      onClick={(event) => {
        const dismiss = backdropClick.current;
        backdropClick.current = false;
        if (dismiss) event.currentTarget.close();
      }}
    >
      <header className="temporary-hero__infographic-bar">
        <h2 id="ribbon-infographic-title">{topic.title}</h2>
        {!failed && (
          <div className="temporary-hero__infographic-zoom" role="group" aria-label="Infographic zoom">
            <button
              type="button"
              className="temporary-hero__control"
              aria-label="Zoom out"
              disabled={zoomIndex === 0}
              onClick={() => setZoomIndex((current) => current - 1)}
            >
              −
            </button>
            <span aria-live="polite">{zoom === 1 ? "Fit" : atFullWidth ? "Max" : `${zoom * 100}%`}</span>
            <button
              type="button"
              className="temporary-hero__control"
              aria-label="Zoom in"
              disabled={atFullWidth || zoomIndex === zoomLevels.length - 1}
              onClick={() => setZoomIndex((current) => current + 1)}
            >
              +
            </button>
          </div>
        )}
        <button
          ref={closeRef}
          type="button"
          className="temporary-hero__control"
          aria-label="Close infographic"
          onClick={() => dialogRef.current.close()}
        >
          ×
        </button>
      </header>
      <div
        className="temporary-hero__infographic-scroll"
        role="region"
        aria-label="Infographic"
        tabIndex={0}
      >
        {failed ? (
          <div className="temporary-hero__infographic-error">
            <p role="status">The infographic could not load.</p>
            <button type="button" className="temporary-hero__control" onClick={retryImage}>
              Try again
            </button>
          </div>
        ) : (
          <img
            ref={imageRef}
            src={assetUrl}
            width={width}
            height={height}
            alt={alt}
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </dialog>
  );
}
