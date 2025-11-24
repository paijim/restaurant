"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Actualite({ posts }) {
  const router = useRouter();

  if (!posts || posts.length === 0) return null;

  return (
    <section className="about_area py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Titre section */}
        <h2 className="text-4xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500">
          ACTUALITÉS
        </h2>

        {/* Scroll horizontal centré */}
        <div className="flex overflow-x-auto gap-6 pb-6 px-6 scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-gray-200 justify-center">
          {posts.slice(0, 3).map((post) => (
            <div
              key={post.post_id}
              onClick={() => router.push(`/home/actualite/${post.post_id}`)}
              className="flex-shrink-0 w-80 rounded-xl overflow-hidden shadow-md bg-white hover:shadow-xl transition cursor-pointer group"
            >
              {/* Image avec overlay */}
              {post.media && post.media[0] && (
                <div className="relative">
                  <Image
                    src={post.media[0].url}
                    alt={post.media[0].title || post.title}
                    width={600}
                    height={450}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlay dégradé */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  {/* Titre dans l’image */}
                  <h3 className="absolute bottom-3 left-3 right-3 text-white font-bold text-lg drop-shadow-md">
                    {post.title}
                  </h3>
                </div>
              )}

              {/* Sous-titre en dessous */}
              {post.subtitle && (
                <div className="p-4">
                  <p className="text-gray-600 text-sm text-center">
                    {post.subtitle}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bouton voir toutes les actualités */}
        <div className="text-center mt-6">
          <button
            onClick={() => router.push("/home/actualite")}
            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 cursor-pointer"
          >
            VOIR TOUT
          </button>
        </div>
      </div>
    </section>
  );
}
