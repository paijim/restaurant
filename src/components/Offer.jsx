'use client'
import Image from 'next/image'
import Link from 'next/link'

export default function Offer({ rooms }) {
  const firstRowRooms = rooms.slice(0, 3)
  const secondRowRooms = rooms.slice(3, 5)

  const renderRoomCard = (room) => {
    const media = room.media[0]
    const shortDescription =
      room.description.length > 60
        ? room.description.slice(0, 60) + "..."
        : room.description

    return (
      <div
        key={room.room_id}
        className="group bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 mx-4 md:mx-8"
      >
        {/* Image avec effet zoom */}
        <div className="relative overflow-hidden">
          {media ? (
            <Image
              src={media.url}
              alt={media.title || 'Offer image'}
              width={400}
              height={300}
              className="w-full h-60 object-cover transform group-hover:scale-105 transition duration-500"
            />
          ) : (
            <div className="w-full h-60 bg-gray-200" />
          )}

          {/* Badge disponibilité */}
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full ${
              room.available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`}
          >
            {room.available ? 'Disponible' : 'Indisponible'}
          </span>
        </div>

        {/* Infos */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{room.type}</h3>
          <p className="text-gray-600 text-sm mb-4">{shortDescription}</p>

          {/* Prix + bouton alignés */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-purple-600">
              {room.price.toLocaleString()} Ar
            </span>
            <Link
              href={`/home/chambre/${encodeURIComponent(room.type)}`}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-medium shadow hover:opacity-90 transition"
            >
              Voir
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="offers_area py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-red-500">
            L'ÉLÉGANCE ET LE CONFORT DE TOUTES NOS CHAMBRES
          </h2>
          <p className="mt-3 text-gray-600"> CHOISISSEZ LA CHAMBRE QUI VOUS CORRESPOND </p>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {firstRowRooms.map(renderRoomCard)}
        </div>

        {secondRowRooms.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {secondRowRooms.map(renderRoomCard)}
          </div>
        )}
      </div>
    </section>
  )
}
