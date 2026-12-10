import { useEffect, useRef } from "react";

const maxParticles = 720;

function createMetallicParticle() {
  const sprite = document.createElement("canvas");
  sprite.width = 32;
  sprite.height = 32;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const faces = [
    { colour: "#a5b3c2", points: [[3, 10], [15, 3], [29, 9], [17, 17]] },
    { colour: "#657588", points: [[3, 10], [17, 17], [17, 30], [4, 23]] },
    { colour: "#39495d", points: [[17, 17], [29, 9], [28, 22], [17, 30]] },
  ];

  for (const face of faces) {
    context.beginPath();
    for (const [x, y] of face.points) context.lineTo(x, y);
    context.closePath();
    context.fillStyle = face.colour;
    context.fill();
  }

  return sprite;
}

function watchVideoFrames(video, draw) {
  if (typeof video.requestVideoFrameCallback === "function") {
    let frameId;
    function nextFrame(_now, { mediaTime }) {
      draw(mediaTime);
      frameId = video.requestVideoFrameCallback(nextFrame);
    }
    frameId = video.requestVideoFrameCallback(nextFrame);
    return () => video.cancelVideoFrameCallback(frameId);
  }

  let frameId;
  let previousFrame = -1;
  function nextFrame() {
    const currentFrame = Math.floor(video.currentTime * 24);
    if (video.readyState >= 2 && currentFrame !== previousFrame) {
      previousFrame = currentFrame;
      draw(video.currentTime);
    }
    frameId = requestAnimationFrame(nextFrame);
  }
  frameId = requestAnimationFrame(nextFrame);
  return () => cancelAnimationFrame(frameId);
}

export default function OpeningParticleField({ videoRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext("2d");
    const sprite = createMetallicParticle();
    if (!context || !sprite || !video) return;

    const particles = Array.from({ length: maxParticles }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      depth: Math.random(),
      light: 0.2 + Math.random() * 0.66,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.8,
    }));

    let width = 0;
    let height = 0;
    let clipWidth = 0;
    let clipHeight = 0;
    let scale = 1;
    let particleCount = 0;

    function draw(time) {
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      if (width - clipWidth < 1 && height - clipHeight < 1) return;

      const centreX = width / 2;
      const centreY = height / 2;
      const brightness = Math.max(0, Math.min(1, (time - 0.3) / 3.4));
      const travel = time * 0.014 + Math.max(0, time - 9) * 0.019;
      // Match the floating cubes in the logo reveal at the clip's displayed scale.
      const size = clipHeight * 0.024;
      // The video covers the centre. Draw into the surrounding space and behind its feathered edges.
      const innerWidth = clipWidth / 2 - 72;
      const innerHeight = clipHeight / 2 - 72;

      for (let index = 0; index < particleCount; index++) {
        const particle = particles[index];
        const depth = (1 + particle.depth - travel) % 1;
        const perspective = 0.79 / (0.43 + depth);
        const x = centreX + particle.x * centreX * perspective;
        const y = centreY + particle.y * centreY * perspective;
        if (Math.abs(x - centreX) < innerWidth && Math.abs(y - centreY) < innerHeight) continue;

        if (x < -size || y < -size || x > width + size || y > height + size) continue;

        context.globalAlpha = particle.light * brightness * Math.min(1, depth * 14, (1 - depth) * 9);
        const angle = particle.angle + time * particle.spin;
        const sin = Math.sin(angle) * scale;
        const cos = Math.cos(angle) * scale;
        context.setTransform(cos, sin, -sin, cos, x * scale, y * scale);
        context.drawImage(sprite, -size / 2, -size / 2, size, size);
      }
      context.globalAlpha = 1;
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      clipWidth = video.clientWidth;
      clipHeight = video.clientHeight;
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const clipArea = Math.max(1, clipWidth * clipHeight);
      particleCount = Math.min(maxParticles, Math.round(260 * width * height / clipArea));
      draw(video.currentTime);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const stop = watchVideoFrames(video, draw);
    return () => {
      stop();
      observer.disconnect();
    };
  }, [videoRef]);

  return <canvas ref={canvasRef} className="cinematic-opening__particles" aria-hidden="true" />;
}
