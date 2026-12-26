"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Inclinaison 3D légère qui suit la souris (image d'accueil, démonstrations).
 * Inactive sur écran tactile et si l'utilisateur réduit les animations.
 */
export function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function canTilt() {
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function onMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current;
    if (!element || !canTilt()) return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    element.style.setProperty("--glare-x", `${(x + 0.5) * 100}%`);
    element.style.setProperty("--glare-y", `${(y + 0.5) * 100}%`);
  }

  function onLeave() {
    const element = ref.current;
    if (!element) return;
    element.style.transform = "";
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group/visual relative transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
      {/* Reflet qui suit la souris */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover/visual:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgb(255 255 255 / 0.14), transparent 60%)",
        }}
      />
    </div>
  );
}
