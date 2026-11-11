"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo } from "./Logo";
import { buttonPrimary } from "@/components/ui/styles";

// Dans l'ordre des sections de la page d'accueil.
const links = [
  { id: "demonstrations", label: "Pour qui", hint: "Restaurants, commerces, services, boutiques" },
  { id: "offres", label: "Offres & tarifs", hint: "Trois formules à prix affichés" },
  { id: "methode", label: "Méthode", hint: "De la demande à la mise en ligne" },
  { id: "nour-web", label: "À propos", hint: "Qui est Nour Web" },
  { id: "questions", label: "FAQ", hint: "Les réponses avant de vous lancer" },
];

/** Section actuellement visible, pour mettre en évidence le lien du menu. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Une section est « active » quand elle occupe la zone juste sous l'en-tête.
      { rootMargin: "-100px 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  return active;
}

/** Rend le défilement de la page (bloqué pendant que le menu mobile est ouvert). */
function unlockPageScroll() {
  document.body.style.overflow = "";
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const active = useActiveSection(pathname === "/");

  /** Ferme le menu et débloque tout de suite le défilement de la page. */
  function closeMenu() {
    unlockPageScroll();
    setOpen(false);
  }

  /**
   * Lien vers une section de l'accueil. Sur l'accueil, on défile nous-mêmes
   * jusqu'à la section (le décalage sous l'en-tête vient de scroll-margin-top
   * dans globals.css). Depuis une autre page, le lien charge l'accueil normalement.
   */
  function goToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    closeMenu();
    const target = document.getElementById(id);
    if (pathname !== "/" || !target) return;
    event.preventDefault();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    history.pushState(null, "", `#${id}`);
  }

  // Ombre sous l'en-tête dès que la page défile, et barre de progression de lecture.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      progress.current?.style.setProperty("transform", `scaleX(${ratio})`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile ouvert : bloque le défilement de la page, ferme avec Échap
  // et se referme si l'écran passe en format ordinateur.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 px-3 py-3 transition-colors duration-300 sm:px-4 ${
        scrolled || open ? "bg-transparent" : "bg-marine"
      }`}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Aller au contenu
      </a>

      {/* Fond assombri derrière le menu mobile */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 -z-10 bg-marine/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Barre flottante */}
      <div
        className={`relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border pl-3 pr-2 transition-[background-color,box-shadow,border-color] duration-300 sm:pl-4 ${
          scrolled || open
            ? "border-white/10 bg-marine/90 shadow-[0_18px_40px_-16px_rgb(11_31_58_/_0.7)] backdrop-blur-xl"
            : "border-white/10 bg-white/[0.04] backdrop-blur-md"
        }`}
      >
        {/* Reflet lumineux sur le bord supérieur */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 -top-px h-px bg-linear-to-r from-transparent via-electrique-clair/70 to-transparent"
        />

        <Logo />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={`/#${link.id}`}
                    onClick={(event) => goToSection(event, link.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-xl px-3.5 py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electrique-clair ${
                      isActive ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-electrique-clair shadow-[0_0_8px_2px] shadow-electrique transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#devis"
            data-cta="header-devis"
            onClick={(event) => goToSection(event, "devis")}
            className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-xl bg-electrique px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-4px] shadow-electrique transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_-2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5"
          >
            {/* Reflet qui traverse le bouton au survol */}
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 blur-sm transition-transform duration-700 group-hover:translate-x-[400%]"
            />
            <span className="relative sm:hidden">Devis</span>
            <span className="relative hidden sm:inline">Demander un devis</span>
            <span aria-hidden="true" className="relative hidden transition-transform group-hover:translate-x-0.5 sm:inline">→</span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className={`origin-center transition-transform [transform-box:fill-box] duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
              />
              <path
                d="M4 12h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className={`transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
              />
              <path
                d="M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className={`origin-center transition-transform [transform-box:fill-box] duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </svg>
          </button>
        </div>

        {/* Progression de lecture de la page */}
        <div aria-hidden="true" className="absolute inset-x-4 -bottom-px h-0.5 overflow-hidden rounded-full">
          <div
            ref={progress}
            className="h-full origin-left bg-linear-to-r from-electrique via-electrique-clair to-white"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Menu mobile : panneau sous la barre, par-dessus la page */}
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          hidden={!open}
          className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-marine p-2 shadow-2xl shadow-black/40 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((link, index) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={`/#${link.id}`}
                    onClick={(event) => goToSection(event, link.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/5 ${isActive ? "bg-white/10" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-semibold tabular-nums ${
                        isActive ? "bg-electrique text-white" : "bg-white/5 text-electrique-clair"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-white">{link.label}</span>
                      <span className="block text-sm text-white/55">{link.hint}</span>
                    </span>
                    <span aria-hidden="true" className="text-electrique-clair transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 border-t border-white/10 px-1 pb-1 pt-3">
              <Link
                href="/#devis"
                onClick={(event) => goToSection(event, "devis")}
                className={`${buttonPrimary} w-full py-3.5`}
              >
                Parler de mon projet →
              </Link>
              <p className="mt-2.5 text-center text-xs text-white/55">Demande gratuite, réponse par devis écrit.</p>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
