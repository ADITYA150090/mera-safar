"use client";

import { useEffect, useState, useRef } from "react";
import GalleryGrid from "@/components/GalleryGrid";

interface GalleryImage {
  src: string;
  alt: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const fetchImages = async (cursor: string | null = null) => {
    try {
      setLoading(true);
      const res = await fetch(
        `/api/gallery${cursor ? `?nextCursor=${cursor}` : ""}`
      );
      const data = await res.json();

      setImages((prev) => [...prev, ...data.images]);
      setNextCursor(data.nextCursor || null);
      setLoading(false);
    } catch (err) {
      console.error("Error loading images:", err);
      setLoading(false);
    }
  };

  // Load initial images
  useEffect(() => {
    fetchImages();
  }, []);

  // Infinite scroll
  useEffect(() => {
    if (!loaderRef.current || !nextCursor) return;

    const loader = loaderRef.current; // snapshot to avoid warning
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && nextCursor && !loading) {
        fetchImages(nextCursor);
      }
    });

    observer.observe(loader);

    return () => {
      observer.unobserve(loader);
    };
  }, [nextCursor, loading]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">My Pinterest</h1>
      <GalleryGrid images={images} />

      {/* Loader / Observer target */}
      {nextCursor && (
        <div ref={loaderRef} className="py-6 text-center text-gray-500">
          {loading ? "Loading more..." : "Scroll to load more"}
        </div>
      )}
    </div>
  );
}
