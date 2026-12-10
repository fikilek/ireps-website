import { useEffect, useRef } from "react";

export default function WebsiteEntryPreview() {
  const screenRef = useRef(null);

  useEffect(() => {
    screenRef.current.focus();
  }, []);

  return (
    <main
      ref={screenRef}
      className="cinematic-entry__website"
      aria-labelledby="website-entry-title"
      tabIndex={-1}
    >
      <img src="/images/04_triangle_with_ireps.png" alt="" />
      <h1 id="website-entry-title">iREPS LOADING...</h1>
    </main>
  );
}
