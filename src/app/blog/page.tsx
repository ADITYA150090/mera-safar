"use client";

import { useState, useMemo } from "react";
import PostCard from "@/components/PostCard";
import { stories } from "@/data/stories";

interface Story {
  slug: string;
  title: string;
  coverImage: string;
  category: string;
  excerpt?: string;
  date?: string;
}

export default function StoriesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);

  // Unique categories
  const categories = useMemo(
    () => Array.from(new Set(stories.map((s) => s.category))),
    []
  );

  // Filtered stories
  const filteredStories = useMemo(() => {
    return stories
      .filter((story) =>
        story.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((story) =>
        selectedCategory
          ? story.category.toLowerCase() === selectedCategory.toLowerCase()
          : true
      );
  }, [searchTerm, selectedCategory]);

  // Stories to display
  const visibleStories = filteredStories.slice(0, visibleCount);

  const handleLoadMore = () => setVisibleCount((prev) => prev + 6);

  return (
    <div className="max-w-7xl mx-auto p-4 flex flex-col lg:flex-row gap-6">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 flex-shrink-0">
        <div className="sticky top-20 space-y-4">
          <input
            type="text"
            placeholder="Search stories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border rounded"
          />

          <div className="mt-4">
            <h3 className="font-bold mb-2">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  aria-pressed={selectedCategory === null}
                  className={`cursor-pointer transition ${
                    selectedCategory === null
                      ? "font-bold text-blue-600"
                      : "hover:text-blue-500"
                  }`}
                  onClick={() => setSelectedCategory(null)}
                >
                  All
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    aria-pressed={selectedCategory?.toLowerCase() === cat.toLowerCase()}
                    className={`cursor-pointer transition ${
                      selectedCategory?.toLowerCase() === cat.toLowerCase()
                        ? "font-bold text-blue-600"
                        : "hover:text-blue-500"
                    }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Stories Grid */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-6">Travel Stories</h1>

        {visibleStories.length === 0 ? (
          <p className="text-gray-500 italic">No stories found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleStories.map((story) => (
              <PostCard
                key={story.slug}
                title={story.title}
                coverImage={story.coverImage}
                slug={story.slug}
                excerpt={story.excerpt}
                date={story.date}
              />
            ))}
          </div>
        )}

        {visibleCount < filteredStories.length && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
