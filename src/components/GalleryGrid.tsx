import Image from "next/image";

interface GalleryGridProps {
  images: { src: string; alt: string }[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
      {images.map((img, index) => (
        <div
          key={index}
          className="break-inside-avoid relative w-full mb-4 rounded-xl overflow-hidden shadow-md group"
          style={{ height: `${200 + Math.floor(Math.random() * 200)}px` }} // random height for masonry effect
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
}
