import { NextResponse } from 'next/server'
import prisma from '../../../lib/prisma' // adapte le chemin selon ton projet




export async function GET() {
  try {
  const categories = await prisma.category.findMany()
  
  return NextResponse.json(categories)
  } catch (error) {
    console.error('Erreur lors du POST /api/categorie :', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}

function generateSlug(text) {
  return text
    .toString()
    .normalize('NFD')                   // décompose les accents
    .replace(/[\u0300-\u036f]/g, '')   // supprime les accents
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')       // remplace les caractères non-alphanum par des -
    .replace(/^-+|-+$/g, '');          // supprime les - en début et fin
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { name } = body

    if (!name) {
      return new Response(JSON.stringify({ error: 'Champs obligatoires manquants' }), { status: 400 })
    }

    const slug = generateSlug(name)

    const category = await prisma.category.create({
      data: {
        name,
        slug,  // on enregistre le slug
      },
    })

    return new Response(JSON.stringify({ message: 'Catégorie créée avec succès', category }), { status: 201 })
  } catch (error) {
    console.error(error)
    return new Response(JSON.stringify({ error: 'Erreur serveur' }), { status: 500 })
  }
}