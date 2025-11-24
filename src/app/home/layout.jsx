import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Head from "@/app/home/head";
import Footer from "@/app/home/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Accueil - THALIAKO",
  description: "Bienvenue sur THALIAKO",
};

export default function HomeLayout({ children }) {
  return (
    <div className="antialiased bg-gray-50">
      <Head />
      {children}
      <Footer />
    </div>
  )
}
