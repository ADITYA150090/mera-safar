"use client";
import { useState } from "react";

export default function Reactions() {
  const [counts, setCounts] = useState({ like: 0, love: 0, wow: 0 });

  const handleReact = (type: keyof typeof counts) => {
    setCounts({ ...counts, [type]: counts[type] + 1 });
  };

  return (
    <div className="flex gap-4 text-black mt-4">
      <button onClick={() => handleReact("like")} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition">
        👍 {counts.like}
      </button>
      <button onClick={() => handleReact("love")} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition">
        ❤️ {counts.love}
      </button>
      <button onClick={() => handleReact("wow")} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition">
        😮 {counts.wow}
      </button>
    </div>
  );
}
