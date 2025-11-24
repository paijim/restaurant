import { NextResponse } from "next/server";
import prisma from '../../../../lib/prisma';
import bcrypt from "bcryptjs";

// ✅ GET ONE USER
export async function GET(req, { params }) {
  try {
    const user = await prisma.user.findUnique({
      where: { user_id: Number(params.id) },
      include: {
        booking: true,
        comment: true,
        media: true,
        post: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Exclure le mot de passe
    const { password_hash, ...userWithoutPassword } = user;
    return NextResponse.json(userWithoutPassword);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// ✅ UPDATE USER
export async function PUT(req, { params }) {
  try {
    const body = await req.json();

    let updateData = {
      username: body.username,
      email: body.email,
      role: body.role,
    };

    // Si un nouveau password est fourni, on le hash
    if (body.password) {
      const hashedPassword = await bcrypt.hash(body.password, 10);
      updateData.password_hash = hashedPassword;
    }

    const updatedUser = await prisma.user.update({
      where: { user_id: Number(params.id) },
      data: updateData,
    });

    // Exclure le mot de passe
    const { password_hash, ...userWithoutPassword } = updatedUser;
    return NextResponse.json(userWithoutPassword);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// ✅ DELETE USER
export async function DELETE(req, { params }) {
  try {
    const deletedUser = await prisma.user.delete({
      where: { user_id: Number(params.id) },
    });

    return NextResponse.json({ message: "User deleted successfully", id: deletedUser.user_id });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
