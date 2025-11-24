import fs from 'fs';
import path from 'path';
// /app/api/media/route.js
import { writeFile } from 'fs/promises';
import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma' ;

export const dynamic = 'force-dynamic';

export async function POST(req) {
  try {
    const formData = await req.formData();

    const file = formData.get('file');
    const title = formData.get('title');
    const description = formData.get('description');
    const type = formData.get('type') || 'image';
    const user_id = formData.get('user_id') || null;
    const post_id = formData.get('post_id') || null;
    const room_id = formData.get('room_id') || null;

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'Fichier invalide' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${Date.now()}_${file.name}`;
    const filePath = path.join(process.cwd(), 'public', 'img', fileName);
    await writeFile(filePath, buffer);

    const imageUrl = `/img/${fileName}`;

    const media = await prisma.media.create({
      data: {
        url: imageUrl,
        title,
        description,
        type,
        user_id: user_id ? parseInt(user_id) : null,
        post_id: post_id ? parseInt(post_id) : null,
        room_id: room_id ? parseInt(room_id) : null,
      },
    });

    return NextResponse.json(media);
  } catch (error) {
    console.error('Erreur d\'upload :', error);
    return NextResponse.json({ error: 'Erreur interne' }, { status: 500 });
  }
}


export async function GET() {
  try {
    const medias = await prisma.media.findMany({
      orderBy: { uploaded_at: 'desc' },
      
    });
    return NextResponse.json(medias);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lors du chargement' }, { status: 500 });
  }
}
