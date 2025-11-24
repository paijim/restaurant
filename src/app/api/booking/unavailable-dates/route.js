import prisma from '../../../../lib/prisma'

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const room_type = searchParams.get("room_type");

  if (!room_type) return new Response(JSON.stringify({ error: "room_type manquant" }), { status: 400 });

  // Récupérer toutes les chambres de ce type
  const rooms = await prisma.room.findMany({
    where: { type: room_type },
    select: { room_id: true }
  });

  if (rooms.length === 0) {
    return new Response(JSON.stringify({ dates: [] }), { status: 200 });
  }

  // Récupérer toutes les réservations confirmées pour ces chambres
  const bookings = await prisma.bookingroom.findMany({
    where: {
      room_id: { in: rooms.map(r => r.room_id) },
      booking: { status: "confirmed" }
    },
    select: {
      booking: { select: { check_in_date: true, check_out_date: true } }
    }
  });

  // Construire un objet pour compter combien de chambres sont occupées par date
  const dateCount = {};
  bookings.forEach(({ booking }) => {
    let d = new Date(booking.check_in_date);
    const end = new Date(booking.check_out_date);
    while (d <= end) {
      const key = d.toISOString().split("T")[0];
      dateCount[key] = (dateCount[key] || 0) + 1;
      d.setDate(d.getDate() + 1);
    }
  });

  // Ne désactiver que les dates où toutes les chambres sont occupées
  const disabledDates = Object.keys(dateCount).filter(date => dateCount[date] >= rooms.length);

  return new Response(JSON.stringify({ dates: disabledDates }), { status: 200 });
}
