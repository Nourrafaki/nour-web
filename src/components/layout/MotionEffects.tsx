"use client";

import { useEffect } from "react";

/** Compte de 0 jusqu'au nombre affiché (ex. « 3 500 »), puis remet le texte d'origine. */
function countUp(element: HTMLElement) {
  // On modifie le texte existant (sans recréer de nœud) : moins de travail pour le navigateur.
  const node = element.firstChild;
  if (!(node instanceof Text)) return;
  const text = node;
  const original = text.data;
  const target = Number(original.replace(/\D/g, ""));
  if (!target) return;
  // Séparateur des milliers d'origine (« 3 500 »), ou aucun (« 3500 », écriture utilisée en arabe).
  const separator = original.match(/\d(\D)\d/)?.[1] ?? "";
  const format = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  const duration = 1200;
  const start = performance.now();

  function frame(now: number) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    text.data = progress < 1 ? format(Math.round((target * eased) / 50) * 50) : original;
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/**
 * Découpe un titre en mots masqués qui montent l'un après l'autre.
 * Un passage mis en forme (dégradé, etc.) reste un seul bloc pour garder son rendu.
 */
function splitWords(title: HTMLElement) {
  if (title.dataset.splitDone === "1") return;
  title.dataset.splitDone = "1";
  let index = 0;
  const wrap = (content: Node) => {
    const mask = document.createElement("span");
    mask.className = "split-word";
    const inner = document.createElement("span");
    inner.style.setProperty("--wi", String(index++));
    inner.append(content);
    mask.append(inner);
    return mask;
  };
  for (const node of [...title.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? "").split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      for (const part of parts) {
        if (!part) continue;
        fragment.append(/^\s+$/.test(part) ? document.createTextNode(part) : wrap(document.createTextNode(part)));
      }
      node.replaceWith(fragment);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const placeholder = document.createComment("");
      node.replaceWith(placeholder);
      placeholder.replaceWith(wrap(node));
    }
  }
}

/**
 * Animations de toute la page, pilotées par des attributs :
 * - data-reveal="up|left|right|zoom|line-x|line-y" : l'élément apparaît quand il arrive à l'écran ;
 * - data-stagger (="tilt" pour un effet de perspective) : ses enfants apparaissent l'un après l'autre ;
 * - data-split : les mots du titre montent l'un après l'autre ;
 * - data-magnetic : le bouton est légèrement attiré par le pointeur ;
 * - data-glow : une grande lueur suit le pointeur dans la section ;
 * - data-count : le nombre compte jusqu'à sa valeur ;
 * - data-spotlight : un halo de lumière suit le pointeur ;
 * - data-parallax="0.1" : l'élément décoratif glisse doucement au défilement.
 * Rien n'est caché si JavaScript ne se charge pas ou si l'utilisateur réduit les animations.
 */
export function MotionEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("motion");

    // Apparitions au défilement
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          // Attribut plutôt que classe : React ne l'efface pas lors d'un nouveau rendu.
          element.setAttribute("data-shown", "");
          if (element.hasAttribute("data-count")) countUp(element);
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-split]").forEach(splitWords);
      document
        .querySelectorAll(
          "[data-reveal]:not([data-shown]), [data-stagger]:not([data-shown]), [data-count]:not([data-shown]), [data-split]:not([data-shown])",
        )
        .forEach((element) => observer.observe(element));
    };
    scan();
    // Contenus ajoutés plus tard (changement d'onglet, étapes du formulaire…) : un seul passage par image.
    let scanQueued = false;
    const mutations = new MutationObserver((records) => {
      if (scanQueued || !records.some((record) => [...record.addedNodes].some((node) => node instanceof Element))) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // Halo qui suit le pointeur, lueur de section et boutons magnétiques (souris uniquement)
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let magnet: HTMLElement | null = null;
    function releaseMagnet() {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    }
    let lastPointer: PointerEvent | null = null;
    function onPointerMove(event: PointerEvent) {
      // Un seul calcul par image, même si la souris envoie plus d'événements
      if (!lastPointer) requestAnimationFrame(applyPointer);
      lastPointer = event;
    }
    function applyPointer() {
      const event = lastPointer;
      lastPointer = null;
      if (!event) return;
      const target = event.target as Element | null;
      for (const selector of ["[data-spotlight]", "[data-glow]"]) {
        const zone = target?.closest<HTMLElement>(selector);
        if (!zone) continue;
        const box = zone.getBoundingClientRect();
        zone.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
        zone.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
      }
      if (!finePointer) return;
      const button = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (button !== magnet) releaseMagnet();
      if (!button) return;
      magnet = button;
      const box = button.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) * 0.25;
      const y = (event.clientY - (box.top + box.height / 2)) * 0.35;
      button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
    document.documentElement.addEventListener("pointerleave", releaseMagnet);
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    // Parallaxe des formes décoratives
    let ticking = false;
    function parallax() {
      ticking = false;
      const middle = window.innerHeight / 2;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
        const box = element.getBoundingClientRect();
        if (box.bottom < -200 || box.top > window.innerHeight + 200) return;
        const speed = Number(element.dataset.parallax) || 0.1;
        element.style.translate = `0 ${((box.top + box.height / 2 - middle) * -speed).toFixed(1)}px`;
      });
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(parallax);
    }
    parallax();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", releaseMagnet);
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("motion");
    };
  }, []);

  return null;
}
