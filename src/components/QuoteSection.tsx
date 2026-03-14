"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const quoteText =
  "La photographie est une brève complicité entre la prévoyance et le hasard.";
const attribution = "John Stuart Mill";

export default function QuoteSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const words = quoteText.split(" ");

  return (
    <section
      ref={containerRef}
      className="flex min-h-[60vh] items-center justify-center px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-[family-name:var(--font-cormorant)] text-3xl font-light leading-relaxed text-[#f5f0eb] md:text-5xl md:leading-relaxed lg:text-6xl lg:leading-relaxed">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </p>

        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: words.length * 0.08 + 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 inline-block font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.3em] text-[#8a8a8a]"
        >
          &mdash; {attribution}
        </motion.span>
      </div>
    </section>
  );
}
