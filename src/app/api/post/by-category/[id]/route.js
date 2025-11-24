
import prisma from '../../../../../lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(req, context) {
  const { params } = await context;   // ⚡ ici on attend
  const categoryId = parseInt(params.id, 10);

  if (isNaN(categoryId)) {
    return NextResponse.json({ error: 'ID de catégorie invalide' }, { status: 400 })
  }

  try {
    const posts = await prisma.post.findMany({
      where: {
        category_id: categoryId
      },
      include: {
        media: true
      }
    })

    return NextResponse.json(posts)
  } catch (error) {
    console.error('Erreur lors de la récupération des posts :', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
