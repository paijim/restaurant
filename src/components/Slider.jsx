'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/autoplay'
import { Autoplay, EffectFade } from 'swiper/modules'

export default function Slider({posts}) {



  if (posts.length === 0) return null // Evite de monter Swiper sans slides

  return (
    <div className="slider_area">
      <Swiper
        modules={[Autoplay, EffectFade]}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        effect="fade"
        slidesPerView={1}
        className="h-[600px]" // hauteur fixe pour Swiper
      >
        {posts.map((post) =>
          post.media.map((media) => (
            <SwiperSlide key={media.media_id}>
              <div
                className="single_slider relative flex items-center justify-center h-full w-full"
              >
                {/* Image plein écran */}
                <Image
                  src={media.url}
                  alt={media.title || post.title}
                  fill
                  priority
                  style={{ objectFit: 'cover' }}
                />

                {/* Overlay sombre */}
                <div
                  className="absolute inset-0 bg-black/40 z-10"
                ></div>
              </div>
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </div>
  )
}
