"use client";
import { useState } from "react";

interface Comment {
  id: string;
  name: string;
  text: string;
}

interface CommentsSectionProps {
  storySlug: string;
}

export default function CommentsSection({ storySlug }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [input, setInput] = useState("");

  const handleAddComment = () => {
    if (!input.trim()) return;
    setComments([
      ...comments,
      { id: `${storySlug}-${Date.now()}`, name: "Anonymous", text: input },
    ]);
    setInput("");
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">💬 Comments</h3>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Write a comment..."
          className="flex-1 px-4 py-2 rounded border focus:outline-none focus:ring-2 focus:ring-yellow-300"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleAddComment}
          className="px-4 py-2 bg-yellow-400 rounded hover:bg-yellow-300 transition"
        >
          Post
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {comments.map((c) => (
          <div key={c.id} className="p-3 bg-gray-100 dark:bg-gray-800 rounded">
            <p className="font-semibold">{c.name}</p>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
