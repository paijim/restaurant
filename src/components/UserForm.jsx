'use client';

import { useState, useEffect } from 'react';
import { FaSave, FaTimes, FaSearch } from 'react-icons/fa';

export default function UserForm({ onUserSaved, onCancel, initialData = null }) {
  const [formData, setFormData] = useState({
    user_id: '',
    username: '',
    email: '',
    role: '',
    password: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        user_id: initialData.user_id || '',
        username: initialData.username || '',
        email: initialData.email || '',
        role: initialData.role || '',
        password: '',
      });
    }
  }, [initialData]);

  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const method = initialData ? 'PUT' : 'POST';
      const url = initialData
        ? `/api/user/${formData.user_id}`
        : '/api/user';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          role: formData.role,
          password: formData.password || undefined,
        }),
      });

      if (!res.ok) throw new Error('Erreur lors de la sauvegarde');

      onUserSaved();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-6 p-4 bg-gray-100 rounded shadow">
      <div className="flex items-center mb-4 gap-2">
        <FaSearch className="text-gray-600" />
        <input
          type="text"
          placeholder="Rechercher un utilisateur..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium">Nom d'utilisateur</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium">Rôle</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value="">-- Choisir un rôle --</option>
            <option value="user">Utilisateur</option>
            <option value="admin">Administrateur</option>
          </select>
        </div>

        {!initialData && (
          <div className="mb-4">
            <label className="block text-sm font-medium">Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required={!initialData}
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
          >
            <FaSave />
            {loading ? 'Enregistrement...' : initialData ? 'Mettre à jour' : 'Ajouter'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 flex items-center gap-2"
          >
            <FaTimes /> Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
