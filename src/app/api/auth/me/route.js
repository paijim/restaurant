// app/api/auth/me/route.js
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../lib/auth"; // chemin vers ton auth existant

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return new Response(JSON.stringify({ role: "guest" }), { status: 401 });
    }

    return new Response(
      JSON.stringify({
        role: session.user.role || "user",
        email: session.user.email,
        name: session.user.name,
      }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Erreur /auth/me :", err);
    return new Response(JSON.stringify({ role: "user" }), { status: 500 });
  }
}
