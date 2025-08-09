'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface RestaurantColumnProps {
  restaurant: {
    slug: string;
    name: string;
    logo: string;
    color: string;
    description: string;
  };
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  isAnyHovered: boolean;
}

const RestaurantColumn: React.FC<RestaurantColumnProps> = ({
  restaurant,
  isHovered,
  onHover,
  onLeave,
  isAnyHovered,
}) => {
  return (
    <motion.div
      className="relative h-screen overflow-hidden cursor-pointer group"
      style={{ background: restaurant.color }}
      animate={{
        width: isHovered ? '100%' : isAnyHovered && !isHovered ? '0%' : '20%',
        opacity: isAnyHovered && !isHovered ? 0 : 1,
      }}
      transition={{
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Animated Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          backgroundPosition: isHovered ? ['0% 0%', '100% 100%'] : ['0% 0%', '50% 50%'],
        }}
        transition={{
          duration: isHovered ? 8 : 15,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear',
        }}
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)
          `,
          backgroundSize: '100% 100%, 150% 150%, 120% 120%',
        }}
      />

      {/* Floating Particles Animation */}
      <motion.div
        className="absolute inset-0"
        animate={{
          rotate: isHovered ? 360 : 0,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${20 + (i * 15)}%`,
              top: `${30 + (i * 10)}%`,
            }}
            animate={{
              y: isHovered ? [-20, 20, -20] : [-10, 10, -10],
              x: isHovered ? [-10, 10, -10] : [-5, 5, -5],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Gradient Overlay with Animation */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: isHovered 
            ? [
                'linear-gradient(45deg, rgba(0,0,0,0.3) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
                'linear-gradient(225deg, rgba(0,0,0,0.2) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)',
                'linear-gradient(45deg, rgba(0,0,0,0.3) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)'
              ]
            : 'linear-gradient(135deg, rgba(0,0,0,0.25) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)',
        }}
        transition={{
          duration: isHovered ? 4 : 1,
          repeat: isHovered ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />
      
      {/* Enhanced Glassmorphism Effect */}
      <motion.div
        className="absolute inset-0 backdrop-blur-sm"
        animate={{
          background: isHovered
            ? [
                'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.1) 100%)',
                'linear-gradient(225deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)',
                'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.1) 100%)'
              ]
            : 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.08) 100%)',
        }}
        transition={{
          duration: isHovered ? 6 : 1,
          repeat: isHovered ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />
      
      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center p-8"
        animate={{
          scale: isHovered ? 1 : 0.95,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* Logo */}
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-2xl mb-8"
          animate={{
            scale: isHovered ? 1.2 : 1,
            y: isHovered ? -20 : 0,
          }}
          transition={{ duration: 0.4, delay: isHovered ? 0.1 : 0 }}
        >
          <img
            src={restaurant.logo}
            alt={`${restaurant.name} logo`}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Restaurant Name */}
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold text-white text-center tracking-wide drop-shadow-xl mb-4"
          animate={{
            y: isHovered ? -10 : 0,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.4, delay: isHovered ? 0.15 : 0 }}
        >
          {restaurant.name}
        </motion.h2>

        {/* Description (only visible when hovered) */}
        <motion.p
          className="text-xl md:text-2xl text-white/90 text-center max-w-2xl leading-relaxed drop-shadow-lg mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 20,
          }}
          transition={{ duration: 0.4, delay: isHovered ? 0.2 : 0 }}
        >
          {restaurant.description}
        </motion.p>

        {/* Explore Button (only visible when hovered) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 20,
          }}
          transition={{ duration: 0.4, delay: isHovered ? 0.25 : 0 }}
        >
          <Link href={`/restaurants/${restaurant.slug}`}>
            <button className="group/btn relative inline-flex items-center justify-center px-12 py-4 text-xl font-bold text-black bg-white/90 rounded-full shadow-2xl hover:bg-white hover:scale-105 transition-all duration-300 min-w-[160px]">
              <span className="relative flex items-center whitespace-nowrap">
                Keşfet
                <svg className="ml-3 w-6 h-6 transition-transform group-hover/btn:translate-x-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Enhanced Bottom Gradient */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        animate={{
          background: isHovered
            ? [
                'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)',
                'linear-gradient(to top, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
                'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
              ]
            : 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
        }}
        transition={{
          duration: isHovered ? 3 : 1,
          repeat: isHovered ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />
      
      {/* Enhanced Side Glow Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: isHovered ? 1 : 0,
          background: isHovered
            ? [
                'radial-gradient(ellipse at left, rgba(255,255,255,0.3) 0%, transparent 70%)',
                'radial-gradient(ellipse at right, rgba(255,255,255,0.3) 0%, transparent 70%)',
                'radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, transparent 70%)',
                'radial-gradient(ellipse at left, rgba(255,255,255,0.3) 0%, transparent 70%)'
              ]
            : 'transparent',
        }}
        transition={{ 
          duration: isHovered ? 4 : 0.6,
          repeat: isHovered ? Infinity : 0,
          ease: 'easeInOut',
        }}
      />

      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0"
        animate={{
          opacity: isHovered ? [0, 0.5, 0] : 0,
          x: isHovered ? ['-100%', '100%'] : '0%',
        }}
        transition={{
          duration: 2,
          repeat: isHovered ? Infinity : 0,
          repeatDelay: 1,
          ease: 'easeInOut',
        }}
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
          width: '50%',
        }}
      />
    </motion.div>
  );
};

export default RestaurantColumn; 