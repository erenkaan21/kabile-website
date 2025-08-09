'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import ChiefIntro from '../components/ChiefIntro';

// Helper to split text into spans with animation delay
function AnimatedText({ text }: { text: string }) {
  return (
    <h1 className="animated-title">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="animated-letter"
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          {char === " " ? '\u00A0' : char}
        </span>
      ))}
    </h1>
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const [videoPlayed, setVideoPlayed] = useState(false);
  
  useEffect(() => {
    // Check if this is the first visit
    const hasVisited = localStorage.getItem('kabile-visited');
    if (!hasVisited) {
      setIsFirstVisit(true);
      setShowIntro(true);
      localStorage.setItem('kabile-visited', 'true');
    }
    
    // Check if video should play (only on page refresh, not on navigation)
    const hasVideoPlayed = sessionStorage.getItem('banner-video-played');
    if (!hasVideoPlayed) {
      setVideoPlayed(true);
      sessionStorage.setItem('banner-video-played', 'true');
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };
  
  return (
    <>
      {/* Chief Intro Animation - Only on first visit */}
      <AnimatePresence>
        {showIntro && isFirstVisit && (
          <ChiefIntro onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      {(!showIntro || !isFirstVisit) && (
        <div className="relative">
          {/* Hero Section with Background */}
          <section className="relative min-h-screen">
            {/* Background Video/Image */}
            {videoPlayed ? (
              <video
                autoPlay
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ pointerEvents: 'none' }}
                aria-hidden="true"
                poster="/anasayfa.png"
                onEnded={e => { e.currentTarget.pause(); }}
              >
                <source src="/Kabile Anasayfa Banner.webm" type="video/webm" />
              </video>
            ) : (
              <div
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  backgroundImage: "url('/anasayfa.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
                aria-hidden="true"
              />
            )}

            

            {/* Navigation Bar */}
            <nav className="relative z-30 flex items-center justify-between px-10 py-7 bg-black/30 backdrop-blur-lg shadow-xl border-b border-white/10">
              <div className="text-3xl font-bold tracking-widest text-orange-400 font-tribal select-none">
                KABİLE
              </div>
              <div className="flex items-center gap-10 justify-center flex-1">
                <a href="#events" className="nav-btn px-5 py-2 text-white font-sans font-semibold text-lg rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition-transform">Etkinlikler</a>
                <Link href="/restaurants" className="nav-btn px-5 py-2 text-white font-sans font-semibold text-lg rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition-transform">Restoranlar</Link>
                <Link href="/contact" className="nav-btn px-5 py-2 text-white font-sans font-semibold text-lg rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition-transform">İletişim</Link>
                <Link href="/join" className="nav-btn px-5 py-2 text-white font-sans font-semibold text-lg rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition-transform">Bize Katılın</Link>
        </div>
            </nav>

            

            {/* Scroll indicator */}
            <motion.div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </section>

                    {/* KABİLE Deneyimi Section - Combined Background */}
          <section className="relative">
            {/* Background Image - Single Instance */}
            <div 
              className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: "url('/arkaplan2.jpg')",
                filter: 'blur(0.25px) contrast(1.01)',
                zIndex: -2
              }}
            />
            
            {/* Gradient Overlay - Single Instance */}
            <div 
              className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40"
              style={{ zIndex: -1 }}
            />
                        {/* Content Container - Right Aligned */}
            <div className="py-20">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-end">
                  <div className="flex flex-col items-end gap-6">
                    {/* Restaurant Cards */}
                    <div className="flex flex-wrap justify-end gap-0" style={{ width: '960px' }}>
                 {[
                   { name: "Nanaka", type: "Asya Mutfağı", slug: "nanaka", logo: "/nanaka.webp" },
                   { name: "FriteTribe", type: "Belçika Lezzetleri", slug: "fritetribe", logo: "/fritetribe.webp" },
                   { name: "Austin", type: "Amerikan Burger", slug: "austin", logo: "/austin.webp" },
                   { name: "Delikantin", type: "Gurme Sandviç", slug: "delikantin", logo: "/delikantin.webp" },
                   { name: "SugarMom", type: "Tatlı & Dessert", slug: "sugarmom", logo: "/sugarmom.webp" }
                 ].map((restaurant, index) => (
                                        <Link href={`/restaurants/${restaurant.slug}`} key={restaurant.name}>
                       <motion.div
                         className="group relative w-48 h-48 bg-gray-800/50 backdrop-blur-sm overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl"
                         initial={{ opacity: 0, y: 30 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.6, delay: index * 0.1 }}
                         viewport={{ once: true }}
                         whileHover={{ y: -5 }}
                         style={{
                           borderTop: index < 3 ? '4px solid #eab308' : 'none',
                           borderBottom: index >= 2 ? '4px solid #eab308' : 'none',
                           borderLeft: index % 3 === 0 ? '4px solid #eab308' : 'none',
                           borderRight: index % 3 === 2 ? '4px solid #eab308' : 'none'
                         }}
                       >
                       {/* Background Image */}
                       <div 
                         className="absolute inset-0 w-full h-full bg-cover bg-center"
                         style={{
                           backgroundImage: `url(${restaurant.logo})`,
                           filter: 'brightness(0.7) contrast(1.2)'
                         }}
                       />
                       

                       

                     </motion.div>
                   </Link>
                 ))}
                                                   </div>
                     
                     {/* Display Collage */}
                     <div className="relative" style={{ width: '960px', height: '640px' }}>
                    {/* Modular Grid Collage */}
                    <div className="grid grid-cols-4 grid-rows-2 gap-0 w-full h-full">
                    {/* Top Row */}
                    <div className="col-span-2 row-span-1 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop" alt="Restaurant Interior" className="w-full h-full object-cover" />
                    </div>
                    <div className="col-span-1 row-span-2 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=800&fit=crop" alt="Food Preparation" className="w-full h-full object-cover" />
                    </div>
                    <div className="col-span-1 row-span-1 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop" alt="Dining Experience" className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Bottom Row */}
                    <div className="col-span-1 row-span-1 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=400&fit=crop" alt="Chef Cooking" className="w-full h-full object-cover" />
                    </div>
                    <div className="col-span-1 row-span-1 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=400&fit=crop" alt="Restaurant Atmosphere" className="w-full h-full object-cover" />
                    </div>
                    <div className="col-span-1 row-span-1 bg-cover bg-center overflow-hidden border-4 border-yellow-500 relative">
                      <div className="absolute inset-0 border-4 border-black/15 pointer-events-none"></div>
                      <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop" alt="Main Dining Area" className="w-full h-full object-cover" />
                    </div>
                  </div>
                                 </div>
               </div>
             </div>
           </div>
         </section>
          
    </div>
      )}
    </>
  );
}
