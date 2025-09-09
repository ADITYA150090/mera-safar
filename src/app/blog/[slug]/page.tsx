"use client";

import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import { stories } from "@/data/stories";
import BlogMap from "@/components/BlogMap";
import Reaction from "@/components/Reaction";
import CommentsSection from "@/components/CommentsSection";
import RecommendedStories from "@/components/RecommendedStories";
import StoryNavigation from "@/components/kahani";
import DifficultyBadge from "@/components/DifficultyBadge";
import WeatherWidget from "@/components/WeatherWidget";
import PackingChecklist from "@/components/PackingChecklist";
import Breadcrumbs from "@/components/Breadcrumbs";
import ImageCarousel from "@/components/ImageCarousel";
import ShareButtons from "@/components/ShareButtons";
import ReadingProgress from "@/components/ReadingProgress";

interface StoryContentBlock {
  type: "text" | "image" | "component";
  value: string;
  caption?: string;
  props?: Record<string, unknown>;
}

interface Story {
  slug: string;
  title: string;
  category: string;
  coverImage: string;
  images?: string[];
  content: StoryContentBlock[];
}

interface StoryPageProps {
  params: { slug: string };
  searchParams?: Record<string, string | string[] | undefined>;
}

type ComponentMap = {
  DifficultyBadge: React.ComponentProps<typeof DifficultyBadge>;
  BlogMap: React.ComponentProps<typeof BlogMap>;
  WeatherWidget: React.ComponentProps<typeof WeatherWidget>;
  Reaction: undefined;
  PackingChecklist: React.ComponentProps<typeof PackingChecklist>;
  CommentsSection: React.ComponentProps<typeof CommentsSection>;
};

export default function StoryPage({ params }: StoryPageProps) {
  const story = stories.find((s) => s.slug === params.slug);
  if (!story) return notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <ReadingProgress />

      <Breadcrumbs
        trail={[
          { title: "Home", href: "/" },
          { title: "Stories", href: "/blog" },
          { title: story.title, href: `/blog/${story.slug}` },
        ]}
      />

      <ShareButtons />

      <h1 className="text-4xl font-bold">{story.title}</h1>
      <DifficultyBadge level="Hard" />

      {story.images && story.images.length > 0 ? (
        <ImageCarousel images={story.images.map((src) => ({ src, alt: story.title }))} />
      ) : (
        <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-md">
          <Image src={story.coverImage} alt={story.title} fill className="object-cover" />
        </div>
      )}

      {story.content.map((block, idx) => {
        switch (block.type) {
          case "text":
            return (
              <p key={idx} className="text-gray-700 dark:text-gray-200 text-lg my-4">
                {block.value}
              </p>
            );
          case "image":
            return (
              <div key={idx} className="relative w-full h-80 my-6 rounded-xl overflow-hidden shadow-md">
                <Image src={block.value} alt={block.caption || "Story image"} fill className="object-cover" />
                {block.caption && <p className="text-center text-sm text-gray-500 mt-2">{block.caption}</p>}
              </div>
            );
          case "component":
            switch (block.value as keyof ComponentMap) {
              case "DifficultyBadge":
                return <DifficultyBadge key={idx} {...(block.props as React.ComponentProps<typeof DifficultyBadge>)} />;
              case "BlogMap":
                return <BlogMap key={idx} {...(block.props as React.ComponentProps<typeof BlogMap>)} />;
              case "WeatherWidget":
                return <WeatherWidget key={idx} {...(block.props as React.ComponentProps<typeof WeatherWidget>)} />;
              case "Reaction":
                return <Reaction key={idx} />;
              case "PackingChecklist":
                return <PackingChecklist key={idx} {...(block.props as React.ComponentProps<typeof PackingChecklist>)} />;
              case "CommentsSection":
                return <CommentsSection key={idx} {...(block.props as React.ComponentProps<typeof CommentsSection>)} />;
              default:
                return null;
            }
          default:
            return null;
        }
      })}

      <RecommendedStories currentSlug={story.slug} category={story.category} />
      <StoryNavigation currentSlug={story.slug} />
    </div>
  );
}
