// src/app/actualite/[slug]/page.jsx
import Image from "next/image"

export default async function ActualitePage({ params }) {
// const id = await params.id
   const { id } = params;
  // ✅ Récupération de l'article depuis ton API
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/post/${id}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    return <p className="text-center py-12">Erreur lors du chargement de l’actualité.</p>
  }

  const data = await res.json()
  const post = data

  if (!post) {
    return <p className="text-center py-12">Aucune actualité trouvée.</p>
  }

  return (
    <div className="max-w-6xl mx-auto mt-32 px-4">
      {/* ✅ Image principale centrée et réduite */}
      {post.media && post.media.length > 0 && (
        <div className="flex justify-center mb-12">
          <div className="relative h-96 w-full rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={post.media[0].url}
              alt={post.media[0].title || post.title}
              width={1200}
              height={700}
              className="w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
              priority
            />
          </div>
        </div>
      )}

      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-gray-900 mb-8">
        {post.title}
      </h1>

      {/* ✅ Description stylisée */}
      <div className="flex justify-center mb-16">
        <div className="lg:w-3/4 bg-white/70 p-6 rounded-xl shadow-md border-l-4 border-purple-500">
           <div
              className="text-lg leading-relaxed text-gray-800"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
        </div>
      </div>

      {/* ✅ Galerie d’images */}
      {post.media && post.media.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {post.media.slice(1).map((m, i) => (
            <div key={i} className="rounded-xl overflow-hidden shadow-lg">
              <Image
                src={m.url}
                alt={m.title || post.title}
                width={400}
                height={300}
                className="w-full h-auto object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
