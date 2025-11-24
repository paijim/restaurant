'use client';
import { useState, useEffect } from "react";
import { FaSave, FaTimes } from 'react-icons/fa';

export default function RoomForm({ room, onSuccess, onCancel }) {
  const [room_number, setRoomNumber] = useState('');
  const [type, setType] = useState('');
  const [media, setMedia] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(''); // valeur brute
  const [available, setAvailable] = useState(true);
  const [mediaList, setMediaList] = useState([]);
  const [selectedMediaIds, setSelectedMediaIds] = useState([]);

  useEffect(() => {
    fetch('/api/media')
      .then(res => res.json())
      .then(data => setMediaList(data));
  }, []);

  const toggleMediaSelection = (media_id) => {
    setSelectedMediaIds(prev => 
      prev.includes(media_id)
        ? prev.filter(id => id !== media_id)
        : [...prev, media_id]
    );
  };

  useEffect(() => {
    if (room) {
      setRoomNumber(room.room_number || '');
      setType(room.type || '');
      setMedia(room.media || '');
      setDescription(room.description || '');
      setPrice(room.price?.toString() || '');
      setAvailable(room.available ?? true);
    }
  }, [room]);

  const handlePriceChange = (e) => {
    // garder uniquement les chiffres
    const rawValue = e.target.value.replace(/\D/g, '');
    setPrice(rawValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = room ? "PUT" : "POST";
    const url = room ? `/api/rooms/${room.room_id}` : "/api/rooms";

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        room_number,
        type,
        mediaIds: selectedMediaIds,
        description,
        price: parseFloat(price),
        available,
      }),
    });

    if (res.ok) {
      alert(room ? "Chambre modifiée avec succès" : "Chambre enregistrée avec succès");
      if (!room) {
        setRoomNumber('');
        setType('');
        setMedia('');
        setDescription('');
        setPrice('');
        setAvailable(true);
      }
      if (typeof onSuccess === "function") onSuccess();
    } else {
      alert("Erreur lors de l'enregistrement");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md flex flex-col gap-4">
      <h2 className="text-center text-2xl font-semibold text-gray-700 mb-2">
        {room ? "Modifier la chambre" : "Ajouter une chambre"}
      </h2>

      <input
        type="text"
        value={room_number}
        onChange={(e) => setRoomNumber(e.target.value)}
        placeholder="Numéro chambre"
        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="text"
        value={type}
        onChange={(e) => setType(e.target.value)}
        placeholder="Type"
        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500  overflow-y-auto h-32"
      />

      {/* Champ prix en Ariary */}
      <input
        type="text"
        value={price ? `Ar ${Number(price).toLocaleString('fr-FR')}` : ''}
        onChange={handlePriceChange}
        placeholder="Prix (MGA)"
        className="border border-gray-300 rounded-lg p-3 pl-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <label className="flex items-center gap-2 text-gray-700">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
        Disponible ?
      </label>

      <div className="mb-4">
        <p>Choisir les médias :</p>
        <div className="grid grid-cols-4 gap-4 max-h-64 overflow-y-auto border p-2">
          {mediaList.map(media => (
            <label key={media.media_id} className="flex flex-col items-center cursor-pointer">
              <img
                src={media.url}
                alt={media.title || 'Image'}
                className="w-20 h-20 object-cover rounded"
              />
              <input
                type="checkbox"
                checked={selectedMediaIds.includes(media.media_id)}
                onChange={() => toggleMediaSelection(media.media_id)}
              />
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          <FaSave />
          {room ? "" : "Enregistrer"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center gap-2 bg-gray-400 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-500 transition"
          >
            <FaTimes />
          </button>
        )}
      </div>
    </form>
  );
}
