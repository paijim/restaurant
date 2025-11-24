import prisma from '../../../../lib/prisma'
import { NextResponse } from 'next/server';


export async function GET(req, { params }) {
  const { id } = params;

  try {
    const post = await prisma.post.findUnique({
      where: { post_id: parseInt(id) },
      include: {
        media: true,
        category:true
      }
    });

    if (!post) return NextResponse.json({ error: 'Post non trouvé' }, { status: 404 });

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}


export async function PUT(req, { params }) {
  const { id } = params;
  const data = await req.json();

  try {
    // Mettre à jour le post
    const updatedPost = await prisma.post.update({
      where: { post_id: parseInt(id) },
      data: {
        title: data.title,
        content: data.content,
        status: data.status,
        user_id: parseInt(data.user_id),
      },
    });

    // Si media_ids fournis, mettre à jour media.post_id
    if (data.media_ids && data.media_ids.length > 0) {
      await prisma.media.updateMany({
        where: {
          media_id: { in: data.media_ids },
        },
        data: {
          post_id: updatedPost.post_id,
        },
      });
    }

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error('Erreur PUT :', error);
    return NextResponse.json({ error: 'Erreur lors de la modification' }, { status: 500 });
  }
}


export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    await prisma.post.delete({
      where: { post_id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Post supprimé' });
  } catch (error) {
    console.error('Erreur DELETE :', error);
    return NextResponse.json({ error: 'Erreur lors de la suppression' }, { status: 500 });
  }
}
