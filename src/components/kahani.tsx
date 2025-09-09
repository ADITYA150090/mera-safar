"use client";

import { useRouter } from "next/navigation";
import { stories } from "@/data/stories";

interface StoryNavigationProps {
  currentSlug: string;
}

export default function StoryNavigation({ currentSlug }: StoryNavigationProps) {
  const router = useRouter();
  const index = stories.findIndex((s) => s.slug === currentSlug);

  const prev = stories[index - 1];
  const next = stories[index + 1];

  return (
    <div className="flex justify-between mt-10">
      {prev ? (
        <button
          onClick={() => router.push(`/blog/${prev.slug}`)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          ← {prev.title}
        </button>
      ) : <div />}

      {next && (
        <button
          onClick={() => router.push(`/blog/${next.slug}`)}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
        >
          {next.title} →
        </button>
      )}
    </div>
  );
}
