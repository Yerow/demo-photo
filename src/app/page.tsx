"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";
import PhotoGrid from "@/components/PhotoGrid";
import CategoryScroller from "@/components/CategoryScroller";
import QuoteSection from "@/components/QuoteSection";

const titleText = "AELA MOREAU";

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const featuredPhotos = photos.filter((p) => p.featured);

  return (
    <main className="bg-[#0a0a0a]">
      {/* ───────── Hero ───────── */}
      <section
        ref={heroRef}
        className="relative flex h-screen items-center justify-center overflow-hidden"
      >
        {/* Background image with parallax */}
        <motion.div className="absolute inset-0" style={{ scale: heroScale }}>
          <Image
            src="/images/editorial-01.jpg"
            alt="Hero background"
            fill
            unoptimized
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/60" />
        </motion.div>

        {/* Content */}
        <motion.div
          className="relative z-10 text-center"
          style={{ opacity: heroOpacity }}
        >
          {/* Title — letter-by-letter stagger */}
          <h1 className="font-[family-name:var(--font-cormorant)] text-6xl font-light tracking-[0.25em] text-[#f5f0eb] sm:text-7xl md:text-8xl lg:text-9xl">
            {titleText.split("").map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.4em] text-[#c8a97e] md:text-base"
          >
            Photographe d&apos;Art &amp; de Mode — Paris
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-[family-name:var(--font-manrope)] text-[10px] uppercase tracking-[0.3em] text-[#8a8a8a]">
              Scroll
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#8a8a8a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* ───────── Selected Work ───────── */}
      <section className="px-6 py-32 md:px-12 lg:px-24">
        <AnimatedSection className="mb-16">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light tracking-[0.15em] text-[#f5f0eb] md:text-5xl">
            Selected Work
          </h2>
          <div className="mt-4 h-px w-16 bg-[#c8a97e]" />
        </AnimatedSection>

        <PhotoGrid photos={featuredPhotos} />

        <AnimatedSection className="mt-16 text-center" delay={0.2}>
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.3em] text-[#c8a97e] transition-colors hover:text-[#f5f0eb]"
          >
            Voir tout le travail
            <motion.span
              className="inline-block"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3 }}
            >
              &rarr;
            </motion.span>
          </Link>
        </AnimatedSection>
      </section>

      {/* ───────── Categories ───────── */}
      <section className="py-32">
        <AnimatedSection className="mb-16 px-6 md:px-12 lg:px-24">
          <h2 className="font-[family-name:var(--font-cormorant)] text-4xl font-light tracking-[0.15em] text-[#f5f0eb] md:text-5xl">
            Explorez
          </h2>
          <div className="mt-4 h-px w-16 bg-[#c8a97e]" />
        </AnimatedSection>

        <CategoryScroller />
      </section>

      {/* ───────── Quote ───────── */}
      <section className="py-32">
        <QuoteSection />
      </section>
    </main>
  );
}
