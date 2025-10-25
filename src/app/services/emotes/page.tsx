"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import CategoriesNav from "@/component/CategoriesNav";
import { X } from "lucide-react";
import Link from "next/link";
import GraphicButem from "@/component/style/button";
import HoverButton from "@/component/style/hoverButton";

type GraphicItem = {
  _id: string;
  title: string;
  imageUrl: string;
  subType: string;
};

// ✅ Price Map with labels
const priceMap: Record<"static" | "animated", string[]> = {
  static: ["Premium ($29.99)", "Standard ($19.99)", "Basic ($14.99)"],
  animated: ["Premium Animated ($59.99)", "Standard Animated ($39.99)", "Basic Animated ($29.99)"],
};

export default function EmotesPage() {
  const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
  const [items, setItems] = useState<GraphicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GraphicItem | null>(null);

  // ✅ Disable right-click globally
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener("contextmenu", handleContextMenu);
    return () => document.removeEventListener("contextmenu", handleContextMenu);
  }, []);

  // ✅ Fetch emotes
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const query = `*[_type=="streamgraphics" &&
        lower(category) == "emotes" &&
        lower(subType) == lower($sub)
      ] | order(_createdAt asc){
        _id,
        title,
        "imageUrl": image.asset->url,
        subType
      }`;

      try {
        const data = await client.fetch(query, { sub: activeSub });
        setItems(data);
      } catch (error) {
        console.error("Sanity fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeSub]);

  const chunkArray = (arr: GraphicItem[], size: number) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
    return chunks;
  };

  return (
    <div className="min-h-screen bg-white select-none">
      <CategoriesNav />

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-3 p-6 pt-28 mb-10">
        <HoverButton
          onClick={() => setActiveSub("static")}
          className={`border text-sm font-medium transition ${
            activeSub === "static"
              ? "bg-black text-white border-black"
              : "bg-white text-gray-700 hover:text-white border-gray-300 hover:bg-gray-100"
          }`}
        >
          Static Emotes
        </HoverButton>

        <HoverButton
          onClick={() => setActiveSub("animated")}
          className={`border text-sm font-medium transition ${
            activeSub === "animated"
              ? "bg-black text-white border-black"
              : "bg-white text-gray-700 hover:text-white border-gray-300 hover:bg-gray-100"
          }`}
        >
          Animated Emotes
        </HoverButton>
      </div>

      {/* Grid Section */}
      {loading ? (
        <p className="text-center text-gray-500">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500">No {activeSub} emotes found</p>
      ) : (
        <div>
          {chunkArray(items, 3).map((group, groupIndex) => (
            <div key={groupIndex} className="mb-10">
              {priceMap[activeSub][groupIndex] && (
                <h2 className="text-xl font-semibold text-center mb-4">
                  {priceMap[activeSub][groupIndex]}
                </h2>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {group.map((item) => (
                  <div
                    key={item._id}
                    onClick={() => setSelectedImage(item)}
                    className="relative border rounded-lg overflow-hidden shadow hover:scale-105 transition cursor-pointer group bg-gray-50"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={600}
                      height={400}
                      className="w-full h-48 sm:h-56 lg:h-64 xl:h-80 object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                      unoptimized
                      priority
                      draggable={false}
                    />

                    {/* ✅ Hover Price */}
                    {priceMap[activeSub][groupIndex] && (
                      <div className="absolute bottom-3 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="bg-black/70 text-white text-lg font-bold px-4 py-2 rounded-full">
                          {priceMap[activeSub][groupIndex]}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white rounded-full p-2 transition"
            >
              <X size={26} />
            </button>

            <div className="w-full flex justify-center items-center">
              <Image
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                width={1000}
                height={700}
                className="w-full h-auto max-h-[80vh] object-contain rounded-t-2xl pointer-events-none"
                unoptimized
              />
            </div>

            <div className="text-center py-6 bg-gray-50">
              <Link href="/recuirment" className="flex justify-center">
                <GraphicButem />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
