"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import MobileMenu from "./MobileMenu";
import CadpWordmark from "@/components/brand/CadpWordmark";
import { RENTREE } from "@/data/rentree";
import type { MenuFormation } from "@/lib/menu-formations";
import NewTabHint from "@/components/ui/NewTabHint";
import { POLES } from "@/data/poles";

// Menu Formations : les 5 pôles et leurs formations (source : src/data/poles.ts)


export default function Header({ menuFormations }: { menuFormations: MenuFormation[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-[var(--banner-h,2.5rem)] left-0 right-0 z-40 transition-all duration-300 border-b-2 border-gold ${
          scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 md:h-24"
          aria-label="Navigation principale"
        >
          {/* Logo */}
          <Link href="/" aria-label="CADP - Accueil" className="shrink-0">
            <CadpWordmark className="text-navy-deep h-10 md:h-11 w-auto" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href={RENTREE.href}
              className="inline-flex items-center whitespace-nowrap shrink-0 rounded-full bg-gold/15 px-3 py-1 text-sm font-semibold text-navy-deep hover:bg-gold/25 transition-colors"
            >
              Rentrée {RENTREE.annee}
            </Link>

            {/* Dropdown formations */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/formations"
                className="flex items-center gap-1 text-sm font-semibold text-navy-deep/80 hover:text-navy-deep transition-colors"
                aria-expanded={dropdownOpen}
              >
                Formations
                <svg aria-hidden="true" focusable="false"
                  className={`size-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>

              {dropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                  <div className="bg-white rounded-xl shadow-2xl border border-navy-deep/10 p-4 w-[min(92vw,680px)] grid grid-cols-2 gap-x-6 gap-y-4">
                    {POLES.map((pole) => (
                      <div key={pole.slug}>
                        <Link
                          href={`/poles/${pole.slug}`}
                          className="block px-2 py-1 text-xs font-semibold uppercase tracking-wide text-navy-deep/70 hover:text-navy-deep"
                        >
                          {pole.name}
                        </Link>
                        <ul>
                          {pole.formations.map((f) => (
                            <li key={f.slug}>
                              <Link href={`/formations/${f.slug}`} className="block px-2 py-1.5 rounded-md hover:bg-cream transition-colors">
                                <span className="font-semibold text-navy-deep text-sm">{f.label}</span>
                                {f.aVenir && <span className="text-xs text-gray-mid"> · avril 2027</span>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/formations" className="col-span-2 px-2 pt-2 border-t border-navy-deep/10 text-sm font-semibold text-navy-deep underline decoration-gold decoration-2 underline-offset-4">
                      Toutes les formations
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink href="/handicap" tone="dark">Handicap</NavLink>
            <NavLink href="/entreprises" tone="dark">Entreprises</NavLink>
            <NavLink href="/equipe" tone="dark">L&apos;équipe</NavLink>
            <NavLink href="/blog" tone="dark">Blog</NavLink>
            <NavLink href="/contact" tone="dark">Contact</NavLink>
          </div>

          {/* CTA desktop */}
          <div className="hidden md:flex items-center gap-5 ml-8">
            <a
              href="https://app.cadp.pro/connexion"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center whitespace-nowrap shrink-0 px-4 py-2 border-2 border-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold transition-colors"
            >
              Mon espace
              <NewTabHint />
            </a>
            <Link
              href="/candidater"
              className="inline-flex items-center whitespace-nowrap shrink-0 px-5 py-2.5 bg-gold text-navy-deep rounded-lg font-semibold text-sm hover:bg-gold-light transition-colors"
            >
              Je candidate
            </Link>
            <Link
              href="/entreprises"
              className="inline-flex items-center whitespace-nowrap shrink-0 px-5 py-2.5 border-2 border-navy-deep text-navy-deep rounded-lg font-semibold text-sm hover:bg-navy-deep hover:text-white transition-colors"
            >
              Je recrute
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center bg-navy-deep text-white rounded-md p-2.5"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <svg aria-hidden="true" focusable="false" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} formations={menuFormations} />
    </>
  );
}
