'use client'

import { useEffect, useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    availableRooms: 0,
    unavailableRooms: 0,
    totalUsers: 0,
    bookingsToday: 0,
    confirmedBookings: 0,
    pendingBookings: 0, // ✅ ajout
  });
  const [latestBookings, setLatestBookings] = useState([]);
  const [latestUsers, setLatestUsers] = useState([]);
  const [bookingsByMonth, setBookingsByMonth] = useState([]);
  const [summaryByRoomType, setSummaryByRoomType] = useState([]);
  const [roomTypePieData, setRoomTypePieData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userBookings, setUserBookings] = useState([]);
  const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  useEffect(() => {
    fetchStats();

    // ✅ rafraîchissement auto toutes les 15 secondes
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);

      const [roomsRes, usersRes, bookingsRes] = await Promise.all([
        fetch("/api/rooms"),
        fetch("/api/user"),
        fetch("/api/booking"),
      ]);

      const roomsData = await roomsRes.json();
      const usersData = await usersRes.json();
      const bookingsData = await bookingsRes.json();

      if (!roomsRes.ok || !usersRes.ok || !bookingsRes.ok) {
        throw new Error("Erreur lors du chargement des données");
      }

      const totalRooms = roomsData.length;
      const totalUsers = usersData.length;
      const today = new Date().toISOString().slice(0, 10);

      // ✅ Réservations confirmées actives (non expirées)
      const activeBookings = bookingsData.filter(b => 
        b.status === "confirmed" && new Date(b.check_out_date) >= new Date(today)
      );

      // ✅ Réservations en attente
      const pendingBookings = bookingsData.filter(b => b.status === "pending");

      // Chambres disponibles = total - réservées
      const unavailableRooms = activeBookings.length;
      const availableRooms = totalRooms - unavailableRooms;

      // Réservations confirmées
      const confirmedBookings = activeBookings;

      // Réservations du jour
      const bookingsToday = bookingsData.filter(b => b.check_in_date.slice(0,10) === today).length;

      setStats({
        totalRooms,
        availableRooms,
        unavailableRooms,
        totalUsers,
        bookingsToday,
        confirmedBookings: confirmedBookings.length,
        pendingBookings: pendingBookings.length, // ✅ maj stats
      });

      // Dernières réservations
      setLatestBookings(
        bookingsData.sort((a,b) => new Date(b.check_in_date) - new Date(a.check_in_date)).slice(0,5)
      );
      // Derniers utilisateurs
      setLatestUsers(
        usersData.sort((a,b) => new Date(b.registration_date) - new Date(a.registration_date)).slice(0,5)
      );

      // Réservations par mois
      const months = ["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Août","Sep","Oct","Nov","Déc"];
      const bookingsByMonthObj = {};
      bookingsData.forEach(b => {
        const month = new Date(b.check_in_date).getMonth();
        if (!bookingsByMonthObj[month]) bookingsByMonthObj[month] = { confirmed:0, pending:0 };
        if (b.status === 'confirmed') bookingsByMonthObj[month].confirmed += 1;
        else if (b.status === 'pending') bookingsByMonthObj[month].pending += 1;
      });
      setBookingsByMonth(months.map((m, idx) => ({
        mois: m,
        confirmées: bookingsByMonthObj[idx]?.confirmed || 0,
        attente: bookingsByMonthObj[idx]?.pending || 0,
      })));

      // Résumé par type de chambre
      const typeSummary = {};
      roomsData.forEach(r => {
        typeSummary[r.type] = typeSummary[r.type] || { total:0, reserved:0 };
        typeSummary[r.type].total++;
      });

      activeBookings.forEach(b => {
        if (typeSummary[b.room_type]) {
          typeSummary[b.room_type].reserved++;
        }
      });

      // Résumé pour l'utilisateur actuel (mocké)
      const userId = "currentUser"; 
      const userBookingsData = activeBookings.filter(b => b.user_id === userId);
      setUserBookings(userBookingsData);

      const formattedSummary = Object.entries(typeSummary).map(([type, {total, reserved}]) => ({
        type,
        total,
        réservées: reserved,
        disponibles: total - reserved,
        réservées_par_utilisateur: userBookingsData.filter(b => b.room_type === type).length,
      }));
      setSummaryByRoomType(formattedSummary);

      // PieChart
      setRoomTypePieData(formattedSummary.map(d => ({ name:d.type, value:d.total })));

    } catch(err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if(loading) return <p className="text-gray-500">Chargement des statistiques...</p>;
  if(error) return <p className="text-red-500">Erreur : {error}</p>;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">TABLEAU DE BORD</h1>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6">
        {[
          { title: "Total Chambres", value: stats.totalRooms, bg:"bg-blue-500" },
          { title: "Chambres Disponibles", value: stats.availableRooms, bg:"bg-green-500" },
          { title: "Chambres Non Disponibles", value: stats.unavailableRooms, bg:"bg-red-500" },
          { title: "Total Utilisateurs", value: stats.totalUsers, bg:"bg-purple-500" },
          { title: "Réservations Aujourd’hui", value: stats.bookingsToday, bg:"bg-yellow-500" },
          { title: "Réservations Confirmées", value: stats.confirmedBookings, bg:"bg-cyan-500" },
          { title: "Réservations en Attente", value: stats.pendingBookings, bg:"bg-orange-500" }, // ✅ ajout
        ].map((card, idx) => (
          <div key={idx} className={`${card.bg} text-white rounded-xl p-5 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all`}>
            <h2 className="text-lg font-semibold">{card.title}</h2>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Réservations par mois */}
        <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-2xl transition-all">
          <h2 className="text-xl font-semibold mb-2 text-gray-700">Réservations par mois</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookingsByMonth}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="mois"/>
              <YAxis/>
              <Tooltip/>
              <Legend/>
              <Bar dataKey="confirmées" fill="#10b981" name="Confirmées" radius={[5,5,0,0]}/>
              <Bar dataKey="attente" fill="#f59e0b" name="En attente" radius={[5,5,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PieChart */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Répartition globale par type</h2>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roomTypePieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius="80%"
                  label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}
                >
                  {roomTypePieData.map((entry, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={value => [value, 'Chambres']}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tableau résumé */}
      <div className="bg-white rounded-xl p-4 shadow-lg mt-4">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">Détails par type de chambre</h2>
        <div className="grid grid-cols-5 text-center font-semibold border-b pb-2">
          <span>Type</span>
          <span>Total</span>
          <span>Réservées</span>
          <span>Disponibles</span>
          <span>Vos réservations</span>
        </div>
        {summaryByRoomType.map((t, idx) => (
          <div key={idx} className="grid grid-cols-5 text-center py-1 border-b last:border-b-0">
            <span>{t.type}</span>
            <span>{t.total}</span>
            <span>{t.réservées}</span>
            <span>{t.disponibles}</span>
            <span className={t.réservées_par_utilisateur > 0 ? "text-green-600 font-semibold" : ""}>
              {t.réservées_par_utilisateur > 0 ? t.réservées_par_utilisateur : "-"}
            </span>
          </div>
        ))}
      </div>

      {/* Dernières réservations */}
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">Dernières Réservations</h2>
        <ul className="divide-y divide-gray-200">
          {latestBookings.map((b, idx) => (
            <li key={idx} className="py-2">
              <span className="font-medium">{b.guest_name}</span> -{" "}
              {new Date(b.check_in_date).toLocaleDateString()} ➝{" "}
              {new Date(b.check_out_date).toLocaleDateString()}
              <span className={`ml-2 px-2 py-1 text-xs rounded ${b.status === "confirmed" ? "bg-green-200 text-green-800" : "bg-yellow-200 text-yellow-800"}`}>
                {b.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Derniers utilisateurs */}
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">Derniers Utilisateurs</h2>
        <ul className="divide-y divide-gray-200">
          {latestUsers.map((u, idx) => (
            <li key={idx} className="py-2">
              <span className="font-medium">{u.name}</span> - {u.email}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
