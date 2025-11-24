
import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma'

// GET : Lire un média spécifique
export async function GET(_, { params }) {
  const { id } = params;

  try {
    const media = await prisma.media.findUnique({
      where: { media_id: Number(id) },
      include: {
        post: true,
        user: true,
        room: true,
      },
    });

    if (!media) {
      return NextResponse.json({ error: 'Media non trouvé' }, { status: 404 });
    }

    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la récupération' }, { status: 500 });
  }
}

// PUT : Mettre à jour un média
export async function PUT(request, { params }) {
  const { id } = params;
  const body = await request.json();
  const { url, title, description, type, post_id, room_id, user_id } = body;

  try {
    const media = await prisma.media.update({
      where: { media_id: Number(id) },
      data: {
        url,
        title,
        description,
        type,
        post_id: post_id ? parseInt(post_id) : null,
        room_id: room_id ? parseInt(room_id) : null,
        user_id: user_id ? parseInt(user_id) : null,
      },
    });

    return NextResponse.json(media);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la mise à jour' }, { status: 500 });
  }
}

// DELETE : Supprimer un média
export async function DELETE(_, { params }) {
  const { id } = params;

  try {
    await prisma.media.delete({
      where: { media_id: Number(id) },
    });

    return NextResponse.json({ message: 'Media supprimé avec succès' });
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors de la suppression' }, { status: 500 });
  }
}
