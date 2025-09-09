"use client";

import { useState } from "react";

export default function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000); // reset after 2 seconds
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">📩 Contact Me</h1>
      <p className="mb-6 text-gray-600">
        Have a question or want to collaborate? Reach out anytime!
      </p>

      <div className="space-y-4">
        <p className="flex items-center gap-2">
          <strong>Email:</strong>{" "}
          <span className="text-blue-600 cursor-pointer" onClick={() => copyToClipboard("aditya100@email.com", "email")}>
            aditya100@email.com
          </span>
          {copied === "email" && <span className="text-green-500 ml-2">Copied!</span>}
        </p>

        <p className="flex items-center gap-2">
          <strong>WhatsApp:</strong>{" "}
          <span className="cursor-pointer" onClick={() => copyToClipboard("+918055583059", "whatsapp")}>
            +91 80555 83059
          </span>
          {copied === "whatsapp" && <span className="text-green-500 ml-2">Copied!</span>}
        </p>

        <p>
          <strong>Follow:</strong>{" "}
          <a href="https://twitter.com/yourhandle" target="_blank" className="text-blue-600">Twitter</a> |{" "}
          <a href="https://linkedin.com/in/yourhandle" target="_blank" className="text-blue-600">LinkedIn</a>
        </p>
      </div>
    </div>
  );
}
