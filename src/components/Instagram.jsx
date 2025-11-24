'use client'

import Image from 'next/image'

export default function Instagram({ posts }) {
  return (
    <div className="py-12 bg-gray-50 mx-4 md:mx-8">
      <h2 className="text-4xl font-extrabold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500">
          GALERIE PHOTO
        </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        
        {posts.flatMap((post) =>
          post.media.map((media) => (
            <div
              key={media.media_id}
              className="relative group overflow-hidden rounded-xl shadow-md"
            >
              {/* Image */}
              <Image
                src={media.url}
                alt={media.title || post.title}
                width={800}
                height={600}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <a
                  href="#"
                  className="text-white text-2xl hover:scale-110 transform transition"
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
