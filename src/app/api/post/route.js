
import prisma from '../../../lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
  const posts = await prisma.post.findMany({
    include: {
        media: true,
        category:true
      },
      orderBy: {
        publication_date: 'desc', // trie par date de création décroissante (du plus récent au plus ancien)
      },
  }
    
  )
  
  return NextResponse.json(posts)
  } catch (error) {
    console.error('Erreur lors du POST /api/post :', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}



export async function POST(request) {
  try {
    const data = await request.json()
    const newPost = await prisma.post.create({
      data: {
        title: data.title,
        content: data.content,
        status: data.status,
        user_id: parseInt(data.user_id),
        category_id: parseInt(data.category_id),
        publication_date: new Date(),
        last_updated: new Date(),
      }
    })

    // 2. Associer les médias sélectionnés au post
    if (data.media_ids && data.media_ids.length > 0) {
      await prisma.media.updateMany({
        where: {
          media_id: { in: data.media_ids }
        },
        data: {
          post_id: newPost.post_id
        }
      })
    }

    // 3. Optionnel : retourner le post créé + médias liés
    const postWithMedia = await prisma.post.findUnique({
      where: { post_id: newPost.post_id },
      include: { media: true, category: true }
    })

    return NextResponse.json(postWithMedia)

  } catch (error) {
    console.error('Erreur lors du POST /api/post :', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}