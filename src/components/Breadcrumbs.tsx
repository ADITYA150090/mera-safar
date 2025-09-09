"use client";
import Link from "next/link";

interface BreadcrumbsProps {
  trail?: { title: string; href: string }[];
}

export default function Breadcrumbs({ trail }: BreadcrumbsProps) {
  const defaultTrail = [
    { title: "Home", href: "/" },
    { title: "Stories", href: "/blog" },
  ];

  const fullTrail = [...(trail || defaultTrail)];

  return (
    <nav className="text-gray-400 text-sm mb-4">
      {fullTrail.map((t, idx) => (
        <span key={idx}>
          <Link href={t.href} className="hover:text-yellow-300 transition">
            {t.title}
          </Link>
          {idx < fullTrail.length - 1 && " / "}
        </span>
      ))}
    </nav>
  );
}
