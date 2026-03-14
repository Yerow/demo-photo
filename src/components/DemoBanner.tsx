"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DemoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center gap-2 bg-[#c8a97e] px-4 py-2"
        >
          <span className="font-[family-name:var(--font-manrope)] text-xs tracking-wider text-[#0a0a0a]">
            Projet de démonstration par{" "}
            <a
              href="https://yupa.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              yupa.dev
            </a>
          </span>
          <button
            onClick={() => setIsVisible(false)}
            className="ml-2 text-[#0a0a0a]/60 transition-colors hover:text-[#0a0a0a]"
            aria-label="Fermer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
