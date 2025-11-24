'use client';

import { useState, useEffect } from 'react';
import { FaEdit, FaTrash, FaPlus, FaArrowLeft, FaSearch, FaFilePdf, FaFileWord } from 'react-icons/fa';
import BookingForm from './BookingForm';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

export default function BookingTable() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [flash, setFlash] = useState({ message: '', type: '' });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteBookingId, setDeleteBookingId] = useState(null);
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const showFlash = (message, type = 'success', duration = 3000) => {
    setFlash({ message, type });
    setTimeout(() => setFlash({ message: '', type: '' }), duration);
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/booking');
      const data = await res.json();
      if (res.ok) {
        setBookings(data);
      } else {
        throw new Error(data.error || 'Erreur lors du chargement');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDeleteClick = (id) => {
    setDeleteBookingId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      const res = await fetch(`/api/booking/${deleteBookingId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur lors de la suppression');
      fetchBookings();
      showFlash('Réservation supprimée avec succès', 'success');
    } catch (err) {
      showFlash(err.message || 'Erreur lors de la suppression', 'error');
    } finally {
      setShowDeleteModal(false);
      setDeleteBookingId(null);
    }
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setShowForm(true);
  };

  const handleFormComplete = () => {
    setShowForm(false);
    setEditingBooking(null);
    fetchBookings();
    showFlash(editingBooking ? 'Réservation modifiée avec succès' : 'Réservation ajoutée avec succès', 'success');
  };

  // Export PDF pour 1 réservation
  const exportOneToPDF = (booking) => {
    const doc = new jsPDF();
    doc.text(`Réservation #${booking.booking_id}`, 14, 20);
    autoTable(doc, {
      startY: 30,
      body: [
        ["Nom", booking.guest_name],
        ["Email", booking.guest_email],
        ["Téléphone", booking.guest_phone],
        ["Chambre", booking.room_type],
        ["Arrivée", new Date(booking.check_in_date).toLocaleDateString()],
        ["Départ", new Date(booking.check_out_date).toLocaleDateString()],
        ["Status", booking.status],
      ],
    });
    doc.save(`reservation_${booking.booking_id}.pdf`);
  };

  // Export Word pour 1 réservation
  const exportOneToWord = async (booking) => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ children: [new TextRun({ text: `Réservation #${booking.booking_id}`, bold: true, size: 28 })] }),
          new Paragraph(""),
          new Paragraph(`Nom: ${booking.guest_name}`),
          new Paragraph(`Email: ${booking.guest_email}`),
          new Paragraph(`Téléphone: ${booking.guest_phone}`),
          new Paragraph(`Chambre: ${booking.room_type}`),
          new Paragraph(`Arrivée: ${new Date(booking.check_in_date).toLocaleDateString()}`),
          new Paragraph(`Départ: ${new Date(booking.check_out_date).toLocaleDateString()}`),
          new Paragraph(`Status: ${booking.status}`),
        ]
      }]
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `reservation_${booking.booking_id}.docx`);
  };

  // Export PDF pour toutes les réservations
  const exportAllToPDF = (bookings) => {
    const doc = new jsPDF();
    doc.text("Liste des réservations", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["ID", "Nom", "Email", "Téléphone", "Chambre", "Arrivée", "Départ", "Status"]],
      body: bookings.map(b => [
        b.booking_id,
        b.guest_name,
        b.guest_email,
        b.guest_phone,
        b.room_type,
        new Date(b.check_in_date).toLocaleDateString(),
        new Date(b.check_out_date).toLocaleDateString(),
        b.status
      ])
    });
    doc.save("reservations_all.pdf");
  };

  // Export Word pour toutes les réservations
  const exportAllToWord = async (bookings) => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ children: [new TextRun({ text: "Liste des réservations", bold: true, size: 28 })] }),
          new Paragraph(""),
          ...bookings.flatMap(b => [
            new Paragraph({ children: [new TextRun({ text: `Réservation #${b.booking_id}`, bold: true })] }),
            new Paragraph(`Nom: ${b.guest_name}`),
            new Paragraph(`Email: ${b.guest_email}`),
            new Paragraph(`Téléphone: ${b.guest_phone}`),
            new Paragraph(`Chambre: ${b.room_type}`),
            new Paragraph(`Arrivée: ${new Date(b.check_in_date).toLocaleDateString()}`),
            new Paragraph(`Départ: ${new Date(b.check_out_date).toLocaleDateString()}`),
            new Paragraph(`Status: ${b.status}`),
            new Paragraph(" ")
          ])
        ]
      }]
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "reservations_all.docx");
  };

  // Filtrer avec recherche
  const filteredBookings = bookings.filter(b =>
    b.guest_name.toLowerCase().includes(search.toLowerCase()) ||
    b.guest_email.toLowerCase().includes(search.toLowerCase()) ||
    b.guest_phone.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentBookings = filteredBookings.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);

  if (loading) return <p className="text-gray-500">Chargement...</p>;
  if (error) return <p className="text-red-500">Erreur : {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">RÉSERVATIONS</h2>

      {flash.message && (
        <div className={`mb-4 p-2 rounded ${flash.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
          {flash.message}
        </div>
      )}

      {/* Recherche */}
      <div className="flex items-center mb-3 gap-2 w-64">
        <FaSearch className="text-gray-600" />
        <input
          type="text"
          placeholder="nom,email,telephone"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          className="flex-1 p-2 border rounded"
        />
      </div>

      {/* Export global */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => exportAllToPDF(filteredBookings)} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Exporter tout en PDF</button>
        <button onClick={() => exportAllToWord(filteredBookings)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Exporter tout en Word</button>
      </div>

      {/* Ajouter / retour */}
      <button
        className="mb-4 px-4 py-2 flex items-center gap-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => { setShowForm(!showForm); setEditingBooking(null); }}
      >
        {showForm ? <FaArrowLeft /> : <FaPlus />}
      </button>

      {/* Formulaire */}
      {showForm && <BookingForm initialData={editingBooking} onSuccess={handleFormComplete} onCancel={() => { setShowForm(false); setEditingBooking(null); }} />}

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">ID</th>
              <th className="py-2 px-4 border-b">Nom</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Téléphone</th>
              <th className="py-2 px-4 border-b">Chambre</th>
              <th className="py-2 px-4 border-b">Arrivée</th>
              <th className="py-2 px-4 border-b">Départ</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentBookings.map(b => (
              <tr key={b.booking_id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{b.booking_id}</td>
                <td className="py-2 px-4 border-b">{b.guest_name}</td>
                <td className="py-2 px-4 border-b">{b.guest_email}</td>
                <td className="py-2 px-4 border-b">{b.guest_phone}</td>
                <td className="py-2 px-4 border-b">{b.room_type}</td>
                <td className="py-2 px-4 border-b">{new Date(b.check_in_date).toLocaleDateString()}</td>
                <td className="py-2 px-4 border-b">{new Date(b.check_out_date).toLocaleDateString()}</td>
                <td className="py-2 px-4 border-b">{b.status}</td>
                <td className="py-2 px-4 border-b space-x-1">
                  <button onClick={() => handleEdit(b)} className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"><FaEdit /></button>
                  <button onClick={() => handleDeleteClick(b.booking_id)} className="px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700"><FaTrash /></button>
                  <button onClick={() => exportOneToPDF(b)} className="px-2 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"><FaFilePdf /></button>
                  <button onClick={() => exportOneToWord(b)} className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"><FaFileWord /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-4 gap-2 flex-wrap">
          {/* Bouton précédent */}
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Précédent
          </button>

          {/* Boutons numérotés */}
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}

          {/* Bouton suivant */}
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}

      {/* Modal suppression */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg p-6 shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Confirmer la suppression</h3>
            <p className="mb-4">Voulez-vous vraiment supprimer cette réservation ?</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowDeleteModal(false)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Annuler</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
