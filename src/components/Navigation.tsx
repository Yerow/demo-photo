"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/work", label: "Portfolio" },
  { href: "/about", label: "À Propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8"
        style={{ mixBlendMode: "difference" }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-lg tracking-[0.3em] text-white uppercase transition-opacity hover:opacity-70"
            data-cursor="grow"
          >
            AELA MOREAU
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative font-sans text-sm tracking-widest text-white uppercase transition-opacity hover:opacity-70"
                  data-cursor="grow"
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-white transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            className="relative z-50 flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            data-cursor="grow"
          >
            <span
              className={`block h-px w-6 bg-white transition-all duration-300 ease-out ${
                isMenuOpen
                  ? "translate-y-[7px] rotate-45"
                  : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-white transition-all duration-300 ease-out ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-white transition-all duration-300 ease-out ${
                isMenuOpen
                  ? "-translate-y-[7px] -rotate-45"
                  : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
