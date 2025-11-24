import { NextResponse } from "next/server";
import prisma from '../../../lib/prisma'
import bcrypt from "bcryptjs";

// ✅ GET ALL USERS
export async function GET() {
  try {
    const users = await prisma.user.findMany();

    const usersWithRelations = await Promise.all(
      users.map(async (user) => {
        const [booking, comment, media, post] = await Promise.all([
          prisma.booking.findMany({ where: { userId: user.user_id } }).catch(() => []),
          prisma.comment.findMany({ where: { userId: user.user_id } }).catch(() => []),
          prisma.media.findMany({ where: { userId: user.user_id } }).catch(() => []),
          prisma.post.findMany({ where: { userId: user.user_id } }).catch(() => []),
        ]);

        const { password_hash, ...userWithoutPassword } = user;

        return {
          ...userWithoutPassword,
          booking,
          comment,
          media,
          post,
        };
      })
    );

    return NextResponse.json(usersWithRelations);
  } catch (error) {
    console.error("❌ Prisma GET ALL users error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


// ✅ CREATE NEW USER
export async function POST(req) {
  try {
    const body = await req.json();

    // Vérifie si l'email existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email already in use" }, { status: 400 });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(body.password, 10);

    const newUser = await prisma.user.create({
      data: {
        username: body.username,
        email: body.email,
        password_hash: hashedPassword,
        role: body.role || "user",
      },
    });

    // Ne pas renvoyer le mot de passe
    const { password_hash, ...userWithoutPassword } = newUser;

    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
