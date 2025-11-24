
import prisma from '../../../lib/prisma'

export async function POST(request) {
  try {
    const body = await request.json()
    const { user_id, guest_name, guest_email, guest_phone, room_type, check_in_date, check_out_date } = body

    // ✅ Validation champs obligatoires
    if (!guest_name || !guest_email || !guest_phone || !room_type || !check_in_date || !check_out_date) {
      return new Response(JSON.stringify({ error: 'Tous les champs obligatoires doivent être remplis.' }), { status: 400 })
    }

    // ✅ Vérif email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(guest_email)) {
      return new Response(JSON.stringify({ error: 'Email invalide.' }), { status: 400 })
    }

    // ✅ Vérif téléphone (simple regex : +261xxxxxxxx ou 033xxxxxxx)
    const phoneRegex = /^\+?[0-9]{7,15}$/
    if (!phoneRegex.test(guest_phone)) {
      return new Response(JSON.stringify({ error: 'Numéro de téléphone invalide.' }), { status: 400 })
    }

    // ✅ Vérif cohérence des dates
    const checkIn = new Date(check_in_date)
    const checkOut = new Date(check_out_date)

    if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) {
      return new Response(JSON.stringify({ error: 'Dates invalides.' }), { status: 400 })
    }

    if (checkOut <= checkIn) {
      return new Response(JSON.stringify({ error: "La date de départ doit être après la date d'arrivée." }), { status: 400 })
    }

    // ✅ Vérifier disponibilité de la chambre
    const availableRoom = await prisma.room.findFirst({
      where: {
        type: room_type,
        available: true,
        NOT: {
          bookingroom: {
            some: {
              booking: {
                OR: [
                  {
                    check_in_date: { lte: checkOut },
                    check_out_date: { gte: checkIn },
                  },
                ],
              },
            },
          },
        },
      },
    })


    if (!availableRoom) {
      return new Response(JSON.stringify({ error: 'Aucune chambre disponible pour ce type et cette période.' }), { status: 400 })
    }

    // ✅ Créer la réservation
    const booking = await prisma.booking.create({
      data: {
        user_id: user_id ? Number(user_id) : null,
        guest_name,
        guest_email,
        guest_phone,
        room_type,
        check_in_date: checkIn,
        check_out_date: checkOut,
        updated_at: new Date(),
        status: "pending", // par défaut
        bookingroom: {
          create: [{ room_id: availableRoom.room_id }],
        },
      },
      include: {
        bookingroom: true,
      },
    })

    return new Response(JSON.stringify({ message: 'Réservation créée avec succès ✅', booking }), { status: 201 })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: 'Erreur serveur interne' }), { status: 500 })
  }
}


// ✅ GET : récupérer toutes les réservations
export async function GET(request) {
  try {
    const bookings = await prisma.booking.findMany({
      include: { bookingroom: true },
      orderBy: [
        { created_at: 'desc' },      // plus récent au plus ancien
        { check_in_date: 'asc' }     // parmi ceux du même jour, tri par date d'arrivée
      ]
    })
    return new Response(JSON.stringify(bookings), { status: 200 })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: 'Erreur serveur' }), { status: 500 })
  }
}
