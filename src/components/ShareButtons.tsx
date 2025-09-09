"use client";

import { BsTwitterX, BsWhatsapp } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

export default function ShareButtons() {
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const share = (platform: "twitter" | "facebook" | "whatsapp") => {
    const url = encodeURIComponent(shareUrl);
    const text = encodeURIComponent("Check out this amazing travel story!");
    let link = "";

    switch (platform) {
      case "twitter":
        link = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case "facebook":
        link = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "whatsapp":
        link = `https://api.whatsapp.com/send?text=${text}%20${url}`;
        break;
    }

    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex gap-4 text-black my-4">
      <button
        onClick={() => share("twitter")}
        className="flex items-center gap-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        <BsTwitterX size={18} />
        Twitter
      </button>

      <button
        onClick={() => share("facebook")}
        className="flex items-center gap-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        <FaFacebook size={18} />
        Facebook
      </button>

      <button
        onClick={() => share("whatsapp")}
        className="flex items-center gap-2 px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        <BsWhatsapp size={18} />
        WhatsApp
      </button>
    </div>
  );
}
