"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import PostCard from "@/components/PostCard";
import GalleryGrid from "@/components/GalleryGrid";
import { stories } from "@/data/stories";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ImageType {
  src: string;
  alt: string;
}

const heroImages = [
  "https://res.cloudinary.com/dteinsqz7/image/upload/v1757363466/IMG20250603140816_wfiwtc.jpg",
  "https://res.cloudinary.com/dteinsqz7/image/upload/v1757363406/IMG20250603184640_ju6b6c.jpg",
  "https://res.cloudinary.com/dteinsqz7/image/upload/v1757363383/IMG20250604061943_i9u0lz.jpg",
  "https://res.cloudinary.com/dteinsqz7/image/upload/v1757363313/IMG20250604071723_BURST006_49001742_cfmfpw.jpg",
  "https://res.cloudinary.com/dteinsqz7/image/upload/v1757363439/IMG20250603171524_vha7rr.jpg",
];

export default function LandingPage() {
  const router = useRouter();

  // --- Stories state ---
  const [visibleCount, setVisibleCount] = useState(6);
  const visibleStories = stories.slice(0, visibleCount);
  const handleLoadMoreStories = () => setVisibleCount((prev) => prev + 6);

  // --- Gallery state ---
  const [images, setImages] = useState<ImageType[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // --- Hero slider ---
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % heroImages.length),
      5000
    );
    return () => clearInterval(interval);
  }, []);

  // --- Fetch images ---
  const fetchImages = useCallback(async () => {
    if (loading || !hasMore || images.length >= 15) return; // Limit to 15
    setLoading(true);
    try {
      const url = new URL("/api/gallery", window.location.origin);
      if (nextCursor) url.searchParams.set("nextCursor", nextCursor);

      const res = await fetch(url.toString());
      const data = await res.json();

      if (res.ok) {
        const combinedImages = [...images, ...data.images].slice(0, 15);
        setImages(combinedImages);
        setNextCursor(data.nextCursor);
        if (!data.nextCursor || combinedImages.length >= 15) setHasMore(false);
      } else {
        console.error("Failed to fetch images:", data.error);
        setHasMore(false);
      }
    } catch (err) {
      console.error("Error loading images:", err);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }, [nextCursor, loading, hasMore, images]);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  // --- Infinite scroll for gallery ---
  useEffect(() => {
    const target = loaderRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) fetchImages();
      },
      { threshold: 1 }
    );

    observer.observe(target);
    return () => observer.unobserve(target);
  }, [fetchImages]);

  return (
    <div className="bg-transparent">
      {/* Hero Section */}
      <section className="relative h-[500px]">
        <Image
          src={heroImages[currentIndex]}
          alt="Travel Hero"
          fill
          priority
          className="object-cover brightness-75 transition-opacity duration-1000"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            🌍 Explore the World
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Join me on my adventures across countries, cultures, and cuisines.
          </p>
        </div>
      </section>

      {/* Stories Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">📖 Latest Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStories.map((story) => (
            <PostCard
              key={story.slug}
              title={story.title}
              coverImage={story.coverImage}
              slug={story.slug}
            />
          ))}
        </div>
        {visibleCount < stories.length && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMoreStories}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
            >
              Load More
            </button>
          </div>
        )}
      </section>

      {/* Gallery Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">📷 Travel Gallery</h2>
          <GalleryGrid images={images} />
          {loading && (
            <p className="text-center py-4 text-gray-500">Loading...</p>
          )}
          <div ref={loaderRef} className="h-1"></div>

          {!hasMore && images.length >= 15 && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => router.push("/gallery")}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-500 transition"
              >
                View Full Gallery
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white h-[50vh] flex flex-col justify-center items-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-300">
          ✈️ Subscribe to Our Newsletter
        </h2>
        <form className="flex flex-col md:flex-row gap-4 w-full max-w-md bg-gray-900/70 p-4 rounded-lg shadow-lg backdrop-blur-md">
          <input
            type="email"
            placeholder="Your email"
            className="px-4 py-2 rounded-lg text-gray-900 flex-1 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
          />
          <button className="px-6 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transition">
            Subscribe
          </button>
        </form>
        <div className="flex gap-6 mt-6 text-gray-300">
          <a href="#" className="hover:text-yellow-300 transition">
            Instagram
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Twitter
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            Facebook
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            YouTube
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10 border-t border-gray-700">
        <p>© 2025 My Travel Blog · Built with ❤️ using Tech</p>
      </footer>
    </div>
  );
}
