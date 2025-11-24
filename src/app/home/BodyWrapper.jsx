"use client"; // nécessaire pour l'usage du state ou effects, sinon tu peux l'enlever si juste statique

import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export function BodyWrapper({ children }) {
  return (
    <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
      {children}
    </body>
  );
}
