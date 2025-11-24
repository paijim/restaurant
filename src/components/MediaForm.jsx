'use client';

import { useState } from 'react';

export default function MediaForm({ onMediaSaved }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('image');
  const [userId, setUserId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert('Veuillez sélectionner un fichier');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('type', type);
    formData.append('user_id', userId);

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de l\'envoi');
      }

      alert('Média ajouté avec succès');
      if (onMediaSaved) onMediaSaved(); // Callback pour recharger la liste si nécessaire
      setFile(null);
      setTitle('');
      setDescription('');
      setType('image');
      setUserId('');
    } catch (error) {
      console.error('Erreur :', error.message);
      alert('Erreur : ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-md shadow-md">
      <div>
        <label className="block mb-1">Fichier</label>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} required />
      </div>

      <div>
        <label className="block mb-1">Titre</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        ></textarea>
      </div>

      <div>
        <label className="block mb-1">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="image">Image</option>
          <option value="video">Vidéo</option>
          <option value="audio">Audio</option>
        </select>
      </div>

      <div>
        <label className="block mb-1">User ID</label>
        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <button
        type="submit"
        className="bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-700"
      >
        Ajouter Média
      </button>
    </form>
  );
}
