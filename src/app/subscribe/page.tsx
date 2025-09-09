"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SubscribePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Save subscription to database or API here
    // For demo, we just set a cookie
    document.cookie = "newsletter_subscribed=true; path=/; max-age=31536000"; // 1 year
    setSubmitted(true);

    setTimeout(() => {
      router.push("/"); // redirect to home after subscribing
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center bg-transparent min-h-screen p-4">
      {!submitted ? (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 w-full max-w-md"
        >
          <h1 className="text-2xl font-bold mb-4 text-center">
            Subscribe to our Newsletter
          </h1>
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded border mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white p-3 rounded font-semibold transition"
          >
            Subscribe
          </button>
        </form>
      ) : (
        <p className="text-lg font-medium text-center">
          Thank you! Redirecting...
        </p>
      )}
    </div>
  );
}
