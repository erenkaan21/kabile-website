'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

const restaurants = {
  nanaka: {
    name: 'Nanaka',
    logo: '/nanaka.webp',
    color: 'linear-gradient(135deg, #DC143C 0%, #8B0000 50%, #4B0000 100%)',
    description: 'Modern Asya mutfağı ve sushi bar',
    fullDescription: 'Nanaka, geleneksel Japon mutfağını modern dokunuşlarla harmanlayan özel bir deneyim sunuyor. Taze malzemeler, otantik tarifler ve çağdaş sunum tekniklerini bir araya getiriyoruz.',
  },
  'pizza-manitu': {
    name: 'Pizza Manitu',
    logo: '/pizza manitu.webp',
    color: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    description: 'Belçika usulü patates ve atıştırmalıklar',
    fullDescription: 'Pizza Manitu, geleneksel ve modern pizza lezzetlerini bir araya getiriyor. Özel tariflerimiz ve taze malzemelerimizle unutulmaz bir pizza deneyimi sunuyor.',
  },
  austin: {
    name: 'Austin',
    logo: '/austin.webp',
    color: 'linear-gradient(135deg, #228B22 0%, #006400 50%, #2F4F2F 100%)',
    description: 'Amerikan burger ve steak house',
    fullDescription: 'Austin, Texas usulü BBQ ve premium burger deneyimi sunuyor. Özel harmanlanmış etler, el yapımı soslar ve otantik Amerikan lezzetleri.',
  },
  delikantin: {
    name: 'Delikantin',
    logo: '/delikantin.webp',
    color: 'linear-gradient(135deg, #FFD700 0%, #32CD32 30%, #228B22 100%)',
    description: 'Gurme sandviçler ve kahvaltı',
    fullDescription: 'Delikantin, günün her saati kaliteli ve lezzetli alternatifler sunuyor. Taze malzemeler, el yapımı ekmekler ve yaratıcı tariflerle.',
  },
  sugarmom: {
    name: 'SugarMom',
    logo: '/sugarmom.webp',
    color: 'linear-gradient(135deg, #FF69B4 0%, #FFB6C1 50%, #FFC0CB 100%)',
    description: 'Tatlılar ve pastane ürünleri',
    fullDescription: 'SugarMom, el yapımı tatlılar ve pastane ürünleriyle tatlı kaçamaklar sunuyor. Özel tarifler, kaliteli malzemeler ve sevgiyle hazırlanmış lezzetler.',
  },
};

