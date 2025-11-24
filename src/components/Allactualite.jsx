"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function AllActualite() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("/api/post");
        const data = await res.json();
        setPosts(data.filter((p) => p.category.slug === "actualite"));
      } catch (error) {
        console.error("Erreur fetch posts:", error);
      }
    };

    fetchPosts();
  }, []);

  if (!posts || posts.length === 0) return null;

  return (
    <section className="about_area py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Titre section */}
        <h2 className="text-4xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500">
          ACTUALITÉS
        </h2>

        {/* Liste verticale */}
        <div className="space-y-8">
          {posts.map((post) => (
            <div
              key={post.post_id}
              className="flex flex-col md:flex-row bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition cursor-pointer group"
            >
              {/* Image metrre en haut */}
              {post.media && post.media[0] && (
                <div className="md:w-1/3 w-full flex items-center justify-center bg-gray-100">
                  <Image
                    src={post.media[0].url}
                    alt={post.media[0].title || post.title}
                    width={250}
                    height={180}
                    className="object-contain"
                  />
                </div>
              )}

              {/* Contenun en bas*/}
              <div className="p-6 flex flex-col justify-center md:w-1/2">
                <h3 className="text-2xl font-bold text-gray-800 group-hover:text-purple-600 transition">
                  {post.title}
                </h3>
                
                         <div
                            className="text-lg leading-relaxed text-gray-800"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                          />
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
