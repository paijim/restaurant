// /api/categorie/[id]/route.js

import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma'

// GET : Lire une catégorie par ID

export async function GET(_, { params }) {
  const { id } = params;
  try {
    const category = await prisma.category.findUnique({
      where: { category_id: Number(id) },
    });

    if (!category) {
      return NextResponse.json({ error: 'Catégorie non trouvée' }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur serveur GET ID' }, { status: 500 });
  }
}

// PUT : Modifier une catégorie
export async function PUT(request, { params }) {
  const { id } = params;
  const body = await request.json();
  const { name } = body;

  try {
    const updatedCategory = await prisma.category.update({
      where: { category_id: Number(id) },
      data: { name },
    });

    return NextResponse.json(updatedCategory);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur serveur PUT' }, { status: 500 });
  }
}

// DELETE : Supprimer une catégorie
export async function DELETE(_, { params }) {
  const { id } = params;

  try {
    await prisma.category.delete({
      where: { category_id: Number(id) },
    });

    return NextResponse.json({ message: 'Catégorie supprimée avec succès' });
  } catch (error) {
    return NextResponse.json({ error: 'Erreur serveur DELETE' }, { status: 500 });
  }
}
