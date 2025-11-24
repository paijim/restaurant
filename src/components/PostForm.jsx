'use client';

import { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

// 📝 Tiptap imports
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';


export default function PostForm({ onPostCreated, onCancel, initialData = null }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    status: 'Draft',
    user_id: '',
    post_id: '',
  });

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [mediaList, setMediaList] = useState([]);
  const [selectedMediaIds, setSelectedMediaIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const editor = useEditor({
  extensions: [
    StarterKit,
    Underline,
    Link.configure({ openOnClick: false }),
    TextAlign.configure({
      types: ["heading", "paragraph"], // ✅ sur quels nodes activer
    }),
  ],
  content: formData.content,
  onUpdate: ({ editor }) => {
    setFormData(prev => ({ ...prev, content: editor.getHTML() }));
  },
  immediatelyRender: false,
});

  // Charger catégories et médias
  useEffect(() => {
    fetch('/api/categorie')
      .then(res => res.json())
      .then(data => setCategories(data));

    fetch('/api/media')
      .then(res => res.json())
      .then(data => setMediaList(data));
  }, []);

  // Initialiser données pour édition
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        status: initialData.status || 'Draft',
        user_id: initialData.user_id || '',
        post_id: initialData.post_id || '',
      });
      if (initialData.category_id) setSelectedCategory(initialData.category_id);
      if (Array.isArray(initialData.media)) {
        setSelectedMediaIds(initialData.media.map(m => m.media_id));
      }
      if (editor && initialData.content) {
        editor.commands.setContent(initialData.content);
      }
    }
  }, [initialData, editor]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleMediaSelection = (media_id) => {
    setSelectedMediaIds(prev =>
      prev.includes(media_id)
        ? prev.filter(id => id !== media_id)
        : [...prev, media_id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const method = initialData ? 'PUT' : 'POST';
      const url = initialData ? `/api/post/${formData.post_id}` : '/api/post';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          content: formData.content,
          status: formData.status,
          user_id: parseInt(formData.user_id),
          category_id: selectedCategory,
          media_ids: selectedMediaIds,
        }),
      });

      if (!res.ok) throw new Error('Erreur lors de la sauvegarde');

      onPostCreated();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-100 rounded shadow">
      {/* Titre */}
      <div className="mb-2">
        <label className="block text-sm font-medium">Titre</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>

      {/* User ID */}
      <div className="mb-2">
        <label className="block text-sm font-medium">User ID</label>
        <input
          type="number"
          name="user_id"
          value={formData.user_id}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Statut */}
      <div className="mb-2">
        <label className="block text-sm font-medium">Statut</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="Draft">Brouillon</option>
          <option value="Published">Publié</option>
        </select>
      </div>

      {/* Catégorie */}
      <div className="mb-4">
        <label className="block text-sm font-medium">Catégorie</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(parseInt(e.target.value))}
          className="border p-2 w-full"
          required
        >
          <option value="">-- Choisir une catégorie --</option>
          {categories.map(cat => (
            <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Contenu avec Tiptap */}
      <div className="mb-4">
        <label className="block text-sm font-medium">Contenu</label>
        <div className="border rounded p-2 bg-white">
          {/* Toolbar simple */}
          {editor && (
            <div className="flex gap-2 mb-2">
              <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className="px-2 border rounded">B</button>
              <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className="px-2 border rounded">I</button>
              <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className="px-2 border rounded">U</button>
              <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} className="px-2 border rounded">↤</button>
              <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} className="px-2 border rounded">⇆</button>
              <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} className="px-2 border rounded">↦</button>
            </div>
          )}
          <EditorContent editor={editor} className="min-h-[200px] prose max-w-none" />
        </div>
      </div>

      {/* Médias */}
      <div className="mb-4">
        <p className="mb-2 font-medium">Choisir les médias :</p>
        <div className="grid grid-cols-4 gap-4 max-h-64 overflow-y-auto border p-2">
          {mediaList.map(media => (
            <label key={media.media_id} className="flex flex-col items-center cursor-pointer">
              <img
                src={media.url}
                alt={media.title || 'Image'}
                className="w-20 h-20 object-cover rounded border-2"
                style={{ borderColor: selectedMediaIds.includes(media.media_id) ? '#7c3aed' : 'transparent' }}
              />
              <input
                type="checkbox"
                checked={selectedMediaIds.includes(media.media_id)}
                onChange={() => toggleMediaSelection(media.media_id)}
                className="mt-1"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Boutons */}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
        >
          <FaSave /> {loading ? 'Enregistrement...' : (initialData ? 'Mettre à jour' : 'Enregistrer')}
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
  );
}
