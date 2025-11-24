import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";     // ton header perso
import Footer from "@/app/home/Footer"; // ton footer perso

export default async function RoomPerType({ slug }) {
  if (!slug) return <p>Chargement...</p>;

  const res = await fetch(`http://localhost:3000/api/rooms/type/${slug}`, {
    cache: "no-store",
  });
  const room = await res.json();

  if (!room) {
    return (
      <div className="min-h-screen flex flex-col">
        
        <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-purple-50 to-white">
          <p className="text-gray-600 text-lg">Aucune chambre trouvée</p>
        </div>
        
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      

      {/* Contenu principal */}
      <main className="flex-1 py-16 px-6 max-w-6xl mx-auto w-full">
        {/* Hero */}
        {room.media?.[0] && (
          <div className="relative h-96 w-full rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={room.media[0].url}
              alt={`Photo principale de ${room.name}`}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex items-end">
              <h1 className="text-4xl md:text-5xl font-bold text-white p-6 drop-shadow-lg">
                {room.name}
              </h1>
            </div>
          </div>
        )}

        {/* Infos */}
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-10 mt-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h2 className="text-2xl font-semibold text-gray-800">{room.type}</h2>
            <p className="text-2xl font-bold text-purple-700">
              {room.price.toLocaleString()} Ar{" "}
              <span className="text-lg">/ nuit</span>
            </p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-10 text-lg">
            {room.description}
          </p>

          {/* Galerie */}
          {room.media?.length > 1 && (
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Galerie de la chambre
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {room.media.slice(1).map((photo, index) => (
                  <div
                    key={photo.id || index}
                    className="relative h-40 rounded-xl overflow-hidden shadow-md"
                  >
                    <Image
                      src={photo.url}
                      alt={`Photo de ${room.name}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
    
    </div>
  );
}
