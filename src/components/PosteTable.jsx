'use client';

import { useState, useEffect } from 'react';
import { FaEdit, FaTrash, FaPlus, FaArrowLeft } from 'react-icons/fa';
import PostForm from './PostForm';

export default function PostTable() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/post');
      const data = await res.json();
      if (res.ok) setPosts(data);
      else throw new Error(data.error || 'Erreur lors du chargement');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Voulez-vous vraiment supprimer ce post ?')) return;
    try {
      const res = await fetch(`/api/post/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Erreur lors de la suppression');
      fetchPosts();
    } catch (err) { alert(err.message); }
  };

  const handleEdit = (post) => { setEditingPost(post); setShowForm(true); };
  const handleFormComplete = () => { setShowForm(false); setEditingPost(null); fetchPosts(); };

  // Filtrer
  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredPosts.length / itemsPerPage);

  const goToPage = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-500">Erreur : {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">POSTS</h2>

      <div className="flex items-center justify-between mb-4 gap-2">
        <input
          type="text"
          placeholder="Rechercher un post..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          className="border border-gray-300 rounded px-3 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          className="px-4 py-2 flex items-center gap-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => { setShowForm(!showForm); setEditingPost(null); }}
        >
          {showForm ? <FaArrowLeft /> : <FaPlus />}
        </button>
      </div>

      {showForm && (
        <PostForm
          initialData={editingPost}
          onPostCreated={handleFormComplete}
          onCancel={() => { setShowForm(false); setEditingPost(null); }}
        />
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow rounded text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Titre</th>
              <th className="py-2 px-4 border-b">Contenu</th>
              <th className="py-2 px-4 border-b">Statut</th>
              <th className="py-2 px-4 border-b">User ID</th>
              <th className="py-2 px-4 border-b">Publication</th>
              <th className="py-2 px-4 border-b">Mise à jour</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentPosts.length > 0 ? currentPosts.map(post => (
              <tr key={post.post_id} className="hover:bg-gray-50 text-center">
                <td className="py-2 px-4 border-b">{post.post_id}</td>
                <td className="py-2 px-4 border-b">{post.title}</td>
                <td className="py-2 px-4 border-b"> <div
              className="text-lg leading-relaxed text-gray-800"
              dangerouslySetInnerHTML={{ __html: post.content }}
            /></td>
                <td className="py-2 px-4 border-b">{post.status}</td>
                <td className="py-2 px-4 border-b">{post.user_id}</td>
                <td className="py-2 px-4 border-b">{new Date(post.publication_date).toLocaleDateString()}</td>
                <td className="py-2 px-4 border-b">{new Date(post.last_updated).toLocaleDateString()}</td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button onClick={() => handleEdit(post)} className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"><FaEdit /></button>
                  <button onClick={() => handleDelete(post.post_id)} className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"><FaTrash /></button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="8" className="py-4 text-gray-500">Aucun post trouvé.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50">Précédent</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i + 1} onClick={() => goToPage(i + 1)}
              className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>{i + 1}</button>
          ))}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50">Suivant</button>
        </div>
      )}
    </div>
  );
}
