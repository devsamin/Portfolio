"use client";

import { useEffect, useRef, useState } from "react";

/** Fades the text at edges with more to see; the second layer keeps the scroll line solid. */
function edgeFade({ left, right }) {
  if (!left && !right) return undefined;

  return {
    maskImage: `linear-gradient(to right, ${left ? "transparent" : "#000"}, #000 64px, #000 calc(100% - 64px), ${right ? "transparent" : "#000"}), linear-gradient(#000, #000)`,
    maskSize: "100% calc(100% - 16px), 100% 16px",
    maskPosition: "top, bottom",
    maskRepeat: "no-repeat",
  };
}

/**
 * Text filters on a single line, each with a small raised item count.
 * When they don't fit, the row scrolls sideways above a slim scroll line.
 */
export default function FilterTabs({ label, options, value, onChange }) {
  const scrollerRef = useRef(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const overflowing = edges.left || edges.right;

  useEffect(() => {
    const scroller = scrollerRef.current;
    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      const left = scroller.scrollLeft > 2;
      const right = scroller.scrollLeft < max - 2;
      setEdges((prev) =>
        prev.left === left && prev.right === right ? prev : { left, right },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    observer.observe(scroller.firstElementChild);
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", update);
    };
  }, []);

  const select = (event, id) => {
    const scroller = scrollerRef.current;
    const button = event.currentTarget;
    scroller.scrollTo({
      left:
        button.offsetLeft - (scroller.clientWidth - button.offsetWidth) / 2,
    });
    onChange(id);
  };

  return (
    <div className="mb-10">
      <div
        ref={scrollerRef}
        role="group"
        aria-label={label}
        style={edgeFade(edges)}
        className={`filter-scroll relative overflow-x-auto motion-safe:scroll-smooth ${
          overflowing ? "pb-3" : "border-b border-white/[0.08] pb-6"
        }`}
      >
        <div className="flex w-max items-center gap-x-7">
          {options.map((option) => {
            const active = option.id === value;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                aria-label={`${option.label} (${option.count})`}
                onClick={(event) => select(event, option.id)}
                className={`inline-flex items-start whitespace-nowrap py-2 text-base font-medium transition-colors focus-visible:-outline-offset-2 ${
                  active ? "text-accent-soft" : "text-zinc-300 hover:text-white"
                }`}
              >
                {option.label}
                <span className="-mt-1 ml-0.5 text-xs tabular-nums">
                  {String(option.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
