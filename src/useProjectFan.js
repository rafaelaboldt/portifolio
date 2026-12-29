import { useEffect, useRef } from "react";

const clamp = (value) => Math.max(0, Math.min(1, value));

// The paused animations follow the viewport, so the fan opens and closes with scroll.
export default function useProjectFan(filter) {
  const grid = useRef(null);
  useEffect(() => {
    const element = grid.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let animations = [];
    let frame = 0;
    let visible = false;
    let focused = false;
    let disposed = false;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      animations.forEach((animation) => animation.cancel());
      animations = [];
    }

    function update() {
      frame = 0;
      if (!animations.length || focused) return;
      const top = element.getBoundingClientRect().top;
      const progress = clamp((innerHeight * 0.64 - top) / (innerHeight * 0.49));
      // Keep the fan on screen briefly before the cards unfold.
      const eased = progress * progress * (3 - 2 * progress);
      animations.forEach((animation) => {
        animation.currentTime = eased * 1000;
      });
    }

    function schedule() {
      if (visible && !frame && !focused) frame = requestAnimationFrame(update);
    }

    function build() {
      clear();
      if (disposed || motion.matches || filter !== "Todos" || focused) return;
      const cards = Array.from(element.children);
      if (!cards.length) return;
      const rect = element.getBoundingClientRect();
      const boxes = cards.map((card) => card.getBoundingClientRect());
      const scale = Math.min(0.64, (rect.width * 0.43) / boxes[0].width);
      const spread = Math.min(rect.width * 0.17, boxes[0].width * 0.38);
      const center = rect.top + boxes[0].height * 0.37;
      cards.forEach((card, index) => {
        const box = boxes[index];
        const offset = index - (cards.length - 1) / 2;
        const dx = rect.left + rect.width / 2 - box.left - box.width / 2;
        const dy = center - box.top - box.height / 2 + Math.abs(offset) * 14;
        const animation = card.animate(
          [
            {
              transform: `translate(${dx + offset * spread}px,${dy}px) rotate(${offset * 12}deg) scale(${scale})`,
              offset: 0,
            },
            {
              transform: `translate(${dx + offset * spread}px,${dy}px) rotate(${offset * 12}deg) scale(${scale})`,
              offset: 0.16,
            },
            {
              transform: "translate(0px,0px) rotate(0deg) scale(1)",
              offset: 1,
            },
          ],
          { duration: 1000, fill: "both", easing: "linear" },
        );
        animation.pause();
        animations.push(animation);
        const caption = card
          .querySelector(".copy")
          .animate(
            [{ opacity: 0 }, { opacity: 0, offset: 0.46 }, { opacity: 1 }],
            { duration: 1000, fill: "both" },
          );
        caption.pause();
        animations.push(caption);
      });
      update();
    }

    function focus() {
      focused = true;
      clear();
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(element);
    const size = new ResizeObserver(build);
    size.observe(element);
    element.addEventListener("focusin", focus);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", build);
    motion.addEventListener("change", build);
    document.fonts.ready.then(() => {
      if (!disposed) build();
    });
    build();
    return () => {
      disposed = true;
      clear();
      observer.disconnect();
      size.disconnect();
      element.removeEventListener("focusin", focus);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", build);
      motion.removeEventListener("change", build);
    };
  }, [filter]);
  return grid;
}
