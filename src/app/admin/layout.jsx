'use client'

import { usePathname } from 'next/navigation';
import { signOut, useSession } from "next-auth/react";
import { FaSignOutAlt } from 'react-icons/fa';
import Image from "next/image";
import "../globals.css";

export default function AdminLayout({ children }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const isActive = (path) =>
    pathname === path
      ? "text-white bg-cyan-600 font-semibold rounded-lg flex items-center p-2"
      : "text-gray-900 hover:bg-gray-100 rounded-lg flex items-center p-2 transition";

  return (
    <>
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 fixed z-30 w-full">
        <div className="px-3 py-3 lg:px-5 lg:pl-3 flex items-center justify-between">
          <div className="flex items-center justify-start">
            <a href="/home" className="text-xl font-bold flex items-center">
              <Image
                src="/img/thaliako.jpg"      
                alt="Thaliako Lazan'androy"
                width={60}              
                height={50}              
              />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img
                    src={session?.user?.image || "/img/rosila.png"}
                    alt="Avatar"
                  />
                </div>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
                <li>
                  <button
                    onClick={() => signOut({ callbackUrl: "/login?callbackUrl=/admin" })}
                    className="flex items-center gap-2 px-4 py-2 w-full text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-md"
                  >
                    <FaSignOutAlt />
                    Deconnexion
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className="fixed z-20 h-full w-64 bg-white border-r border-gray-200 pt-15">
          <ul className="space-y-2 px-3">
            <li>
              <a href="/admin" className={isActive('/admin')}>
                <span className="ml-3"> 📊 TABLEAU</span>
              </a>
            </li>
            <li>
              <a href="/admin/post" className={isActive('/admin/post')}>
                <span className="ml-3">POST</span>
              </a>
            </li>
            <li>
              <a href="/admin/media" className={isActive('/admin/media')}>
                <span className="ml-3">MEDIA</span>
              </a>
            </li>
            <li>
              <a href="/admin/categorie" className={isActive('/admin/categorie')}>
                <span className="ml-3">CATEGORIE</span>
              </a>
            </li>
            <li>
              <a href="/admin/rooms" className={isActive('/admin/rooms')}>
                <span className="ml-3">CHAMBRE</span>
              </a>
            </li>
            <li>
              <a href="/admin/reservation" className={isActive('/admin/reservation')}>
                <span className="ml-3">RESERVATION</span>
              </a>
            </li>
            <li>
              <a href="/admin/user" className={isActive('/admin/user')}>
                <span className="ml-3">USER</span>
              </a>
            </li>
          </ul>
        </aside>

        {/* Main content */}
        <div className="flex-1 ml-64 p-6">
          {children}
        </div>
      </div>
    </>
  );
}
