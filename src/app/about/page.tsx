"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const clients = [
  "Vogue France",
  "Dior",
  "Chanel",
  "Louis Vuitton",
  "Hermès",
  "Le Monde",
  "Vanity Fair",
  "Cartier",
];

const awards = [
  "Prix Niépce 2024",
  "PDN 30 Under 30",
  "IPA Gold 2023",
];

function StaggerSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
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

export default function AboutPage() {
  const imageRef = useRef<HTMLDivElement>(null);
  const imageInView = useInView(imageRef, { once: true, margin: "-50px" });

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-6 pb-32 pt-40 md:px-12 lg:px-24">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* ───────── Left Column — Photo ───────── */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <motion.div
            ref={imageRef}
            initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            animate={
              imageInView
                ? { clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)" }
                : { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }
            }
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative aspect-[3/4] w-full overflow-hidden"
          >
            <Image
              src="/images/portrait-04.jpg"
              alt="Aela Moreau — Portrait"
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        {/* ───────── Right Column — Text ───────── */}
        <div className="flex flex-col gap-16">
          {/* Title */}
          <StaggerSection>
            <h1 className="font-[family-name:var(--font-cormorant)] text-6xl font-light tracking-[0.2em] text-[#f5f0eb] md:text-7xl">
              À PROPOS
            </h1>
            <div className="mt-4 h-px w-16 bg-[#c8a97e]" />
          </StaggerSection>

          {/* Bio Paragraphs */}
          <StaggerSection delay={0.1}>
            <p className="font-[family-name:var(--font-manrope)] text-base leading-[1.9] text-[#8a8a8a]">
              Aela Moreau est une photographe d&apos;art et de mode basée à Paris. Diplômée
              de l&apos;École Nationale Supérieure des Beaux-Arts, elle développe depuis plus
              de dix ans une vision singulière où la lumière naturelle dialogue avec
              l&apos;architecture du corps humain. Son travail explore les frontières entre
              le portrait intime et la photographie de mode, créant des images qui
              suspendent le temps.
            </p>
          </StaggerSection>

          <StaggerSection delay={0.2}>
            <p className="font-[family-name:var(--font-manrope)] text-base leading-[1.9] text-[#8a8a8a]">
              Évoluant entre Paris, Milan et New York, Aela collabore avec les plus
              grandes maisons de couture et les publications les plus prestigieuses.
              Chaque projet est une rencontre — un instant de vérité capturé avec
              précision et sensibilité. Son approche mêle rigueur technique et intuition
              artistique, donnant naissance à des images à la fois épurées et profondément
              émouvantes.
            </p>
          </StaggerSection>

          <StaggerSection delay={0.3}>
            <p className="font-[family-name:var(--font-manrope)] text-base leading-[1.9] text-[#8a8a8a]">
              Au-delà des commandes éditoriales et commerciales, Aela poursuit un travail
              personnel autour du corps, de l&apos;ombre et de la mémoire. Ses séries
              photographiques ont été exposées au Palais de Tokyo, à la Maison Européenne
              de la Photographie et aux Rencontres d&apos;Arles. Elle enseigne également
              la photographie contemporaine à l&apos;ENSP d&apos;Arles.
            </p>
          </StaggerSection>

          {/* ───────── Clients ───────── */}
          <div>
            <StaggerSection>
              <h2 className="mb-8 font-[family-name:var(--font-cormorant)] text-2xl font-light tracking-[0.15em] text-[#f5f0eb]">
                Clients
              </h2>
            </StaggerSection>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {clients.map((client, i) => (
                <motion.div
                  key={client}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-[family-name:var(--font-manrope)] text-sm tracking-[0.1em] text-[#8a8a8a]"
                >
                  {client}
                </motion.div>
              ))}
            </div>
          </div>

          {/* ───────── Awards ───────── */}
          <div>
            <StaggerSection>
              <h2 className="mb-8 font-[family-name:var(--font-cormorant)] text-2xl font-light tracking-[0.15em] text-[#f5f0eb]">
                Distinctions
              </h2>
            </StaggerSection>

            <div className="flex flex-col gap-4">
              {awards.map((award, i) => (
                <motion.div
                  key={award}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="h-px w-8 bg-[#c8a97e]" />
                  <span className="font-[family-name:var(--font-manrope)] text-sm tracking-[0.15em] text-[#f5f0eb]">
                    {award}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
