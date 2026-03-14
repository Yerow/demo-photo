"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuLinks = [
  { href: "/", label: "Accueil" },
  { href: "/work", label: "Portfolio" },
  { href: "/about", label: "À Propos" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://behance.net", label: "Behance" },
  { href: "https://vimeo.com", label: "Vimeo" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const menuVariants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.4,
      ease,
      when: "afterChildren" as const,
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease,
      when: "beforeChildren" as const,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const linkVariants = {
  closed: {
    y: 40,
    opacity: 0,
    transition: { duration: 0.3, ease },
  },
  open: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease },
  },
};

const socialVariants = {
  closed: {
    y: 20,
    opacity: 0,
    transition: { duration: 0.2 },
  },
  open: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease },
  },
};

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col justify-center bg-[#0a0a0a] px-8"
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          {/* Accent decorative line */}
          <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-transparent via-[#c8a97e]/30 to-transparent" />

          {/* Navigation links */}
          <nav className="flex flex-col gap-6">
            {menuLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <motion.div key={link.href} variants={linkVariants}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block font-serif text-5xl tracking-wide transition-colors ${
                      isActive
                        ? "text-[#c8a97e]"
                        : "text-white hover:text-[#c8a97e]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="ml-4 inline-block h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Social links */}
          <motion.div
            className="absolute bottom-12 left-8 right-8 flex gap-8"
            variants={socialVariants}
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="font-sans text-xs tracking-[0.2em] text-white/50 uppercase transition-colors hover:text-[#c8a97e]"
              >
                {link.label}
              </a>
            ))}
          </motion.div>

          {/* Accent corner detail */}
          <div className="absolute bottom-0 right-0 h-24 w-px bg-gradient-to-t from-[#c8a97e]/20 to-transparent" />
          <div className="absolute bottom-0 right-0 h-px w-24 bg-gradient-to-l from-[#c8a97e]/20 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
