"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import FancyButton from "./style/categorybutton";

const charactercategories = [
  { name: "Anime", path: "/services/character-design" },
  { name: "Character Art", path: "/services/character-art" },
  { name: "DND Characters", path: "/services/dnd-characters" },
  { name: "Furry Art", path: "/services/fury-art" },
  { name: "Cartoon Characters", path: "/services/cartoon-characters" },
  { name: "Chibi Characters", path: "/services/chibi-characters" },
  { name: "Concept Art Characters", path: "/services/concept-art" },
  { name: "Cover Art", path: "/services/cover-art" },
  { name: "Dark Fantasy Character", path: "/services/dark-fantasy" },
  { name: "Fantasy Characters", path: "/services/fantasy-characters" },
  { name: "Furry Anthropomorphic Characters", path: "/services/furry-anthropomorphic" },
  { name: "Kawaii Characters", path: "/services/kawaii-characters" },
  { name: "Mascot Characters", path: "/services/mascot-characters" },
  { name: "Pixel Art Characters", path: "/services/pixel-art" },
];

export default function CharacterCategoriesNav() {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
    scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <div className=" w-full sticky top-20 bg-white/70 backdrop-blur-md z-10">
      {/* Left Scroll */}
      <button
        aria-label="Scroll left"
        onClick={() => scroll("left")}
        className="hidden md:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-gray-100 transition z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Scrollable Category Buttons */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scroll-smooth px-8 py-4 no-scrollbar whitespace-nowrap"
      >
        {charactercategories.map((cat) => (
          <FancyButton key={cat.path} href={cat.path} label={cat.name} active={pathname === cat.path} />
        ))}
      </div>

      {/* Right Scroll */}
      <button
        aria-label="Scroll right"
        onClick={() => scroll("right")}
        className="hidden md:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 bg-white shadow rounded-full p-2 hover:bg-gray-100 transition z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
