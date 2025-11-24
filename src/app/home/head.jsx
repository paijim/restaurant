"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState("guest");

  const handleSuccess = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUserRole(data.role))
      .catch(() => setUserRole("user"));
  }, []);

  return (
    <>
      {/* HEADER */}
      <header className="w-full bg-gradient-to-l from-gray-900 to-black shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* LOGO */}
          <Link href="/home" className="text-white text-2xl font-bold">
            THALIAKO
          </Link>
          {/* MENU DESKTOP */}
          <nav className="hidden md:flex flex-1 justify-center gap-8 text-white font-medium">
            <Link href="/home" className="hover:text-purple-400">ACCUEIL</Link>
            <Link href="/home#chambres" scroll={true} className="hover:text-purple-400">CHAMBRES</Link>
            <Link href="/home#apropos" scroll={true} className="hover:text-purple-400">A PROPOS</Link>
            <Link href="/home#cuisines" scroll={true} className="hover:text-purple-400">CUISINE</Link>
            <Link href="/home#actu" scroll={true} className="hover:text-purple-400">ACTUALITE</Link>
          </nav>

          {/* ACTIONS (desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setIsOpen(true)}
              className="px-5 py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 transition"
            >
              RESERVATION
            </button>
            {userRole === "admin" && (
              <Link href="/admin" className="text-white hover:text-purple-400">
                ADMIN
              </Link>
            )}
          </div>

          {/* BURGER (mobile) */}
          <button
            className="md:hidden text-white text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* MENU MOBILE */}
        {menuOpen && (
          <div className="md:hidden bg-black text-white px-6 py-4 space-y-3">
            <Link href="/home" onClick={() => setMenuOpen(false)}>ACCUEIL</Link>
            <Link href="#chambres" scroll={true} onClick={() => setMenuOpen(false)}>CHAMBRES</Link>
            <Link href="#apropos" scroll={true} onClick={() => setMenuOpen(false)}>A PROPOS</Link>
            <Link href="#cuisines" scroll={true} onClick={() => setMenuOpen(false)}>CUISINE</Link>
            <Link href="#actu" scroll={true} onClick={() => setMenuOpen(false)}>ACTUALITE</Link>
            <button
              onClick={() => {
                setIsOpen(true);
                setMenuOpen(false);
              }}
              className="block w-full px-5 py-2 rounded-lg text-center font-semibold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
            >
              RESERVATION
            </button>
            {userRole === "admin" && (
              <Link
                href="/admin"
                className="block text-center text-purple-300"
                onClick={() => setMenuOpen(false)}
              >
                ADMIN
              </Link>
            )}
          </div>
        )}
      </header>

      {/* MODAL RESERVATION */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 bg-opacity-70 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
            <h2 className="text-xl font-semibold mb-4">RESERVATION</h2>
            <BookingForm onSuccess={handleSuccess} />
          </div>
        </div>
      )}
    </>
  );
}
