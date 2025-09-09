"use client";
import { useState } from "react";
import Image from "next/image";

interface ImageCarouselProps {
  images: { src: string; alt: string }[];
}

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) return null;

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-96 mb-6">
      <Image src={images[current].src} alt={images[current].alt} fill className="object-cover rounded-xl shadow-md" />
      <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700/50 px-3 py-1 rounded text-white">◀</button>
      <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700/50 px-3 py-1 rounded text-white">▶</button>
    </div>
  );
}
