import React, { useEffect, useRef } from "react";
export default function Sculpture() {
  const canvas = useRef(null);
  useEffect(() => {
    let dispose,
      cancelled = false;
    import("./orbit.js")
      .then(({ mountSculpture }) => {
        if (!cancelled) dispose = mountSculpture(canvas.current);
      })
      .catch(() => {
        /* The static render remains visible if WebGL is unavailable. */
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  return (
    <div className="art" aria-hidden="true">
      <canvas ref={canvas} />
      <img src="./orbita.webp" width="1200" height="1200" alt="" />
    </div>
  );
}
