'use client'

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icônes burger et close

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-gradient-to-r from-black-700 to-purple-900 shadow-md">
  <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
    {/* Logo texte */}
    <Link
      href="/"
      className="text-2xl font-bold text-black"
    >
      THALIAKO
    </Link>

    {/* Menu Desktop */}
    <nav className="hidden md:flex gap-6">
      <Link
        href="/home"
        className="inline-block px-8 py-3 bg-white text-purple-800 font-semibold text-lg rounded-full shadow-lg hover:bg-gray-100 transition"
      >
        ACCUEIL
      </Link>
    </nav>

    {/* Bouton burger mobile */}
    <button
      className="md:hidden text-white"
      onClick={() => setIsOpen(!isOpen)}
    >
      {isOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  </div>

  {/* Menu Mobile */}
  {isOpen && (
    <nav className="md:hidden bg-purple-800 text-white shadow-md flex flex-col items-center gap-4 py-6">
      <Link href="/home" className="inline-block px-8 py-3 bg-white text-purple-800 font-semibold text-lg rounded-full shadow-lg hover:bg-gray-100 transition" onClick={() => setIsOpen(false)}>
        Accueil
      </Link>
    </nav>
  )}
</header>
  );
}
