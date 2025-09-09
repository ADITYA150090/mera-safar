import Image from "next/image";
import { stories } from "@/data/stories";

interface RecommendedStoriesProps {
  currentSlug: string;
  category: string;
}

export default function RecommendedStories({ currentSlug, category }: RecommendedStoriesProps) {
  const recommended = stories
    .filter((s) => s.category === category && s.slug !== currentSlug)
    .slice(0, 3);

  if (recommended.length === 0) return null;

  return (
    <div className="mt-12 text-black">
      <h3 className="text-3xl font-semibold mb-6">📌 Recommended Stories</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommended.map((story) => (
          <a
            key={story.slug}
            href={`/blog/${story.slug}`}
            className="group relative block rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full h-56 md:h-48 lg:h-56 overflow-hidden">
              <Image
                src={story.coverImage}
                alt={story.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={false}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-white text-sm text-center">
                {story.content[0]?.value?.slice(0, 150) + "..."}
              </div>
            </div>

            {/* Text */}
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-500 transition-colors">
                {story.title}
              </h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
                {story.content[0]?.value?.slice(0, 80) + "..."}
              </p>
            </div>

            {/* Category badge */}
            <span className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
              {story.category}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
