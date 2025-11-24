'use client'

import Image from 'next/image'

export default function About({ posts }) {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Responsive : colonne sur mobile, row sur desktop */}
        <div className="flex flex-col lg:flex-row items-start gap-10">
          
          {/* Colonne texte */}
          <div className="lg:w-5/12 w-full">
            <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              {posts.length > 0 && (
                <>
                  <div className="mb-4">
                    <h3
                      className="text-2xl font-bold text-gray-900 mb-2"
                      dangerouslySetInnerHTML={{ __html: posts[0].subtitle || '' }}
                    />
                    <span className="block w-20 h-1 bg-purple-500 rounded-full"></span>
                  </div>
                  <div
                            className="text-lg leading-relaxed text-gray-800"
                            dangerouslySetInnerHTML={{ __html: posts[0].content }}
                          />
                </>
              )}
            </div>
          </div>

          {/* Colonne images */}
          <div className="lg:w-7/12 w-full">
            <div className="flex flex-col sm:flex-row gap-6">
              {posts.length > 0 && posts[0].media?.[0] && (
                <div className="flex-1 overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={posts[0].media[0].url}
                    alt={posts[0].media[0].title || posts[0].title}
                    width={350}
                    height={450}
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover transform transition-transform duration-500 hover:scale-105"
                  />
                </div>
              )}
              {posts.length > 0 && posts[0].media?.[1] && (
                <div className="flex-1 overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={posts[0].media[1].url}
                    alt={posts[0].media[1].title || posts[0].title}
                    width={350}
                    height={450}
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover transform transition-transform duration-500 hover:scale-105"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
