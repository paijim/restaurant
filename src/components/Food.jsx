'use client'

import Image from 'next/image'

export default function Food({ posts }) {
  return (
    <section className="relative py-16 min-h-[500px] mx-4 md:mx-8">
      
      {/* Background image avec overlay noir semi-transparent */}
      <div className="absolute inset-0 bg-cover bg-center z-0 bg-[url('/img/food.jpeg')]">
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Contenu au-dessus */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Grid responsive : images à gauche, texte à droite */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Colonne images (7/12 en desktop) */}
    <div className="lg:col-span-7">
  <div className="flex flex-col sm:flex-row gap-6">
    {posts.length > 0 && posts[0].media?.[0] && (
      <div className="relative flex-1 overflow-hidden rounded-2xl shadow-lg group">
        <Image
          src={posts[0].media[0].url}
          alt={posts[0].media[0].title || posts[0].title}
          width={400}
          height={500}
          className="w-full h-auto object-cover aspect-[4/5] transform transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay noir avec animation */}
        <div className="absolute inset-0 bg-black/40 transition-all duration-500 group-hover:bg-black/10"></div>
      </div>
    )}

    {posts.length > 0 && posts[0].media?.[1] && (
      <div className="relative flex-1 overflow-hidden rounded-2xl shadow-lg group">
        <Image
          src={posts[0].media[1].url}
          alt={posts[0].media[1].title || posts[0].title}
          width={400}
          height={500}
          className="w-full h-auto object-cover aspect-[4/5] transform transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay noir avec animation */}
        <div className="absolute inset-0 bg-black/40 transition-all duration-500 group-hover:bg-black/10"></div>
      </div>
    )}
  </div>
</div>



          {/* Colonne texte (5/12 en desktop) */}
          <div className="lg:col-span-5">
            <div className="p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center lg:text-left">
              {posts.length > 0 && (
                <>
                  <div className="mb-6">
                    <h3
                      className="text-2xl font-bold text-gray-900 mb-2"
                      dangerouslySetInnerHTML={{ __html: posts[0].subtitle || '' }}
                    />
                    <span className="mx-auto lg:mx-0 block w-20 h-1 bg-purple-500 rounded-full"></span>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                    {posts[0].content}
                  </p>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
