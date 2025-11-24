import { NextResponse } from "next/server";
import prisma from '../../../../lib/prisma';

// ✅ GET ONE ROOM
export async function GET(_, { params }) {
  try {
    const room = await prisma.room.findUnique({
      where: { room_id: Number(params.id) },
      include: { media: true, bookingroom: true },
    });

    if (!room) {
      return NextResponse.json({ error: "Room not found" }, { status: 404 });
    }

    return NextResponse.json(room);
  } catch (error) {
    return NextResponse.json({ error: "Erreur GET room" }, { status: 500 });
  }
}

// ✅ UPDATE ROOM
export async function PUT(request, context) {
  try {
    const { id } = await context.params; // 👈 await ici

    const body = await request.json();
    const { room_number, type, description, price, available, mediaIds } = body;

    const updatedRoom = await prisma.room.update({
      where: { room_id: Number(id) },
      data: {
        room_number,
        type,
        description,
        price: parseFloat(price),
        available,
        media: {
          set: mediaIds?.map((media_id) => ({ media_id })) || [],
        },
      },
      include: { media: true },
    });

    return NextResponse.json(updatedRoom);
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json({ error: "Erreur PUT room" }, { status: 500 });
  }
}

// ✅ DELETE ROOM
export async function DELETE(_, { params }) {
  try {
    await prisma.room.delete({
      where: { room_id: Number(params.id) },
    });
    return NextResponse.json({ message: "Room supprimée avec succès" });
  } catch (error) {
    return NextResponse.json({ error: "Erreur DELETE room" }, { status: 500 });
  }
}
