"use client";

import Image from "next/image";
import DatepickerInit from '@/components/DatepickerInit';
import Slider from '@/components/Slider';
import Food from '@/components/Food';
import About from '@/components/About';
import Offer from '@/components/Offer';
import Rooms from '@/components/Rooms';
import Instagram from '@/components/Instagram';
import Preloader from '@/components/Preloader';
import Actualite from '@/components/Actualite';
import { useEffect, useState } from 'react';

export default function HomePage() {

  const [posts, setPosts] = useState([]);
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/post');
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error('Erreur fetch posts:', error);
      }
    };

    const fetchRooms = async () => {
      try {
        const res = await fetch('/api/rooms');
        const data = await res.json();

        // Garde uniquement une chambre par type
        const seenTypes = new Set();
        const uniqueRooms = data.filter(room => {
          if (seenTypes.has(room.type)) return false;
          seenTypes.add(room.type);
          return true;
        });

        setRooms(uniqueRooms);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPosts();
    fetchRooms();
  }, []);

  // 🔹 Smooth scroll vers l'ancre si hash dans l'URL
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [rooms, posts]);

  // 🔹 Filtrage des posts par catégorie
  const foodPosts = posts.filter((p) => p.category.slug === 'menus');
  const sliderPosts = posts.filter((p) => p.category.slug === 'slider');
  const aboutPosts = posts.filter((p) => p.category.slug === 'apropos');
  const instaPosts = posts.filter((p) => p.category.slug === 'instagram');
  const actuPosts = posts.filter((p) => p.category.slug==='actualite');
  return (
    <>
      <Preloader>
        <DatepickerInit />

        {/* Slider */}
        <section id="accueil">
          <Slider posts={sliderPosts} />
        </section>

        {/* Actualités */}
        <section id="actu">
          <Actualite posts={actuPosts} />
        </section>

        {/* À propos */}
        <section id="apropos">
          <About posts={aboutPosts} />
        </section>

        {/* Offres / chambres */}
        <section id="chambres">
          <Offer rooms={rooms} />
        </section>

        {/* Cuisine */}
        <section id="cuisines">
          <Food posts={foodPosts} />
        </section>

        {/* Instagram */}
        <div className="mt-12"></div>
        <Instagram posts={instaPosts} />

        <div className="mt-10"></div>
        {/* Footer */}
      </Preloader>
    </>
  );
}
