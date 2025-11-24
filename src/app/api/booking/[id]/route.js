// import { NextResponse } from 'next/server';
// import prisma from '../../../../lib/prisma'

// // GET réservation par id
// export async function GET(request, { params }) {
//   const { id } = params;
//   try {
//     const booking = await prisma.booking.findUnique({
//       where: { booking_id: parseInt(id) },
//     });

//     if (!booking) {
//       return NextResponse.json({ error: "Réservation non trouvée" }, { status: 404 });
//     }

//     return NextResponse.json(booking);
//   } catch (error) {
//     console.error("Erreur GET booking:", error);
//     return NextResponse.json({ error: "Erreur serveur GET" }, { status: 500 });
//   }
// }

// // PUT modifier réservation
// export async function PUT(request, { params }) {
//   const { id } = params;
//   try {
//     const body = await request.json();

//     const updatedBooking = await prisma.booking.update({
//       where: { booking_id: parseInt(id) },
//       data: {
//         user_id: body.user_id || null,
//         guest_name: body.guest_name,
//         guest_email: body.guest_email,
//         guest_phone: body.guest_phone,
//         room_type: body.room_type,
//         check_in_date: new Date(body.check_in_date),
//         check_out_date: new Date(body.check_out_date),
//         status: body.status || "pending",
//         updated_at: new Date(),
//       },
//     });

//     return NextResponse.json(updatedBooking);
//   } catch (error) {
//     console.error("Erreur PUT booking:", error);
//     return NextResponse.json({ error: "Erreur serveur PUT" }, { status: 500 });
//   }
// }

// // DELETE supprimer réservation
// export async function DELETE(req, { params }) {
//   const { id } = params;
//   const bookingId = parseInt(id);

//   console.log("Tentative de suppression booking_id:", bookingId);

//   try {
//     // Supprimer les dépendances (exemple: bookingroom)
//     await prisma.bookingroom.deleteMany({
//       where: { booking_id: bookingId },
//     });

//     // Supprimer la réservation principale
//     const deleted = await prisma.booking.delete({
//       where: { booking_id: bookingId },
//     });

//     console.log("Booking supprimée:", deleted);
//     return NextResponse.json({ message: "Réservation supprimée avec succès" });
//   } catch (error) {
//     console.error("Erreur DELETE booking:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }


import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma'

// GET réservation par id
export async function GET(request, { params }) {
  const { id } = params;
  try {
    const booking = await prisma.booking.findUnique({
      where: { booking_id: parseInt(id) },
      include: { bookingroom: true }, // utile pour voir la chambre liée
    });

    if (!booking) {
      return NextResponse.json({ error: "Réservation non trouvée" }, { status: 404 });
    }

    return NextResponse.json(booking);
  } catch (error) {
    console.error("Erreur GET booking:", error);
    return NextResponse.json({ error: "Erreur serveur GET" }, { status: 500 });
  }
}

// PUT modifier réservation
export async function PUT(request, { params }) {
  const { id } = params;
  try {
    const body = await request.json();

    // ✅ Validation basique
    if (!body.guest_name || !body.guest_email || !body.guest_phone || !body.room_type) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }

    // ✅ Vérif email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.guest_email)) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    // ✅ Vérif téléphone
    const phoneRegex = /^\+?[0-9]{7,15}$/
    if (!phoneRegex.test(body.guest_phone)) {
      return NextResponse.json({ error: "Numéro de téléphone invalide" }, { status: 400 });
    }

    // ✅ Vérif dates cohérentes
    const checkIn = new Date(body.check_in_date);
    const checkOut = new Date(body.check_out_date);
    if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) {
      return NextResponse.json({ error: "Dates invalides" }, { status: 400 });
    }
    if (checkOut <= checkIn) {
      return NextResponse.json({ error: "La date de départ doit être après la date d'arrivée." }, { status: 400 });
    }

    // ✅ Vérifier que la chambre n’est pas déjà occupée sur la nouvelle période
    const overlapping = await prisma.booking.findFirst({
      where: {
        booking_id: { not: parseInt(id) }, // exclure la réservation actuelle
        room_type: body.room_type,
        OR: [
          {
            check_in_date: { lte: checkOut },
            check_out_date: { gte: checkIn },
          },
        ],
      },
    });

    if (overlapping) {
      return NextResponse.json({ error: "La chambre est déjà réservée sur ces dates." }, { status: 400 });
    }

    // ✅ Mise à jour sécurisée
    const updatedBooking = await prisma.booking.update({
      where: { booking_id: parseInt(id) },
      data: {
        user_id: body.user_id ? Number(body.user_id) : null,
        guest_name: body.guest_name,
        guest_email: body.guest_email,
        guest_phone: body.guest_phone,
        room_type: body.room_type,
        check_in_date: checkIn,
        check_out_date: checkOut,
        status: body.status || "pending",
        updated_at: new Date(),
      },
    });

    return NextResponse.json(updatedBooking);
  } catch (error) {
    console.error("Erreur PUT booking:", error);
    return NextResponse.json({ error: "Erreur serveur PUT" }, { status: 500 });
  }
}

// DELETE supprimer réservation
export async function DELETE(req, { params }) {
  const { id } = params;
  const bookingId = parseInt(id);

  try {
    // ⚠️ Ici tu pourrais vérifier que seul un admin peut supprimer
    // Exemple : check user role avec NextAuth avant de supprimer

    // Supprimer les dépendances (bookingroom)
    await prisma.bookingroom.deleteMany({
      where: { booking_id: bookingId },
    });

    // Supprimer la réservation principale
    const deleted = await prisma.booking.delete({
      where: { booking_id: bookingId },
    });

    return NextResponse.json({ message: "Réservation supprimée avec succès", deleted });
  } catch (error) {
    console.error("Erreur DELETE booking:", error);
    return NextResponse.json({ error: "Erreur serveur DELETE" }, { status: 500 });
  }
}
