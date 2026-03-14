"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const contactDetails = [
  {
    label: "Email",
    value: "hello@aelamoreau.com",
    href: "mailto:hello@aelamoreau.com",
  },
  {
    label: "Téléphone",
    value: "+33 6 12 34 56 78",
    href: "tel:+33612345678",
  },
  {
    label: "Studio",
    value: "12 Rue de Rivoli, 75001 Paris",
    href: "https://maps.google.com/?q=12+Rue+de+Rivoli+75001+Paris",
  },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com" },
  { name: "Behance", href: "https://behance.net" },
  { name: "Vimeo", href: "https://vimeo.com" },
];

export default function ContactPage() {
  const imageRef = useRef<HTMLDivElement>(null);
  const imageInView = useInView(imageRef, { once: true, margin: "-50px" });

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ───────── Left Side — Contact Info ───────── */}
        <div className="flex flex-col justify-center px-6 pb-20 pt-40 md:px-12 lg:px-24 lg:py-32">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-[family-name:var(--font-cormorant)] text-6xl font-light tracking-[0.2em] text-[#f5f0eb] md:text-7xl lg:text-8xl"
          >
            CONTACT
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 h-px w-16 origin-left bg-[#c8a97e]"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 max-w-md font-[family-name:var(--font-manrope)] text-base leading-relaxed text-[#8a8a8a]"
          >
            Disponible pour des projets artistiques et commerciaux.
          </motion.p>

          {/* Contact Details */}
          <div className="mt-16 flex flex-col gap-10">
            {contactDetails.map((detail, i) => (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.8 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="mb-2 block font-[family-name:var(--font-manrope)] text-[11px] uppercase tracking-[0.3em] text-[#c8a97e]">
                  {detail.label}
                </span>
                <a
                  href={detail.href}
                  target={detail.label === "Studio" ? "_blank" : undefined}
                  rel={detail.label === "Studio" ? "noopener noreferrer" : undefined}
                  className="font-[family-name:var(--font-manrope)] text-lg text-[#f5f0eb] transition-colors hover:text-[#c8a97e]"
                >
                  {detail.value}
                </a>
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 1.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-16"
          >
            <span className="mb-4 block font-[family-name:var(--font-manrope)] text-[11px] uppercase tracking-[0.3em] text-[#c8a97e]">
              Réseaux
            </span>
            <div className="flex gap-8">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 1.4 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -2 }}
                  className="font-[family-name:var(--font-manrope)] text-sm tracking-[0.15em] text-[#8a8a8a] transition-colors hover:text-[#f5f0eb]"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ───────── Right Side — Image ───────── */}
        <motion.div
          ref={imageRef}
          initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
          animate={
            imageInView
              ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }
              : { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }
          }
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative hidden min-h-[60vh] lg:block"
        >
          <Image
            src="/images/art-03.jpg"
            alt="Contact — Aela Moreau"
            fill
            unoptimized
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/20" />
        </motion.div>
      </div>
    </main>
  );
}
