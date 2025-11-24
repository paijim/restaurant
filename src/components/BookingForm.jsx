'use client';

import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function BookingForm({ initialData = null, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    user_id: "",
    guest_name: "",
    guest_email: "",
    guest_phone: "",
    room_type: "",
    check_in_date: "",
    check_out_date: "",
    status: "pending",
  });

  const [errors, setErrors] = useState({});
  const [roomTypes, setRoomTypes] = useState([]);
  const [disabledDates, setDisabledDates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [flashMessage, setFlashMessage] = useState({ message: "", type: "" });

  const statusOptions = ["pending", "confirmed", "annuler"];

  // Charger les types de chambre
  useEffect(() => {
    fetch('/api/rooms')
      .then(res => res.json())
      .then(data => {
        const types = [...new Set(data.map(r => r.type))];
        setRoomTypes(types);
      });
  }, []);

  // Pré-remplir formulaire si édition
  useEffect(() => {
    if (initialData) {
      setForm({
        user_id: initialData.user_id || "",
        guest_name: initialData.guest_name || "",
        guest_email: initialData.guest_email || "",
        guest_phone: initialData.guest_phone || "",
        room_type: initialData.room_type || "",
        check_in_date: initialData.check_in_date || "",
        check_out_date: initialData.check_out_date || "",
        status: initialData.status || "pending",
        booking_id: initialData.booking_id,
      });
    }
  }, [initialData]);

  // Récupérer les dates indisponibles quand room_type change
  useEffect(() => {
    if (form.room_type) {
      fetch(`/api/booking/unavailable-dates/?room_type=${form.room_type}`)
        .then(res => res.json())
        .then(data => {
          setDisabledDates((data.dates || []).map(d => new Date(d)));
        });
    } else {
      setDisabledDates([]);
    }
  }, [form.room_type]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.guest_name.trim()) newErrors.guest_name = "Nom requis / Name required";
    if (!form.guest_email.trim()) newErrors.guest_email = "Email requis / Email required";
    else if (!/\S+@\S+\.\S+/.test(form.guest_email)) newErrors.guest_email = "Email invalide / Invalid email";
    if (!form.guest_phone.trim()) newErrors.guest_phone = "Téléphone requis / Phone required";
    else if (!/^\d{8,15}$/.test(form.guest_phone)) newErrors.guest_phone = "Numéro invalide / Invalid phone";
    if (!form.room_type) newErrors.room_type = "Type de chambre requis / Room type required";
    if (!form.check_in_date) newErrors.check_in_date = "Date d'arrivée requise / Check-in date required";
    if (!form.check_out_date) newErrors.check_out_date = "Date de départ requise / Check-out date required";
    if (form.check_in_date && form.check_out_date && new Date(form.check_in_date) > new Date(form.check_out_date)) {
      newErrors.check_out_date = "La date de départ doit être après l'arrivée / Check-out must be after check-in";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setFlashMessage({ message: "Veuillez corriger les erreurs avant de continuer.", type: "error" });
      return;
    }

    setLoading(true);
    try {
      const method = form.booking_id ? "PUT" : "POST";
      const url = form.booking_id ? `/api/booking/${form.booking_id}` : "/api/booking";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur lors de l'enregistrement / Save error");

      if(form.status==="pending"){
// ✅ 1) Email au guest (confirmation)
    await fetch("/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: form.guest_email,
        cc: '',
        name: form.guest_name,
        subject: "✅ reservation reçue",
        message: `
          Bonjour <b>${form.guest_name}</b>,<br><br>
          Votre réservation pour une <b>${form.room_type}</b> du 
          <b>${new Date(form.check_in_date).toLocaleDateString()}</b> au 
          <b>${new Date(form.check_out_date).toLocaleDateString()}</b> a bien été enregistrée et en attente de confirmation ✅.<br><br>
          Nous avons hâte de vous accueillir chez <b>Thaliako Lazan'androy</b> 🌴
        `,
      }),
    });

    // ✅ 2) Email à l’admin (notification)
    await fetch("/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: process.env.NEXT_PUBLIC_ADMIN_EMAIL, // ⚠️ définis ça dans .env.local
        name: "Admin",
        subject: "📩 Nouvelle réservation reçue",
        message: `
          Une nouvelle réservation vient d’être effectuée :<br><br>
          👤 Client : <b>${form.guest_name}</b><br>
          📧 Email : ${form.guest_email}<br>
          📞 Téléphone : ${form.guest_phone}<br>
          🏨 Chambre : ${form.room_type}<br>
          📅 Séjour : du <b>${new Date(form.check_in_date).toLocaleDateString()}</b> au 
          <b>${new Date(form.check_out_date).toLocaleDateString()}</b><br><br>
          Pensez à confirmer la réservation dans votre tableau de bord ✅
        `,
      }),
    });

  }else if(form.status==="confirmed"){

         await fetch("/api/sendEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to: form.guest_email,
        cc: '',
        name: form.guest_name,
        subject: "✅ Confirmation de votre réservation",
        message: `
          Bonjour <b>${form.guest_name}</b>,<br><br>
          Votre réservation pour une <b>${form.room_type}</b> du 
          <b>${new Date(form.check_in_date).toLocaleDateString()}</b> au 
          <b>${new Date(form.check_out_date).toLocaleDateString()}</b> a bien été confirmée ✅.<br><br>
          Nous avons hâte de vous accueillir chez <b>Thaliako Lazan'androy</b> 🌴
        `,
      }),
    });
    }
      setFlashMessage({ 
        message: form.booking_id 
          ? "Réservation modifiée avec succès / Booking updated successfully" 
          : "Réservation ajoutée avec succès / Booking added successfully",
        type: "success"
      });

      setTimeout(() => {
        setFlashMessage({ message: "", type: "" });
        if (onSuccess) onSuccess();
      }, 3000);

    } catch (err) {
      setFlashMessage({ message: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* Overlay loading */}
      {loading && (
        <div className="fixed inset-0 bg-transparent bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-blue-700 font-medium">Enregistrement en cours...</p>
          </div>
        </div>
      )}

    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-100 rounded shadow flex flex-col gap-4">

      {/* Flash message */}
      {flashMessage.message && (
        <div className={`p-2 rounded text-center mb-2 ${flashMessage.type === "success" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}>
          {flashMessage.message}
        </div>
      )}

      {/* <input
        type="number"
        name="user_id"
        placeholder="User ID (optionnel)"
        value={form.user_id}
        onChange={handleChange}
        className="border rounded p-2"
      /> */}

      <div className="flex flex-col">
        <input
          type="text"
          name="guest_name"
          placeholder="Nom et prenoms"
          value={form.guest_name}
          onChange={handleChange}
          className={`border rounded p-2 text-gray-900 ${errors.guest_name ? "border-red-500" : ""}`}
        />
        {errors.guest_name && <p className="text-red-600 text-sm">{errors.guest_name}</p>}
      </div>

      <div className="flex flex-col">
        <input
          type="email"
          name="guest_email"
          placeholder="Email"
          value={form.guest_email}
          onChange={handleChange}
          className={`border rounded p-2 text-gray-900 ${errors.guest_email ? "border-red-500" : ""}`}
        />
        {errors.guest_email && <p className="text-red-600 text-sm">{errors.guest_email}</p>}
      </div>

      <div className="flex flex-col">
        <input
          type="tel"
          name="guest_phone"
          placeholder="Téléphone"
          value={form.guest_phone}
          onChange={handleChange}
          className={`border rounded p-2 text-gray-900 ${errors.guest_phone ? "border-red-500" : ""}`}
        />
        {errors.guest_phone && (<p className="text-red-600 text-sm">{errors.guest_phone}</p>)}
      </div>

      <div className="flex flex-col">
        <select
          name="room_type"
          value={form.room_type}
          onChange={handleChange}
          className="border rounded p-2 text-gray-900"
        >
          <option value="">-- Sélectionnez type --</option>
          {roomTypes.map(type => <option key={type} value={type}>{type}</option>)}
        </select>
        {errors.room_type && <p className="text-red-600 text-sm">{errors.room_type}</p>}
      </div>

      <DatePicker
        selected={form.check_in_date ? new Date(form.check_in_date) : null}
        onChange={(d) => setForm({ ...form, check_in_date: d.toISOString() })}
        excludeDates={disabledDates}
        minDate={new Date()}
        placeholderText="Date d'arrivée"
        className={`border rounded p-2 text-gray-900 ${errors.check_in_date ? "border-red-500" : ""}`}
      />
      {errors.check_in_date && <p className="text-red-600 text-sm">{errors.check_in_date}</p>}

      <DatePicker
        selected={form.check_out_date ? new Date(form.check_out_date) : null}
        onChange={(d) => setForm({ ...form, check_out_date: d.toISOString() })}
        excludeDates={disabledDates}
        minDate={form.check_in_date ? new Date(form.check_in_date) : new Date()}
        placeholderText="Date de départ"
        className={`border rounded p-2 text-gray-900 ${errors.check_out_date ? "border-red-500" : ""}`}
      />
      {errors.check_out_date && <p className="text-red-600 text-sm">{errors.check_out_date}</p>}

      {initialData && (
        <div className="flex flex-col">
          <label>Status</label>
          <select
            name="status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border rounded p-2"
          >
            <option value="">-- Sélectionnez status --</option>
            {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {loading ? "Enregistrement..." : form.booking_id ? "Modifier" : "RESERVER"}
        </button>
        {/* <button type="button" onClick={onCancel} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
          Annuler
        </button> */}
      </div>
    </form>
    </div>
  );
}
