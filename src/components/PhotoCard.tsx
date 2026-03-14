"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/data/photos";

interface PhotoCardProps {
  photo: Photo;
  index?: number;
}

export default function PhotoCard({ photo, index = 0 }: PhotoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/work#${photo.slug}`}
        className="group relative block overflow-hidden rounded-none"
        data-cursor="grow"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            unoptimized
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-[#0a0a0a]/0 transition-all duration-500 group-hover:bg-[#0a0a0a]/60" />

          {/* Text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-light text-[#f5f0eb] md:text-3xl">
              {photo.title}
            </h3>
            <span className="mt-2 font-[family-name:var(--font-manrope)] text-xs uppercase tracking-[0.3em] text-[#c8a97e]">
              {photo.category}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