export default function RestaurantDetailPage({ params }: { params: { slug: string } }) {
  const restaurant = restaurants[params.slug as keyof typeof restaurants];

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Restoran Bulunamadı</h1>
          <Link href="/restaurants">
            <button className="px-6 py-3 bg-white text-black rounded-full">
              Geri Dön
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: restaurant.color }}>
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 p-8">
        <div className="flex justify-between items-center">
          <Link href="/restaurants">
            <button className="group flex items-center px-6 py-3 bg-black/50 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-black/70 transition-all duration-300">
              <svg className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
              </svg>
              Restaurants
            </button>
          </Link>
          <Link href="/">
            <h1 className="text-2xl font-tribal font-bold text-white tracking-wider hover:text-orange-400 transition-colors">
              KABILE
            </h1>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/30" />
        {['nanaka', 'pizza-manitu', 'austin', 'delikantin', 'sugarmom'].includes(params.slug) ? (
          <div className="relative z-10 flex flex-col md:flex-row items-stretch justify-center w-full h-screen px-0 md:px-8 gap-0">
            {/* Sol: Fotoğraf ve mini galeri alanı */}
            <div className="w-full md:w-1/2 h-full flex flex-col p-0 m-0 bg-black/10">
              {/* Üstte sabit görsel */}
              <div className="w-full" style={{ aspectRatio: '16/9', minHeight: 0 }}>
                <img
                  src={
                    params.slug === 'nanaka' ? '/nanakayatay.webp' :
                    params.slug === 'pizza-manitu' ? '/pizzamanituyatay.webp' :
                    params.slug === 'austin' ? '/austincocktail.webp' :
                    params.slug === 'delikantin' ? '/delikantinyatay.webp' :
                    params.slug === 'sugarmom' ? '/sugarmomyatay.webp' :
                    ''
                  }
                  alt={restaurant.name + ' Yatay'}
                  className="w-full h-full object-cover animate-slow-zoom p-0 m-0"
                  style={{objectPosition: 'left top'}}
                />
              </div>
              {/* Sol alt mini galeri veya boş alan */}
              {params.slug === 'nanaka' ? <MiniGallery /> : <div className="w-full h-[45vh]" />}
            </div>
            {/* Sağ: Video arka plan */}
            <div className="hidden md:block w-1/2 h-full relative overflow-hidden">
              <video
                src={
                  params.slug === 'nanaka' ? '/Nanaka Sushi.webm' :
                  params.slug === 'pizza-manitu' ? '/Pizza Manitu.webm' :
                  params.slug === 'austin' ? '/Austin Video.webm' :
                  params.slug === 'delikantin' ? '/Delikantin Video.webm' :
                  params.slug === 'sugarmom' ? '' :
                  ''
                }
                autoPlay muted loop playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ zIndex: 1 }}
              />
              {/* Gerekirse okunabilirlik için overlay */}
              <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-black/10 to-transparent z-10 pointer-events-none" />
            </div>
            {/* İçerik: Logo ve Yazılar (her zaman önde) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 pointer-events-none">
              <motion.div
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden shadow-2xl mb-8 bg-white/10 backdrop-blur"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <img
                  src={restaurant.logo}
                  alt={`${restaurant.name} logo`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.h1
                className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-2xl text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {restaurant.name}
              </motion.h1>
              <motion.p
                className="text-2xl md:text-3xl text-white/90 mb-8 drop-shadow-lg text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {restaurant.description}
              </motion.p>
              <motion.p
                className="text-lg md:text-xl text-white/80 max-w-3xl text-center leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                {restaurant.fullDescription}
              </motion.p>
            </div>
          </div>
        ) : (
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center w-full h-screen px-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Centered Logo - Main Focus */}
          <motion.div
            className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden shadow-2xl mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={restaurant.logo}
              alt={`${restaurant.name} logo`}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.h1
            className="text-6xl md:text-8xl font-extrabold text-white mb-6 drop-shadow-2xl text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {restaurant.name}
          </motion.h1>
          <motion.p
            className="text-2xl md:text-3xl text-white/90 mb-8 drop-shadow-lg text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {restaurant.description}
          </motion.p>
          <motion.p
            className="text-lg md:text-xl text-white/80 max-w-3xl text-center leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            {restaurant.fullDescription}
          </motion.p>
        </motion.div>
        )}
      </section>
    </div>
  );
}

// MiniGallery: Sol alt köşede 3'lü kaydırmalı galeri
function MiniGallery() {
  const images = [
    '/nanaka1.webp',
    '/nanaka2.webp',
    '/nanaka3.webp',
    '/nanaka4.webp',
    '/nanaka5.webp',
    '/nanaka6.webp',
  ];
  const [page, setPage] = React.useState(0); // 0: ilk 3, 1: son 3
  const canGoLeft = page > 0;
  const canGoRight = (page + 1) * 3 < images.length;
  const shown = images.slice(page * 3, page * 3 + 3);
  return (
    <div className="fixed bottom-0 left-0 z-0 flex items-center justify-center w-[50vw] h-[45vh] bg-white/90 shadow-2xl border-t border-r border-white/30 p-0 m-0 select-none">
      {/* Sol ok */}
      <button
        type="button"
        onClick={() => setPage(page - 1)}
        disabled={!canGoLeft}
        className={`absolute left-2 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full transition-colors text-2xl shadow-lg border border-white/30 bg-white/90 ${canGoLeft ? 'hover:bg-orange-400 text-orange-700' : 'opacity-40 cursor-default'}`}
        aria-label="Önceki fotoğraflar"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      {/* Görseller */}
      <div className="flex flex-row w-full h-full">
        {shown.map((src, i) => (
          <motion.img
            key={src}
            src={src}
            alt={`Nanaka ${i+1+page*3}`}
            className="w-1/3 h-full object-cover m-0 p-0 rounded-none"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
          />
        ))}
      </div>
      {/* Sağ ok */}
      <button
        type="button"
        onClick={() => setPage(page + 1)}
        disabled={!canGoRight}
        className={`absolute right-2 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center rounded-full transition-colors text-2xl shadow-lg border border-white/30 bg-white/90 ${canGoRight ? 'hover:bg-orange-400 text-orange-700' : 'opacity-40 cursor-default'}`}
        aria-label="Sonraki fotoğraflar"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
} 