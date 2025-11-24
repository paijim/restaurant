'use client';

import { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

export default function CategorieForm({ onCategorySaved, onCancel, initialData = null }) {
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        category_id: initialData.category_id || '',
      });
    }
  }, [initialData]);

  const [loading, setLoading] = useState(false);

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
        ? `/api/categorie/${formData.category_id}`
        : '/api/categorie';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
        }),
      });

      if (!res.ok) throw new Error('Erreur lors de la sauvegarde');

      onCategorySaved();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-100 rounded shadow">
      <div className="mb-4">
        <label className="block text-sm font-medium">Nom de la catégorie</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          <FaSave />
          {loading ? 'Enregistrement...' : initialData ? '' : ''}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
        >
          <FaTimes />
        </button>
      </div>
    </form>
  );
}
