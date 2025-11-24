'use client';
import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaArrowLeft, FaSearch } from "react-icons/fa";
import RoomForm from "./RoomForm";

export default function RoomTable() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const roomsPerPage = 5;

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/rooms");
      const data = await res.json();
      if (res.ok) {
        setRooms(data);
      } else {
        throw new Error(data.error || "Erreur lors du chargement");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette chambre ?")) return;
    try {
      const res = await fetch(`/api/rooms/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Erreur lors de la suppression");
      fetchRooms();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (room) => {
    setEditingRoom(null);
    setTimeout(() => {
      setEditingRoom(room);
      setShowForm(true);
    }, 0);
  };

  const handleFormComplete = () => {
    setShowForm(false);
    setEditingRoom(null);
    fetchRooms();
  };

  const filteredRooms = rooms.filter(
    (room) =>
      room.room_number.toString().includes(search) ||
      room.type.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const indexOfLastRoom = currentPage * roomsPerPage;
  const indexOfFirstRoom = indexOfLastRoom - roomsPerPage;
  const currentRooms = filteredRooms.slice(indexOfFirstRoom, indexOfLastRoom);
  const totalPages = Math.ceil(filteredRooms.length / roomsPerPage);

  const goToPage = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-500">Erreur : {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">CHAMBRES</h2>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
        <div className="flex gap-2">
          <button
            className="px-4 py-2 flex items-center gap-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => {
              setShowForm(!showForm);
              setEditingRoom(null);
            }}
          >
            {showForm ? <FaArrowLeft /> : <FaPlus />}
          </button>
        </div>
        <div className="flex items-center gap-2 border rounded px-2 py-1">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par numéro ou type"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1); // reset page search
            }}
            className="outline-none"
          />
        </div>
      </div>

      {showForm && (
        <RoomForm
          room={editingRoom}
          onSuccess={handleFormComplete}
          onCancel={() => {
            setShowForm(false);
            setEditingRoom(null);
          }}
        />
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Numéro</th>
              <th className="py-2 px-4 border-b">Type</th>
              <th className="py-2 px-4 border-b">Media</th>
              <th className="py-2 px-4 border-b">Prix (AR)</th>
              <th className="py-2 px-4 border-b">Disponible</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentRooms.map((room) => (
              <tr key={room.room_id} className="hover:bg-gray-50 text-center">
                <td className="py-2 px-4 border-b">{room.room_id}</td>
                <td className="py-2 px-4 border-b">{room.room_number}</td>
                <td className="py-2 px-4 border-b">{room.type}</td>
                <td className="py-2 px-4 border-b">
                  {room.media?.map((m) => (
                    <img
                      key={m.media_id}
                      src={m.url}
                      alt={m.title || "Image"}
                      className="w-12 h-12 object-cover rounded"
                    />
                  ))}
                </td>
                <td className="py-2 px-4 border-b">
                  {room.price ? room.price.toLocaleString() : 0} AR
                </td>
                <td className="py-2 px-4 border-b">
                  {room.available ? "✅" : "❌"}
                </td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button
                    onClick={() => handleEdit(room)}
                    className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(room.room_id)}
                    className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {currentRooms.length === 0 && (
              <tr>
                <td colSpan={7} className="py-4 text-gray-500">
                  Aucune chambre trouvée.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Précédent
          </button>

          {Array.from({ length: totalPages }, (_, i) => {
            const pageNumber = i + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => goToPage(pageNumber)}
                className={`px-3 py-1 rounded ${
                  currentPage === pageNumber
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
}
