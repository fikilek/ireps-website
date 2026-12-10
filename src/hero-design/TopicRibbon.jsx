import { useEffect, useRef, useState } from "react";
import { heroTopics } from "../data/heroTopics";
import RibbonInfographic from "./RibbonInfographic";
import { ribbonSymbols } from "./ribbonSymbols";

const ribbonJumps = [
  { label: "First topic", last: false },
  { label: "Last topic", last: true },
];

function useRibbonMotion(viewportRef, runRef, paused) {
  useEffect(() => {
    if (paused) return;
    const viewport = viewportRef.current;
    const run = runRef.current;
    let runWidth = run.offsetWidth;
    let previousTime;
    let writtenPosition = viewport.scrollLeft;
    let position = writtenPosition;
    let frameId;

    const observer = new ResizeObserver(() => { runWidth = run.offsetWidth; });
    observer.observe(run);

    function advance(time) {
      if (previousTime !== undefined && runWidth > 0) {
        if (viewport.scrollLeft !== writtenPosition) position = viewport.scrollLeft;
        const elapsed = Math.min(time - previousTime, 35);
        position = (position + elapsed * 0.045) % runWidth;
        viewport.scrollLeft = position;
        writtenPosition = viewport.scrollLeft;
      }
      previousTime = time;
      frameId = requestAnimationFrame(advance);
    }

    frameId = requestAnimationFrame(advance);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [paused, runRef, viewportRef]);
}

function TopicArtwork({ topic }) {
  const symbol = ribbonSymbols[topic.id];

  return (
    <span className="temporary-hero__artwork" data-artwork={topic.artwork} aria-hidden="true">
      {symbol ? (
        <svg
          className="temporary-hero__line-symbol"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          focusable="false"
        >
          <path d={symbol} />
        </svg>
      ) : (
        <span className="temporary-hero__motif"><i /><i /><i /></span>
      )}
      {topic.infographic && (
        <span className="temporary-hero__infographic-label">View infographic ↗</span>
      )}
    </span>
  );
}

export default function TopicRibbon({ reducedMotion }) {
  const viewportRef = useRef(null);
  const runRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [focusedCard, setFocusedCard] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [openTopic, setOpenTopic] = useState(null);
  const [keyboardIndex, setKeyboardIndex] = useState(0);
  const [pausedByVisitor, setPausedByVisitor] = useState(false);
  const [touching, setTouching] = useState(false);
  const activeCard = hoveredCard ?? focusedCard ?? selectedCard;
  const paused = reducedMotion || pausedByVisitor || touching || activeCard !== null || openTopic !== null;
  useRibbonMotion(viewportRef, runRef, paused);

  useEffect(() => {
    if (selectedCard === null) return;

    function dismissOnOutsidePress(event) {
      if (!event.target.closest(".temporary-hero__card")) setSelectedCard(null);
    }

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePress);
  }, [selectedCard]);

  function moveRibbon(direction) {
    const viewport = viewportRef.current;
    const card = runRef.current.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(runRef.current).columnGap);
    setPausedByVisitor(true);
    setSelectedCard(null);
    viewport.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  function jumpToTopic(last) {
    const viewport = viewportRef.current;
    const left = last
      ? viewport.scrollLeft + runRef.current.getBoundingClientRect().right - viewport.getBoundingClientRect().right
      : 0;
    setPausedByVisitor(true);
    setSelectedCard(null);
    setKeyboardIndex(last ? heroTopics.length - 1 : 0);
    viewport.scrollTo({ left, behavior: "instant" });
  }

  function navigateCards(event, index) {
    const targets = {
      ArrowLeft: Math.max(0, index - 1),
      ArrowRight: Math.min(heroTopics.length - 1, index + 1),
      Home: 0,
      End: heroTopics.length - 1,
    };
    if (event.key === "Escape") {
      setSelectedCard(null);
      event.currentTarget.blur();
    }
    const next = targets[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    const card = event.currentTarget.closest("ol").querySelectorAll("button[data-topic]")[next];
    card.focus({ preventScroll: true });
    card.scrollIntoView({ behavior: "instant", block: "nearest", inline: "nearest" });
  }

  function activateTopic(event, topic, index, duplicate, key) {
    if (!topic.infographic) {
      setSelectedCard((current) => current === key ? null : key);
      return;
    }

    let trigger = event.currentTarget;
    if (duplicate) {
      const viewport = trigger.closest(".temporary-hero__ribbon-viewport");
      const originalRun = viewport.querySelector(".temporary-hero__ribbon-run");
      viewport.scrollLeft -= originalRun.offsetWidth;
      trigger = originalRun.querySelectorAll("button[data-topic]")[index];
    }
    trigger.focus({ preventScroll: true });
    setSelectedCard(null);
    setOpenTopic(topic);
  }

  function renderRun(duplicate) {
    return (
      <ol
        className="temporary-hero__ribbon-run"
        ref={duplicate ? undefined : runRef}
        aria-hidden={duplicate || undefined}
        role="list"
      >
        {heroTopics.map((topic, index) => {
          const key = `${duplicate ? "copy" : "original"}-${topic.id}`;
          const Card = duplicate ? "div" : "button";
          return (
            <li key={topic.id}>
              <Card
                className="temporary-hero__card"
                type={duplicate ? undefined : "button"}
                tabIndex={duplicate ? undefined : index === keyboardIndex ? 0 : -1}
                aria-pressed={duplicate || topic.infographic ? undefined : selectedCard === key}
                aria-haspopup={!duplicate && topic.infographic ? "dialog" : undefined}
                data-topic={topic.id}
                data-active={activeCard === key}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHoveredCard(key);
                }}
                onPointerLeave={() => setHoveredCard((current) => current === key ? null : current)}
                onFocus={(event) => {
                  setKeyboardIndex(index);
                  if (event.currentTarget.matches(":focus-visible")) setFocusedCard(key);
                }}
                onBlur={() => setFocusedCard((current) => current === key ? null : current)}
                onClick={(event) => activateTopic(event, topic, index, duplicate, key)}
                onKeyDown={duplicate ? undefined : (event) => navigateCards(event, index)}
              >
                <TopicArtwork topic={topic} />
                {topic.status && <span className="temporary-hero__topic-status">{topic.status}</span>}
                <span className="temporary-hero__topic">
                  <span className="temporary-hero__topic-title">{topic.title}</span>
                  <span className="temporary-hero__topic-chapter">{topic.chapter}</span>
                </span>
              </Card>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <section className="temporary-hero__ribbon" aria-labelledby="hero-ribbon-title">
      <div className="temporary-hero__ribbon-header">
        <div className="temporary-hero__ribbon-controls temporary-hero__ribbon-controls--jumps" role="group" aria-label="Ribbon jumps">
          {ribbonJumps.map(({ label, last }) => (
            <span className="temporary-hero__ribbon-jump" key={label}>
              <button
                type="button"
                className="temporary-hero__control"
                aria-label={label}
                onClick={() => jumpToTopic(last)}
              >
                <span className="temporary-hero__jump-icon" data-last={last} aria-hidden="true">
                  <span className="temporary-hero__arrow" />
                </span>
              </button>
              <span className="temporary-hero__jump-tooltip" aria-hidden="true">{label}</span>
            </span>
          ))}
        </div>
        <h2 id="hero-ribbon-title">A GLIMPSE OF WHAT’S COMING</h2>
        <div className="temporary-hero__ribbon-controls" role="group" aria-label="Ribbon controls">
          <button
            type="button"
            className="temporary-hero__control"
            aria-label="Previous topic"
            onClick={() => moveRibbon(-1)}
          >
            <span className="temporary-hero__arrow" aria-hidden="true" />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              className="temporary-hero__control"
              aria-label={pausedByVisitor ? "Play ribbon" : "Pause ribbon"}
              onClick={() => setPausedByVisitor((current) => !current)}
            >
              <span className="temporary-hero__transport" data-paused={pausedByVisitor} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="temporary-hero__control"
            aria-label="Next topic"
            onClick={() => moveRibbon(1)}
          >
            <span className="temporary-hero__arrow temporary-hero__arrow--next" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        className="temporary-hero__ribbon-viewport"
        data-spotlight={activeCard !== null}
        onPointerDown={(event) => {
          if (event.pointerType === "touch") setTouching(true);
        }}
        onPointerUp={() => setTouching(false)}
        onPointerCancel={() => setTouching(false)}
        onPointerLeave={() => {
          setTouching(false);
          setHoveredCard(null);
        }}
        onWheel={(event) => {
          if (event.deltaX) setPausedByVisitor(true);
        }}
      >
        <div className="temporary-hero__ribbon-track">
          {renderRun(false)}
          {!reducedMotion && renderRun(true)}
        </div>
      </div>
      {openTopic && <RibbonInfographic topic={openTopic} onClose={() => setOpenTopic(null)} />}
    </section>
  );
}
