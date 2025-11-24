import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET(req, context ) {
  try {
    
    // const type =  params?.slug; // ✅ attendre le param si Next l’exige
  const params = await context.params;
    const type = params?.slug;
    if (!type) {
      return NextResponse.json({ error: "Type manquant" }, { status: 400 });
    }

    // récupère toutes les chambres correspondant à ce type
    const rooms = await prisma.room.findFirst({
      where: { type },
      include: { media: true },
    });

    if (!rooms || rooms.length === 0) {
      return NextResponse.json({ error: "Aucune chambre trouvée" }, { status: 404 });
    }

    return NextResponse.json(rooms);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erreur GET rooms" }, { status: 500 });
  }
}
