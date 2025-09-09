import Link from "next/link";
import Image from "next/image";

interface PostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
}

export default function PostCard({
  slug,
  title,
  excerpt,
  coverImage,
  date,
}: PostCardProps) {
  return (
    <div className="rounded-xl overflow-hidden shadow-md border hover:shadow-lg transition">
      <div className="relative w-full h-48">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-gray-500 text-sm mb-2">{date}</p>
        <p className="text-gray-700 line-clamp-3 mb-4">{excerpt}</p>
        <Link
          href={`/blog/${slug}`} // <-- pass slug here
          className="text-blue-600 hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}
