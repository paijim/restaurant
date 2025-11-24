'use client';
import { useEffect, useState } from 'react';
import Image from "next/image";
import { FaEdit, FaTrash, FaPlus, FaArrowLeft } from 'react-icons/fa';
import MediaForm from './MediaForm';

export default function MediaTable() {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingMedia, setEditingMedia] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/media');
      const data = await res.json();
      if (res.ok) {
        setMediaList(data);
      } else {
        throw new Error(data.error || 'Erreur lors du chargement');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Voulez-vous vraiment supprimer ce média ?')) return;
    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      fetchMedia();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (media) => {
    setEditingMedia(media);
    setShowForm(true);
  };

  const handleFormComplete = () => {
    setShowForm(false);
    setEditingMedia(null);
    fetchMedia();
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMedia = mediaList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(mediaList.length / itemsPerPage);

  const goToPage = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-500">Erreur : {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">MÉDIAS</h2>

      <button
        className="mb-4 px-4 py-2 flex items-center gap-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => {
          setShowForm(!showForm);
          setEditingMedia(null);
        }}
      >
        {showForm ? <FaArrowLeft /> : <FaPlus />}
      </button>

      {showForm && (
        <MediaForm
          initialData={editingMedia}
          onMediaSaved={handleFormComplete}
          onCancel={() => {
            setShowForm(false);
            setEditingMedia(null);
          }}
        />
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow rounded text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b text-center">ID</th>
              <th className="py-2 px-4 border-b text-center">Media</th>
              <th className="py-2 px-4 border-b text-center">Type</th>
              <th className="py-2 px-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentMedia.map((media) => (
              <tr key={media.media_id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b text-center">{media.media_id}</td>
                <td className="py-2 px-4 border-b flex justify-center">
                  <Image
                    src={media.url}
                    alt="Media"
                    width={150}
                    height={100}
                    className="object-contain"
                  />
                </td>
                <td className="py-2 px-4 border-b text-center">{media.type}</td>
                <td className="py-2 px-4 border-b flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(media)}
                    className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(media.media_id)}
                    className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {currentMedia.length === 0 && (
              <tr>
                <td colSpan={4} className="py-4 text-gray-500">
                  Aucun média trouvé.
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

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => goToPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}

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
