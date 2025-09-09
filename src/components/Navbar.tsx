"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    if (savedTheme) setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") html.classList.add("dark");
    else html.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme(theme === "light" ? "dark" : "light");

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-red-900/10 shadow-md border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo + Name */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="https://static.vecteezy.com/system/resources/thumbnails/014/299/685/small/vector-cartoon-yellow-sun-shining-light-rays-to-heat-the-summer-isolated-on-white-background-png.png"
            alt="Logo"
            width={48}
            height={48}
            className="rounded-full"
            priority
          />
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            Aditya Tales
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link
            href="/blog"
            className="text-gray-800 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400 transition"
          >
            Stories
          </Link>
          <Link
            href="/gallery"
            className="text-gray-800 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400 transition"
          >
            Gallery
          </Link>
          <Link
            href="/contact"
            className="text-gray-800 dark:text-gray-200 hover:text-yellow-600 dark:hover:text-yellow-400 transition"
          >
            Contact
          </Link>
          <button
            onClick={toggleTheme}
            className="ml-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className="text-gray-800 dark:text-gray-200"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Items */}
      {open && (
        <div className="md:hidden flex flex-col bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 p-4 gap-4 animate-fadeIn">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Home
          </Link>
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Stories
          </Link>
          <Link
            href="/gallery"
            onClick={() => setOpen(false)}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Gallery
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
