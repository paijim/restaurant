// src/app/chambre/[slug]/page.jsx
import TypeRoom from "@/components/TypeRoom";

export default async function RoomPerType({ params }) {
  //const slug = params.slug;
   const { slug } = await params;
  if (!slug) return <p>Chargement...</p>;

  const baseUrl = process.env.BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/rooms/type/${slug}`);
  const rooms = await res.json();
  return <TypeRoom slug={slug} rooms={rooms} />;
}

