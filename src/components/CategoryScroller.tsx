"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface CategoryItem {
  name: string;
  slug: string;
  image: string;
}

const categories: CategoryItem[] = [
  {
    name: "Portrait",
    slug: "portrait",
    image: "/images/portrait-01.jpg",
  },
  {
    name: "Mode",
    slug: "mode",
    image: "/images/mode-01.jpg",
  },
  {
    name: "Art",
    slug: "art",
    image: "/images/art-01.jpg",
  },
  {
    name: "Editorial",
    slug: "editorial",
    image: "/images/editorial-01.jpg",
  },
];

export default function CategoryScroller() {
  return (
    <section className="w-full overflow-hidden py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 px-6 font-[family-name:var(--font-cormorant)] text-3xl font-light text-[#f5f0eb] md:px-12 md:text-4xl"
      >
        Explorer par cat&eacute;gorie
      </motion.h2>

      <motion.div
        drag="x"
        dragConstraints={{ left: -600, right: 0 }}
        dragElastic={0.1}
        className="flex cursor-grab gap-6 px-6 active:cursor-grabbing md:px-12"
        style={{
          scrollSnapType: "x mandatory",
          overflowX: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {categories.map((category, index) => (
          <motion.div
            key={category.slug}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex-shrink-0 scroll-snap-align-start"
            style={{ scrollSnapAlign: "start" }}
          >
            <Link
              href={`/work?category=${category.slug}`}
              className="group relative block h-[400px] w-[300px] overflow-hidden md:h-[500px] md:w-[380px]"
              data-cursor="grow"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                unoptimized
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="380px"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent transition-opacity duration-500" />

              {/* Category name */}
              <div className="absolute inset-x-0 bottom-0 p-8">
                <span className="mb-2 block font-[family-name:var(--font-manrope)] text-xs uppercase tracking-[0.3em] text-[#c8a97e]">
                  Cat&eacute;gorie
                </span>
                <h3 className="font-[family-name:var(--font-cormorant)] text-4xl font-light text-[#f5f0eb] transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                  {category.name}
                </h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
