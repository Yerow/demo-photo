"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import type { Photo } from "@/data/photos";
import PhotoCard from "./PhotoCard";

interface PhotoGridProps {
  photos: Photo[];
  category?: string;
}

/**
 * Returns grid span classes based on index position to create
 * an asymmetric masonry-like layout.
 */
function getGridSpan(index: number): string {
  const pattern = index % 6;
  switch (pattern) {
    case 0:
      // Large: spans 2 columns and 2 rows
      return "md:col-span-2 md:row-span-2";
    case 1:
      // Standard single cell
      return "md:col-span-1 md:row-span-1";
    case 2:
      // Tall: spans 2 rows
      return "md:col-span-1 md:row-span-2";
    case 3:
      // Standard single cell
      return "md:col-span-1 md:row-span-1";
    case 4:
      // Wide: spans 2 columns
      return "md:col-span-2 md:row-span-1";
    case 5:
      // Standard single cell
      return "md:col-span-1 md:row-span-1";
    default:
      return "md:col-span-1 md:row-span-1";
  }
}

export default function PhotoGrid({ photos, category }: PhotoGridProps) {
  const filteredPhotos = useMemo(() => {
    if (!category || category === "tous") return photos;
    return photos.filter((photo) => photo.category === category);
  }, [photos, category]);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[300px] lg:auto-rows-[360px]">
      <AnimatePresence mode="popLayout">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${getGridSpan(index)} min-h-0`}
          >
            <div className="h-full [&>div]:h-full [&>div>a]:h-full [&>div>a>div]:h-full [&>div>a>div]:aspect-auto">
              <PhotoCard photo={photo} index={index} />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
