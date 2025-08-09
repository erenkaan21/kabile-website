'use client';

import React, { useState } from 'react';
import RestaurantColumn from '../../components/RestaurantColumn';
import Link from 'next/link';

const restaurants = [
  {
    slug: 'nanaka',
    name: 'Nanaka',
    logo: '/nanaka.webp',
    color: 'linear-gradient(135deg, #DC143C 0%, #8B0000 50%, #4B0000 100%)',
    description: 'Modern Asya mutfağı ve sushi bar. Taze malzemeler ile hazırlanan otantik lezzetler.',
  },
  {
    slug: 'pizza-manitu',
    name: 'Pizza Manitu',
    logo: '/pizza manitu.webp',
    color: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
    description: 'Belçika usulü patates ve atıştırmalıklar. Crispy frites ve özel soslar.',
  },
  {
    slug: 'austin',
    name: 'Austin',
    logo: '/austin.webp',
    color: 'linear-gradient(135deg, #228B22 0%, #006400 50%, #2F4F2F 100%)',
    description: 'Amerikan burger ve steak house. Premium etler ile hazırlanan gurme burgerler.',
  },
  {
    slug: 'delikantin',
    name: 'Delikantin',
    logo: '/delikantin.webp',
    color: 'linear-gradient(135deg, #FFD700 0%, #32CD32 30%, #228B22 100%)',
    description: 'Gurme sandviçler ve kahvaltı. Günün her saati taze ve lezzetli alternatifler.',
  },
  {
    slug: 'sugarmom',
    name: 'SugarMom',
    logo: '/sugarmom.webp',
    color: 'linear-gradient(135deg, #FF69B4 0%, #FFB6C1 50%, #FFC0CB 100%)',
    description: 'Tatlılar ve pastane ürünleri. El yapımı kekler, pastalar ve özel tatlılar.',
  },
];

export default function RestaurantsPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Back Button */}
      <div className="absolute top-8 left-8 z-50">
        <Link href="/">
          <button className="group flex items-center px-6 py-3 bg-black/50 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-black/70 transition-all duration-300">
            <svg className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5m7-7l-7 7 7 7" />
            </svg>
            Ana Sayfa
          </button>
        </Link>
      </div>

      {/* Restaurant Columns */}
      <div className="flex h-screen">
        {restaurants.map((restaurant, index) => (
          <RestaurantColumn
            key={restaurant.slug}
            restaurant={restaurant}
            isHovered={hoveredIndex === index}
            onHover={() => setHoveredIndex(index)}
            onLeave={() => setHoveredIndex(null)}
            isAnyHovered={hoveredIndex !== null}
          />
        ))}
      </div>

      {/* Floating Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex space-x-4">
        {restaurants.map((restaurant, index) => (
          <div
            key={restaurant.slug}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              hoveredIndex === index
                ? 'bg-white scale-150'
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
} 