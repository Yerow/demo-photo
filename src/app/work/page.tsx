"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { photos, categories } from "@/data/photos";
import type { Category } from "@/data/photos";
import PhotoGrid from "@/components/PhotoGrid";

const categoryLabels: Record<Category, string> = {
  tous: "Tous",
  portrait: "Portrait",
  mode: "Mode",
  art: "Art",
  editorial: "Éditorial",
};

const titleText = "WORK";

export default function WorkPage() {
  const [selected, setSelected] = useState<Category>("tous");

  const filtered =
    selected === "tous"
      ? photos
      : photos.filter((p) => p.category === selected);

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 pb-32 pt-40 md:px-12 lg:px-24">
      {/* ───────── Header ───────── */}
      <div className="mb-20">
        <h1 className="font-[family-name:var(--font-cormorant)] text-7xl font-light tracking-[0.2em] text-[#f5f0eb] md:text-8xl lg:text-9xl">
          {titleText.split("").map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl font-[family-name:var(--font-manrope)] text-base leading-relaxed text-[#8a8a8a]"
        >
          Une sélection de travaux personnels et de commandes.
        </motion.p>
      </div>

      {/* ───────── Category Filters ───────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 flex flex-wrap gap-8"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className="relative pb-2 font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.25em] transition-colors"
            style={{
              color: selected === cat ? "#f5f0eb" : "#8a8a8a",
            }}
          >
            {categoryLabels[cat]}

            {selected === cat && (
              <motion.div
                layoutId="active-filter-underline"
                className="absolute bottom-0 left-0 h-px w-full bg-[#c8a97e]"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
          </button>
        ))}
      </motion.div>

      {/* ───────── Photo Grid ───────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <PhotoGrid photos={filtered} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
