import { NextResponse } from "next/server";
import prisma from '../../../lib/prisma'

// ✅ GET ALL ROOMS
export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      include: {
        media: true,
        bookingroom: true,
      },
    });
    return NextResponse.json(rooms);
  } catch (error) {
    return NextResponse.json({ error: "Erreur GET rooms" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { room_number, type, description, price, available, mediaIds } = body;

    // Vérifier si le numéro existe déjà
    const existingRoom = await prisma.room.findUnique({
      where: { room_number },
    });
    if (existingRoom) {
      return NextResponse.json(
        { error: "Ce numéro de chambre existe déjà." },
        { status: 400 }
      );
    }

    const newRoom = await prisma.room.create({
      data: {
        room_number,
        type,
        description,
        price: parseFloat(price),
        available,
        media: {
          connect: mediaIds?.map((media_id) => ({ media_id })) || [],
        },
      },
      include: { media: true },
    });

    return NextResponse.json(newRoom, { status: 201 });
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json({ error: "Erreur POST room" }, { status: 500 });
  }
}
