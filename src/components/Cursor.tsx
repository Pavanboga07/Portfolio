import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId = 0;
    let visible = false;
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = e.clientX;
        pos.y = e.clientY;
        cursor.classList.add("is-visible");
      }
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, select, textarea, summary");
      cursor.classList.toggle("is-hover", Boolean(interactive));
    };

    const onLeave = () => {
      visible = false;
      cursor.classList.remove("is-visible");
    };

    const tick = () => {
      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;
      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div className="cursor-ring" ref={cursorRef} aria-hidden="true" />;
};

export default Cursor;
